#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""网站内容自动化更新流水线（标准库实现）。

阶段：配置 → 采集 → 归一化 → 去重 → 相关性/可信度/时效性评分 → 决策 → 审核/写入 → 日志与重试。

用法：
    python scripts/auto_update/pipeline.py --validate-config
    python scripts/auto_update/pipeline.py --dry-run
    python scripts/auto_update/pipeline.py --dry-run --only-source web_bing
    python scripts/auto_update/pipeline.py                       # 按 config.review.mode 执行
    python scripts/auto_update/pipeline.py --approve <candidate_id>

默认配置 review.mode = dry_run，即只生成候选与日志，不改动站点文件。
"""

import argparse
import difflib
import hashlib
import json
import re
import subprocess
import sys
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DEFAULT_CONFIG = Path(__file__).with_name("config.json")
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/124.0 Safari/537.36")


# ---------------------------------------------------------------- 配置与工具
def deep_merge(base, override):
    out = dict(base)
    for k, v in override.items():
        if isinstance(v, dict) and isinstance(out.get(k), dict):
            out[k] = deep_merge(out[k], v)
        else:
            out[k] = v
    return out


def load_config(path=None):
    cfg_path = Path(path) if path else DEFAULT_CONFIG
    cfg = json.loads(cfg_path.read_text(encoding="utf-8"))
    validate_config(cfg)
    return cfg


def validate_config(cfg):
    required = ["version", "paths", "subject", "matching", "sources",
                "dedupe", "scoring", "decision", "review", "retry", "logging", "update"]
    missing = [k for k in required if k not in cfg]
    if missing:
        raise ValueError("配置缺少顶层字段: " + ", ".join(missing))
    if not isinstance(cfg["sources"], list) or not cfg["sources"]:
        raise ValueError("sources 必须是非空数组")
    for key in ("min_relevance", "min_credibility", "min_timeliness"):
        for block in ("auto_publish", "review"):
            if key not in cfg["decision"][block]:
                raise ValueError("decision.%s 缺少 %s" % (block, key))
    if cfg["review"]["mode"] not in ("auto", "review", "dry_run"):
        raise ValueError("review.mode 必须是 auto / review / dry_run")
    return True


def tz_from_config(cfg):
    value = cfg.get("timezone", "+08:00")
    m = re.match(r"([+-])(\d{2}):(\d{2})", value)
    if not m:
        return timezone(timedelta(hours=8))
    delta = timedelta(hours=int(m.group(2)), minutes=int(m.group(3)))
    return timezone(delta if m.group(1) == "+" else -delta)


def now(cfg):
    return datetime.now(tz_from_config(cfg))


def resolve(cfg, key):
    return ROOT / cfg["paths"][key]


def norm_text(value, cfg):
    s = unicodedata.normalize("NFKC", value or "")
    if not cfg["matching"].get("case_sensitive", False):
        s = s.lower()
    if cfg["matching"].get("normalize_whitespace", True):
        s = re.sub(r"\s+", "", s)
    return s


def frontend_key(title, cfg):
    """与前端去重键严格一致：只压缩空白，取前 N 字，不做 NFKC、不去标点。"""
    s = re.sub(r"\s+", "", title or "")
    return s[:int(cfg["dedupe"]["frontend_prefix_chars"])]


def parse_date(value):
    if not value:
        return ""
    if isinstance(value, dict):
        if "date-parts" in value:
            return parse_date(value["date-parts"])
        if "value" in value:
            stamp = value["value"]
            if isinstance(stamp, (int, float)):
                if stamp > 10 ** 12:
                    stamp /= 1000.0
                return datetime.fromtimestamp(stamp, timezone(timedelta(hours=8))).date().isoformat()
    if isinstance(value, (list, tuple)) and value:
        parts = value[0]
        if isinstance(parts, (list, tuple)) and len(parts) >= 3:
            return "%04d-%02d-%02d" % tuple(int(x) for x in parts[:3])
    s = str(value).strip()
    m = re.search(r"(20\d{2})[-/年.](\d{1,2})[-/月.](\d{1,2})", s)
    if m:
        return "%04d-%02d-%02d" % tuple(int(x) for x in m.groups())
    try:
        dt = parsedate_to_datetime(s)
        if dt:
            return dt.date().isoformat()
    except Exception:
        pass
    return ""


def read_json(path, default):
    p = Path(path)
    if not p.exists():
        return default
    try:
        return json.loads(p.read_text(encoding="utf-8"))
    except Exception:
        return default


def write_json(path, data):
    p = Path(path)
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")


# ---------------------------------------------------------------- 日志
class JsonLogger:
    def __init__(self, cfg, run_id):
        self.cfg = cfg
        self.run_id = run_id
        self.path = ROOT / cfg["logging"]["log_path"]
        self.path.parent.mkdir(parents=True, exist_ok=True)

    def log(self, level, stage, message, **data):
        record = {
            "ts": now(self.cfg).isoformat(timespec="seconds"),
            "run_id": self.run_id,
            "level": level,
            "stage": stage,
            "message": message,
            "data": data,
        }
        with self.path.open("a", encoding="utf-8") as fh:
            fh.write(json.dumps(record, ensure_ascii=False) + "\n")
        print("[%s] %s | %s" % (level, stage, message), file=sys.stderr)

    def cleanup(self):
        retention = int(self.cfg["logging"].get("retention_days", 90))
        cutoff = time.time() - retention * 86400
        directory = self.path.parent
        if not directory.exists():
            return
        removed = 0
        for p in directory.glob("*.jsonl"):
            try:
                if p.stat().st_mtime < cutoff:
                    p.unlink()
                    removed += 1
            except OSError:
                continue
        if removed:
            self.log("INFO", "logging", "清理过期日志", removed=removed)


# ---------------------------------------------------------------- 网络与检索
def http_get(url, cfg, logger=None, stage="http", headers=None):
    retry = cfg["retry"]
    hdr = {
        "User-Agent": UA,
        "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
        "Accept-Encoding": "identity",
    }
    if headers:
        hdr.update(headers)
    for attempt in range(1, int(retry["max_attempts"]) + 1):
        try:
            req = urllib.request.Request(url, headers=hdr)
            with urllib.request.urlopen(req, timeout=float(retry["timeout_seconds"])) as resp:
                raw = resp.read()
            for enc in ("utf-8", "gb18030"):
                try:
                    return raw.decode(enc)
                except UnicodeDecodeError:
                    continue
            return raw.decode("utf-8", "ignore")
        except urllib.error.HTTPError as exc:
            retryable = exc.code in retry.get("retry_statuses", [])
            if logger:
                logger.log("WARN" if retryable else "ERROR", stage,
                           "HTTP 错误", url=url, status=exc.code, attempt=attempt)
            if not retryable:
                return None
        except Exception as exc:
            if logger:
                logger.log("WARN", stage, "请求失败", url=url,
                           error=str(exc)[:160], attempt=attempt)
        if attempt < retry["max_attempts"]:
            wait = min(float(retry["max_backoff_seconds"]),
                       float(retry["backoff_seconds"]) * (2 ** (attempt - 1)))
            time.sleep(wait)
    return None


def strip_tags(s, limit=260):
    s = re.sub(r"<!--[\s\S]*?-->", " ", s or "")
    s = re.sub(r"<script[\s\S]*?</script>", " ", s, flags=re.I)
    s = re.sub(r"<style[\s\S]*?</style>", " ", s, flags=re.I)
    s = re.sub(r"<[^>]+>", " ", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s[:limit]


def base_item(source, title, url, desc="", date="", date_source="search", account=""):
    return {
        "source_id": source.get("id", ""),
        "source_name": source.get("label") or source.get("id", ""),
        "tier": source.get("tier", "C"),
        "title": (title or "").strip(),
        "url": (url or "").strip(),
        "desc": (desc or "").strip(),
        "date": date or "",
        "date_source": date_source,
        "account": (account or source.get("label") or "").strip(),
        "doi": "",
        "forced_relevant": False,
    }


def search_web(query, cfg, logger, source):
    url = "https://www.bing.com/search?" + urllib.parse.urlencode(
        {"q": query, "count": source.get("limit", 20), "setlang": "zh-CN"})
    text = http_get(url, cfg, logger, "collect.web")
    if not text:
        return []
    out = []
    for block in re.findall(r'<li class="b_algo"[\s\S]*?</li>', text):
        m = re.search(r"<h2[^>]*>\s*<a[^>]+href=\"([^\"]+)\"[^>]*>([\s\S]*?)</a>", block)
        if not m:
            continue
        link = m.group(1).replace("&amp;", "&")
        title = strip_tags(m.group(2), 200)
        desc_m = re.search(r'<p[^>]*>([\s\S]*?)</p>', block)
        desc = strip_tags(desc_m.group(1)) if desc_m else ""
        out.append(base_item(source, title, link, desc,
                             parse_date(link) or parse_date(desc)))
    return out[:int(source.get("limit", 20))]


def search_wechat(query, cfg, logger, source):
    url = "https://weixin.sogou.com/weixin?" + urllib.parse.urlencode(
        {"type": 2, "query": query, "ie": "utf8"})
    text = http_get(url, cfg, logger, "collect.wechat")
    if not text:
        return []
    out = []
    for block in re.split(r'<li id="sogou_vr_\d+_box_\d+"', text)[1:]:
        m = re.search(r"<h3>\s*<a[^>]+href=\"([^\"]+)\"[^>]*>([\s\S]*?)</a>", block)
        if not m:
            continue
        link = m.group(1).replace("&amp;", "&")
        if link.startswith("/"):
            link = "https://weixin.sogou.com" + link
        title = strip_tags(m.group(2), 200)
        acc_m = re.search(r'class="all-time-y2">([\s\S]*?)</span>', block)
        info_m = re.search(r'class="txt-info"[^>]*>([\s\S]*?)</p>', block)
        ts_m = re.search(r"timeConvert\('(\d+)'\)", block)
        date = ""
        if ts_m:
            date = datetime.fromtimestamp(int(ts_m.group(1)), tz_from_config(cfg)).date().isoformat()
        desc = strip_tags(info_m.group(1)) if info_m else ""
        out.append(base_item(source, title, link, desc, date or parse_date(link),
                             "search" if date else "inferred",
                             strip_tags(acc_m.group(1), 80) if acc_m else ""))
    return out[:int(source.get("limit", 12))]


def fetch_rss(url, cfg, logger, source):
    text = http_get(url, cfg, logger, "collect.rss")
    if not text:
        return []
    try:
        root = ET.fromstring(text)
    except ET.ParseError:
        return []
    out = []
    for node in list(root.iter())[:200]:
        if node.tag.split("}")[-1] not in ("item", "entry"):
            continue
        vals = {}
        for child in node:
            key = child.tag.split("}")[-1]
            vals[key] = (child.text or "").strip()
        link = vals.get("link") or ""
        if not link and "id" in vals:
            link = vals["id"]
        out.append(base_item(source, vals.get("title", ""), link,
                             strip_tags(vals.get("description", vals.get("summary", ""))),
                             parse_date(vals.get("pubDate", vals.get("published", ""))), "rss"))
    return out


def fetch_crossref(query, cfg, logger, source):
    lookback = (now(cfg).date() - timedelta(days=int(cfg["decision"]["max_age_days"]))).isoformat()
    params = {
        "query.bibliographic": query,
        "filter": "from-pub-date:" + lookback,
        "rows": source.get("rows", 20),
        "select": "DOI,title,author,published-online,published,container-title,affiliation",
    }
    url = "https://api.crossref.org/works?" + urllib.parse.urlencode(params)
    text = http_get(url, cfg, logger, "collect.crossref",
                    headers={"Accept": "application/json"})
    if not text:
        return []
    try:
        items = json.loads(text)["message"]["items"]
    except Exception:
        return []
    out = []
    for it in items:
        authors = ", ".join(
            (a.get("family", "") + " " + a.get("given", "")).strip()
            for a in it.get("author", []))
        affs = []
        for a in it.get("author", []):
            for aff in a.get("affiliation", []):
                if aff.get("name"):
                    affs.append(aff["name"])
        doi = it.get("DOI", "")
        date = parse_date(it.get("published-online") or it.get("published"))
        desc = " | ".join(x for x in [authors, ", ".join(affs[:3]),
                                       (it.get("container-title") or [""])[0]] if x)
        item = base_item(source, (it.get("title") or [""])[0],
                         "https://doi.org/" + doi, desc, date, "api", "Crossref")
        item["doi"] = doi
        out.append(item)
    return out


def fetch_orcid(cfg, logger, source):
    orcid = cfg["subject"]["orcid"]
    url = "https://pub.orcid.org/v3.0/%s/works" % orcid
    text = http_get(url, cfg, logger, "collect.orcid",
                    headers={"Accept": "application/json"})
    if not text:
        return []
    try:
        groups = json.loads(text).get("group", [])
    except Exception:
        return []
    out = []
    for g in groups:
        summary = (g.get("work-summary") or [{}])[0]
        title = (summary.get("title") or {}).get("title", {}).get("value", "")
        doi = next((e["external-id-value"] for e in
                    summary.get("external-ids", {}).get("external-id", [])
                    if e.get("external-id-type") == "doi"), "")
        date = parse_date(summary.get("created-date") or g.get("last-modified-date"))
        item = base_item(source, title,
                         "https://doi.org/" + doi if doi else "https://orcid.org/" + orcid,
                         "%s, Yangzhou University; ORCID %s" % (cfg["subject"]["name_en"], orcid),
                         date, "api", "ORCID")
        item["doi"] = doi
        item["forced_relevant"] = True
        out.append(item)
    return out[:int(source.get("rows", 30))]


def fetch_arxiv(query, cfg, logger, source):
    url = "https://export.arxiv.org/api/query?" + urllib.parse.urlencode({
        "search_query": query,
        "start": 0,
        "max_results": source.get("max_results", 20),
        "sortBy": "submittedDate",
        "sortOrder": "descending",
    })
    text = http_get(url, cfg, logger, "collect.arxiv")
    if not text:
        return []
    try:
        root = ET.fromstring(text)
    except ET.ParseError:
        return []
    out = []
    for entry in root:
        if entry.tag.split("}")[-1] != "entry":
            continue
        vals = {}
        for child in entry:
            key = child.tag.split("}")[-1]
            vals[key] = (child.text or "").strip()
            if key == "link" and child.attrib.get("rel") == "alternate":
                vals["link"] = child.attrib.get("href", vals.get("link", ""))
        out.append(base_item(source, vals.get("title", ""), vals.get("link", ""),
                             strip_tags(vals.get("summary", "")),
                             parse_date(vals.get("published", "")), "api", "arXiv"))
    return out


def enrich_wechat(item, cfg, logger):
    """公众号正文页可直接读取时间时回填；触发环境验证则不臆造日期。"""
    if not item.get("enrich") or "mp.weixin.qq.com" not in item.get("url", ""):
        return item
    text = http_get(item["url"], cfg, logger, "enrich.wechat")
    if not text:
        return item
    if "环境异常" in text or "请在微信客户端打开" in text:
        logger.log("WARN", "enrich.wechat", "正文触发验证，保留原日期",
                   url=item["url"], date=item.get("date", ""))
        return item
    ts = re.search(r'var\s+ct\s*=\s*["\'](\d{10,13})["\']', text)
    pub = re.search(r'publish_time\s*[:=]\s*["\']([^"\']+)["\']', text)
    date = ""
    if ts:
        stamp = int(ts.group(1))
        if stamp > 10 ** 12:
            stamp //= 1000
        date = datetime.fromtimestamp(stamp, tz_from_config(cfg)).date().isoformat()
    elif pub:
        date = parse_date(pub.group(1))
    if date:
        item["date"] = date
        item["date_source"] = "page"
    nick = re.search(r'var\s+nickname\s*=\s*["\']([^"\']+)["\']', text)
    if nick:
        item["account"] = nick.group(1)
    return item


def collect(cfg, logger, only_source=None):
    raw = []
    for src in cfg["sources"]:
        if only_source and src.get("id") not in only_source:
            continue
        if not src.get("enabled", False):
            continue
        stype = src.get("type")
        try:
            if stype == "web":
                for q in src.get("queries", []):
                    raw += search_web(q, cfg, logger, src)
                    time.sleep(float(src.get("delay_seconds", 0)))
            elif stype == "wechat":
                for q in src.get("queries", []):
                    hits = search_wechat(q, cfg, logger, src)
                    if src.get("enrich"):
                        for hit in hits:
                            hit["enrich"] = True
                        hits = [enrich_wechat(x, cfg, logger) for x in hits]
                    raw += hits
                    time.sleep(float(src.get("delay_seconds", 0)))
            elif stype == "rss":
                for u in src.get("urls", []):
                    raw += fetch_rss(u, cfg, logger, src)
            elif stype == "crossref":
                for q in src.get("queries", []):
                    raw += fetch_crossref(q, cfg, logger, src)
            elif stype == "orcid":
                raw += fetch_orcid(cfg, logger, src)
            elif stype == "arxiv":
                for q in src.get("queries", []):
                    raw += fetch_arxiv(q, cfg, logger, src)
            else:
                logger.log("WARN", "collect", "未知来源类型", source=src.get("id"), type=stype)
            logger.log("INFO", "collect", "来源采集完成",
                       source=src.get("id"), type=stype, enabled=True)
        except Exception as exc:
            logger.log("ERROR", "collect", "来源采集异常",
                       source=src.get("id"), error=str(exc)[:200])
    return raw


# ---------------------------------------------------------------- 判定与评分
def relevance(item, cfg):
    blob = norm_text(" ".join([item.get("title", ""), item.get("desc", ""),
                               item.get("account", ""), item.get("source_name", "")]), cfg)
    m = cfg["matching"]
    if any(norm_text(t, cfg) in blob for t in m.get("exclude_terms", [])):
        return False, 0, ["命中排除词"]
    w = cfg["scoring"]["weights"]
    if item.get("forced_relevant"):
        return True, w["name"] + w["context"] + w["source_tier"], ["来源身份已核实"]
    has_name = any(norm_text(t, cfg) in blob for t in m.get("must_match", []))
    has_context = any(norm_text(t, cfg) in blob for t in m.get("required_context", []))
    has_topic = any(norm_text(t, cfg) in blob for t in m.get("topic_terms", []))
    if has_name and has_context:
        score = w["name"] + w["context"]
        reasons = ["姓名与机构同时命中"]
    elif has_topic and (has_name or has_context):
        score = w["topic"] + (w["name"] if has_name else w["context"])
        reasons = ["主题词与姓名或机构命中"]
    else:
        return False, 0, ["缺少姓名/机构或主题锚点"]
    score += w["source_tier"]
    return True, score, reasons


def classify(title, desc, account, cfg):
    blob = (title or "") + " " + (desc or "")
    if any(k in blob for k in ("奖学金", "获奖", "表彰", "人才计划", "荣誉", "先锋", "三好学生")):
        return "award"
    if any(k in blob for k in ("学术交流", "报告", "讲座", "来访", "论坛", "研讨", "应邀")):
        return "talk"
    if any(k in (account or "") for k in cfg["matching"].get("group_hints", [])):
        return "group"
    return "media"


def similarity(a, b, cfg):
    return difflib.SequenceMatcher(None, norm_text(a, cfg), norm_text(b, cfg)).ratio()


def cluster_candidates(items, cfg):
    threshold = float(cfg["dedupe"]["similarity_threshold"])
    clusters = []
    for item in sorted(items, key=lambda x: (-x.get("relevance_score", 0), x.get("date", "")), reverse=False):
        placed = False
        for cl in clusters:
            if (cl["key"] == item["frontend_key"] or
                    similarity(cl["best"].get("title", ""), item.get("title", ""), cfg) >= threshold):
                cl["sources"].add(item.get("source_id", ""))
                if item.get("relevance_score", 0) > cl["best"].get("relevance_score", 0):
                    cl["best"] = item
                placed = True
                break
        if not placed:
            clusters.append({
                "key": item["frontend_key"],
                "best": item,
                "sources": {item.get("source_id", "")},
            })
    out = []
    for cl in clusters:
        best = dict(cl["best"])
        best["corroboration_count"] = len([s for s in cl["sources"] if s])
        out.append(best)
    return out


DOI_RE = re.compile(r"10\.\d{4,9}/[-._;()/:A-Za-z0-9]+", re.I)


def normalize_doi(value):
    if not value:
        return ""
    m = DOI_RE.search(str(value))
    return m.group(0).rstrip(".;,)]").lower() if m else ""


def existing_dois(cfg, logger):
    """从 data.js 论文列表和 news.json 摘要中收集已收录 DOI。"""
    dois = set()
    payload = read_json(resolve(cfg, "news_json"), {})
    for item in payload.get("items", []):
        d = item.get("d", {})
        blob = (d.get("zh", "") + " " + d.get("en", "")) if isinstance(d, dict) else str(d)
        doi = normalize_doi(blob)
        if doi:
            dois.add(doi)

    node = cfg["dedupe"].get("node_bin", "node")
    path = str(resolve(cfg, "data_js")).replace("\\", "/")
    script = (
        "const fs=require('fs'),vm=require('vm');"
        "const c={window:{}};vm.createContext(c);"
        "vm.runInContext(fs.readFileSync('%s','utf8'),c);"
        "console.log(JSON.stringify((c.window.LAB.papers||[]).map(p=>p.d||'')));" % path
    )
    try:
        proc = subprocess.run([node, "-e", script], capture_output=True, text=True, timeout=20)
        for value in json.loads(proc.stdout.strip() or "[]"):
            doi = normalize_doi(value)
            if doi:
                dois.add(doi)
    except Exception as exc:
        logger.log("WARN", "dedupe", "无法解析 data.js 论文 DOI，仅按 news.json 摘要去重",
                   error=str(exc)[:160])
    return dois


def existing_keys(cfg, logger):
    keys = set()
    if cfg["dedupe"].get("check_existing_news_json", True):
        payload = read_json(resolve(cfg, "news_json"), {})
        for item in payload.get("items", []):
            t = item.get("t", {})
            title = (t.get("zh") or t.get("en")) if isinstance(t, dict) else (t or item.get("title", ""))
            if title:
                keys.add(frontend_key(title, cfg))
    if cfg["dedupe"].get("check_existing_data_js", True):
        node = cfg["dedupe"].get("node_bin", "node")
        path = str(resolve(cfg, "data_js")).replace("\\", "/")
        script = (
            "const fs=require('fs'),vm=require('vm');"
            "const c={window:{}};vm.createContext(c);"
            "vm.runInContext(fs.readFileSync('%s','utf8'),c);"
            "console.log(JSON.stringify((c.window.LAB.news||[]).map(n=>"
            "(n.t&&(n.t.zh||n.t.en))||n.title||'')));" % path
        )
        try:
            proc = subprocess.run([node, "-e", script], capture_output=True,
                                  text=True, timeout=20)
            titles = json.loads(proc.stdout.strip() or "[]")
            keys.update(frontend_key(t, cfg) for t in titles if t)
        except Exception as exc:
            logger.log("WARN", "dedupe", "无法解析 data.js 内置新闻，仅按 news.json 去重",
                       error=str(exc)[:160])
    return keys


def score_candidate(item, cfg, today):
    tier = item.get("tier", "C")
    cred = float(cfg["scoring"]["tier_scores"].get(tier, 50))
    if item.get("corroboration_count", 0) >= 2:
        cred += float(cfg["scoring"]["weights"]["corroboration"])

    date = item.get("date", "")
    age = None
    timeliness = 0
    verified = date and item.get("date_source") in ("page", "rss", "api")
    if date:
        try:
            age = (today.date() - datetime.strptime(date, "%Y-%m-%d").date()).days
            table = cfg["scoring"]["freshness_days"]
            for days in sorted(int(k) for k in table if k != "default"):
                if age <= days:
                    timeliness = float(table[str(days)])
                    break
            if not timeliness:
                timeliness = float(table.get("default", 20))
            if not verified:
                timeliness = min(timeliness, float(cfg["scoring"].get("inferred_date_score_cap", 60)))
        except ValueError:
            age = None
    item["age_days"] = age
    item["date_verified"] = bool(verified)
    item["credibility_score"] = min(100.0, cred)
    item["timeliness_score"] = float(timeliness)
    item["total_score"] = (float(item.get("relevance_score", 0)) +
                           item["credibility_score"] + item["timeliness_score"])
    return item


def decide(items, cfg, today):
    d = cfg["decision"]
    tier_rank = {"A": 1, "B": 2, "C": 3}
    auto = d["auto_publish"]
    review = d["review"]
    max_age = int(d["max_age_days"])
    future_tol = int(d.get("future_date_tolerance_days", 1))

    for item in items:
        reasons = []
        age = item.get("age_days")
        if age is None:
            reasons.append("日期缺失或无法解析")
        elif age > max_age:
            reasons.append("超过最大时效窗口 %d 天" % max_age)
        elif age < -future_tol:
            reasons.append("日期异常超前")

        ok_auto = (
            item.get("relevance_score", 0) >= auto["min_relevance"] and
            item.get("credibility_score", 0) >= auto["min_credibility"] and
            item.get("timeliness_score", 0) >= auto["min_timeliness"] and
            age is not None and -future_tol <= age <= max_age
        )
        if ok_auto and auto.get("require_verified_date", True) and not item.get("date_verified"):
            ok_auto = False
            reasons.append("日期未从正文/RSS/API 直接核实")
        if ok_auto and tier_rank.get(item.get("tier", "C"), 9) > tier_rank.get(auto.get("min_source_tier", "A"), 1):
            ok_auto = False
            reasons.append("来源层级低于自动发布门槛")

        ok_review = (
            item.get("relevance_score", 0) >= review["min_relevance"] and
            item.get("credibility_score", 0) >= review["min_credibility"] and
            item.get("timeliness_score", 0) >= review["min_timeliness"]
        )
        if ok_auto and not reasons:
            item["action"] = "auto_publish"
        elif ok_review:
            item["action"] = "review"
            if not reasons:
                reasons.append("未达到自动发布门槛，转人工审核")
        else:
            item["action"] = "reject"
            reasons.append("未达到审核门槛")
        item["reasons"] = reasons

    approved = [x for x in items if x["action"] == "auto_publish"]
    approved.sort(key=lambda x: -x.get("total_score", 0))
    limit = int(d.get("max_items_per_run", 10))
    for extra in approved[limit:]:
        extra["action"] = "review"
        extra["reasons"].append("超出单次自动发布上限，转人工审核")
    return items


def candidate_id(item):
    raw = (item.get("frontend_key", "") + "|" + item.get("url", "") + "|" + item.get("date", ""))
    return hashlib.sha1(raw.encode("utf-8")).hexdigest()[:16]


def entry_from_candidate(item):
    summary = item.get("desc") or item.get("title") or ""
    account = item.get("account") or item.get("source_name") or "网络"
    source_en = "WeChat" if item.get("pl") == "wechat" else account
    return {
        "date": item.get("date", ""),
        "type": classify(item.get("title", ""), summary, account, _CURRENT_CFG),
        "pl": "wechat" if ("mp.weixin" in item.get("url", "") or
                           item.get("source_id") == "wechat_sogou") else "web",
        "src": {"zh": account, "en": source_en},
        "t": {"zh": item.get("title", ""), "en": item.get("title", "")},
        "d": {"zh": summary, "en": summary},
        "u": item.get("url", ""),
    }


_CURRENT_CFG = None  # 由 main() 注入；测试时可手动设置


# ---------------------------------------------------------------- 写入站点
def insert_news_js(text, entries):
    if not entries:
        return text
    blocks = []
    for entry in entries:
        chunk = json.dumps(entry, ensure_ascii=False, indent=2).splitlines()
        chunk = ["    " + line for line in chunk]
        blocks.append("\n".join(chunk))
    block = ",\n".join(blocks) + ",\n"
    marker = "news: ["
    if marker not in text:
        raise ValueError("data.js 中未找到 news: [ 数组")
    idx = text.index(marker) + len(marker)
    nl = text.index("\n", idx) + 1
    return text[:nl] + block + text[nl:]


def bump_cache_stamp(text, cfg):
    if not cfg["update"].get("bump_cache_stamp", True):
        return text, ""
    m = re.search(r"\?v=(\d{8})([a-z])", text)
    today = now(cfg).strftime("%Y%m%d")
    if not m:
        return text, ""
    if m.group(1) == today:
        suffix = chr(ord(m.group(2)) + 1) if m.group(2) < "z" else "z"
    else:
        suffix = "a"
    new_stamp = today + suffix
    return re.sub(r"\?v=\d{8}[a-z]", "?v=" + new_stamp, text), new_stamp


def apply_updates(entries, cfg, logger):
    if not entries:
        logger.log("INFO", "apply", "无自动发布条目，跳过写入")
        return {"written": 0}
    today = now(cfg).date().isoformat()

    # 1) data/news.json
    news_path = resolve(cfg, "news_json")
    payload = read_json(news_path, {"items": []})
    existing = payload.get("items", [])
    known = {frontend_key(e.get("t", {}).get("zh") or e.get("t", {}).get("en", ""), cfg)
             for e in existing if isinstance(e.get("t"), dict)}
    fresh = [e for e in entries if frontend_key(e["t"]["zh"], cfg) not in known]
    if cfg["update"].get("update_timestamps", True):
        payload["updated"] = today
        payload["generated"] = now(cfg).isoformat(timespec="seconds")
    payload["items"] = fresh + existing
    write_json(news_path, payload)

    # 2) assets/js/data.js
    data_path = resolve(cfg, "data_js")
    js = data_path.read_text(encoding="utf-8")
    js = insert_news_js(js, fresh)
    js = re.sub(r'(updated:\s*")[^"]+(")', r"\g<1>" + today + r"\g<2>", js, count=1)
    data_path.write_text(js, encoding="utf-8")

    # 3) index.html 缓存戳
    html_path = resolve(cfg, "index_html")
    html = html_path.read_text(encoding="utf-8")
    html, stamp = bump_cache_stamp(html, cfg)
    html_path.write_text(html, encoding="utf-8")

    # 4) 单文件版
    if cfg["update"].get("rebuild_standalone", True):
        script = resolve(cfg, "standalone_script")
        proc = subprocess.run([sys.executable, str(script)], cwd=str(ROOT),
                              capture_output=True, text=True, timeout=120)
        if proc.returncode != 0:
            logger.log("ERROR", "apply", "单文件版重建失败", stderr=proc.stderr[-400:])
        else:
            logger.log("INFO", "apply", "单文件版重建完成", stdout=proc.stdout.strip())

    # 5) 可选 git 提交/推送
    git = cfg["update"].get("git", {})
    if git.get("enabled", False):
        files = [cfg["paths"]["news_json"], cfg["paths"]["data_js"],
                 cfg["paths"]["index_html"], "dist/pei-lab-standalone.html"]
        cmd = ["git", "-C", str(ROOT)] + git.get("tls_args", []) + ["add"] + files
        subprocess.run(cmd, check=True)
        msg = "%s update %d news items (%s)" % (git.get("commit_prefix", ""), len(fresh), today)
        subprocess.run(["git", "-C", str(ROOT), "commit", "-m", msg], check=True)
        if git.get("push", False):
            subprocess.run(["git", "-C", str(ROOT)] + git.get("tls_args", []) +
                           ["push", "origin", git.get("branch", "main")], check=True)

    logger.log("INFO", "apply", "站点内容已更新", count=len(fresh), cache_stamp=stamp)
    return {"written": len(fresh), "cache_stamp": stamp}


def write_review_queue(cands, cfg, logger):
    path = resolve(cfg, "review_queue")
    queue = read_json(path, [])
    by_id = {x.get("id"): x for x in queue}
    for c in cands:
        cid = candidate_id(c)
        if cid in by_id:
            continue
        by_id[cid] = {
            "id": cid,
            "status": "pending",
            "created_at": now(cfg).isoformat(timespec="seconds"),
            "decision": c.get("action", "review"),
            "reasons": c.get("reasons", []),
            "scores": {
                "relevance": c.get("relevance_score"),
                "credibility": c.get("credibility_score"),
                "timeliness": c.get("timeliness_score"),
                "total": c.get("total_score"),
            },
            "candidate": c,
            "proposed_entry": entry_from_candidate(c),
        }
    write_json(path, list(by_id.values()))
    logger.log("INFO", "review", "审核队列已更新", pending=len(by_id), path=str(path))
    return path


def handle_review_actions(cfg, logger, approve_ids, reject_ids):
    path = resolve(cfg, "review_queue")
    queue = read_json(path, [])
    approved_entries = []
    for row in queue:
        if row.get("id") in approve_ids and row.get("status") == "pending":
            row["status"] = "approved"
            row["reviewed_at"] = now(cfg).isoformat(timespec="seconds")
            approved_entries.append(row.get("proposed_entry") or entry_from_candidate(row["candidate"]))
        elif row.get("id") in reject_ids and row.get("status") == "pending":
            row["status"] = "rejected"
            row["reviewed_at"] = now(cfg).isoformat(timespec="seconds")
    write_json(path, queue)
    result = apply_updates([e for e in approved_entries if e], cfg, logger)
    logger.log("INFO", "review", "审核动作完成",
               approved=len(approve_ids), rejected=len(reject_ids), written=result.get("written", 0))


# ---------------------------------------------------------------- 主流程
def main(argv=None):
    global _CURRENT_CFG
    ap = argparse.ArgumentParser(description="网站内容自动化更新流水线")
    ap.add_argument("--config", default=str(DEFAULT_CONFIG), help="配置文件路径")
    ap.add_argument("--validate-config", action="store_true", help="仅校验配置")
    ap.add_argument("--dry-run", action="store_true", help="强制只生成候选，不改站点")
    ap.add_argument("--only-source", action="append", help="只运行指定 source id，可重复")
    ap.add_argument("--approve", action="append", default=[], help="批准审核队列中的候选 id")
    ap.add_argument("--reject", action="append", default=[], help="拒绝审核队列中的候选 id")
    args = ap.parse_args(argv)

    cfg = load_config(args.config)
    _CURRENT_CFG = cfg
    if args.validate_config:
        print("配置校验通过：%s" % args.config)
        return 0

    run_id = hashlib.sha1((str(now(cfg)) + str(time.time())).encode("utf-8")).hexdigest()[:12]
    logger = JsonLogger(cfg, run_id)
    started = now(cfg).isoformat(timespec="seconds")

    if args.approve or args.reject:
        handle_review_actions(cfg, logger, args.approve, args.reject)
        return 0

    mode = "dry_run" if args.dry_run else cfg["review"]["mode"]
    logger.log("INFO", "run", "流水线启动", mode=mode, only_source=args.only_source)

    raw = collect(cfg, logger, args.only_source)
    logger.log("INFO", "collect", "原始结果汇总", count=len(raw))

    scored = []
    for item in raw:
        ok, rel, reasons = relevance(item, cfg)
        if not ok:
            continue
        item["relevance_score"] = rel
        item["relevance_reasons"] = reasons
        item["frontend_key"] = frontend_key(item.get("title", ""), cfg)
        scored.append(item)
    logger.log("INFO", "filter", "相关性筛选完成", count=len(scored))

    merged = cluster_candidates(scored, cfg)
    known = existing_keys(cfg, logger)
    known_dois = existing_dois(cfg, logger)
    fresh = [x for x in merged if x["frontend_key"] not in known]
    logger.log("INFO", "dedupe", "去重完成", clusters=len(merged),
               new_candidates=len(fresh), known_keys=len(known), known_dois=len(known_dois))

    today = now(cfg)
    for item in fresh:
        if not item.get("doi"):
            item["doi"] = normalize_doi(item.get("url", "") + " " + item.get("desc", ""))
        score_candidate(item, cfg, today)
    fresh = decide(fresh, cfg, today)
    doi_rejected = 0
    for item in fresh:
        doi = normalize_doi(item.get("doi", ""))
        if doi and doi in known_dois:
            item["action"] = "reject"
            item["reasons"].append("DOI 已收录于论文列表或历史新闻")
            doi_rejected += 1
    if doi_rejected:
        logger.log("INFO", "dedupe", "DOI 去重过滤", rejected=doi_rejected)

    write_json(resolve(cfg, "candidates"), {
        "run_id": run_id,
        "generated": today.isoformat(timespec="seconds"),
        "items": fresh,
    },)

    auto_items = [entry_from_candidate(x) for x in fresh if x["action"] == "auto_publish"]
    review_items = [x for x in fresh if x["action"] == "review"]

    result = {"written": 0}
    if mode == "auto":
        result = apply_updates(auto_items, cfg, logger)
        if review_items:
            write_review_queue(review_items, cfg, logger)
    elif mode == "review":
        write_review_queue([x for x in fresh if x["action"] in ("auto_publish", "review")], cfg, logger)
    else:
        logger.log("INFO", "run", "dry-run 结束，未改动站点文件",
                   auto_ready=len(auto_items), review_ready=len(review_items))

    summary = {
        "run_id": run_id,
        "started": started,
        "finished": now(cfg).isoformat(timespec="seconds"),
        "mode": mode,
        "raw": len(raw),
        "relevant": len(scored),
        "new_candidates": len(fresh),
        "auto_publish": len(auto_items),
        "review": len(review_items),
        "rejected": sum(1 for x in fresh if x["action"] == "reject"),
        "written": result.get("written", 0),
    }
    write_json(resolve(cfg, "last_run"), summary)
    logger.log("INFO", "run", "流水线结束", **summary)
    logger.cleanup()
    return 0


if __name__ == "__main__":
    sys.exit(main())
