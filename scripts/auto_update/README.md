# 网站内容自动化更新流水线

本模块把原先分散在 `fetch_news.py` 与人工补录中的流程，收敛为可配置、可追踪、可扩展的五段式流水线：

```
配置 → 采集 → 归一化/去重 → 评分/决策 → 审核或写入 → 日志/重试/清理
```

设计原则：**默认不自动发布**。配置中 `review.mode` 默认 `dry_run`，只生成候选与日志；只有显式改为 `auto`，或经 `--approve` 审核通过后，才会修改站点文件。

## 1. 运行方式

```bash
python scripts/auto_update/pipeline.py --validate-config
python scripts/auto_update/pipeline.py --dry-run
python scripts/auto_update/pipeline.py --dry-run --only-source web_bing
python scripts/auto_update/pipeline.py                         # 按 config.review.mode 执行
python scripts/auto_update/pipeline.py --approve <candidate_id>
python scripts/auto_update/pipeline.py --reject <candidate_id>
python -m unittest scripts/auto_update/test_pipeline.py
```

所有路径均相对站点根目录，由 `scripts/auto_update/config.json` 统一配置，不依赖当前工作目录。

## 2. 配置字段

| 配置块 | 作用 |
| --- | --- |
| `paths` | `news.json`、`data.js`、`index.html`、单文件构建脚本、日志与状态目录 |
| `subject` | 负责人姓名、邮箱、ORCID；身份锚点 |
| `matching` | `must_match` 姓名、`required_context` 机构、`topic_terms` 主题、`exclude_terms` 排除词、`group_hints` 归类 |
| `sources` | 来源数组；每项含 `id/type/enabled/tier/queries/limit/delay_seconds` |
| `dedupe` | 前端标题前缀长度（默认 26）、相似度阈值、是否核对 `news.json` 与 `data.js` |
| `scoring` | 各维度权重、来源层级分值、新鲜度分档、未核实日期分数上限 |
| `decision` | 时效窗口、自动发布/审核阈值、单次发布上限 |
| `review` | `mode` 为 `auto`/`review`/`dry_run`；审批人；双人规则 |
| `retry` | 最大尝试次数、退避基数与上限、超时、可重试 HTTP 状态码 |
| `logging` | 级别、格式、保留天数、日志路径 |
| `update` | 是否递增缓存戳、重建单文件版、是否 git 提交/推送 |
| `schedule` | 调度表达式与时区；实际触发交给 cron / GitHub Actions / WorkBuddy 自动化 |

`type` 支持 `web`、`wechat`、`rss`、`crossref`、`orcid`、`arxiv`。新增来源只需实现同类适配器，不需改动决策逻辑。

## 3. 数据字段

### 3.1 原始候选 `candidate`

| 字段 | 说明 |
| --- | --- |
| `source_id` / `source_name` / `tier` | 来源标识、展示名、可信层级 A/B/C |
| `title` / `desc` / `url` | 标题、摘要、原文链接 |
| `date` / `date_source` | 发布日期及其来源：`page`/`rss`/`api`/`search`/`inferred` |
| `account` / `doi` | 公众号账号或站点、DOI |
| `forced_relevant` | 身份已核实的来源（如 ORCID）可跳过关键词判定 |
| `relevance_score` / `relevance_reasons` | 相关性得分与命中理由 |
| `credibility_score` / `timeliness_score` / `total_score` | 可信度、时效性、综合分 |
| `age_days` / `date_verified` | 距今天数、日期是否可直接核实 |
| `frontend_key` | 前端去重用标题前 26 字键 |
| `corroboration_count` | 独立来源数，用于交叉印证加分 |
| `action` / `reasons` | `auto_publish` / `review` / `reject` 及判定理由 |

### 3.2 发布条目（写入站点）

沿用站点现有 schema：`date / type / pl / src{zh,en} / t{zh,en} / d{zh,en} / u`，必要时保留 `pin`。

### 3.3 审核队列条目

`id`、`status`（`pending/approved/rejected`）、`created_at`、`reviewed_at`、`decision`、`reasons`、`scores`、`candidate`、`proposed_entry`。

## 4. 判断标准

1. **相关性**：排除词优先一票否决。姓名 + 机构同时命中直接通过；已核实主题词 + 姓名或机构命中可通过；仅有主题或仅有人名一律拒绝。`forced_relevant` 仅用于身份已核实的来源（如 ORCID）。
2. **可信度**：按来源层级计分，A=90（学校/学院官网、期刊库、Crossref、ORCID）、B=70（主流媒体、正规学术公众号/媒体检索）、C=50（聚合站）；两路及以上独立来源互相印证加 10 分，上限 100。低于门槛的条目不自动发布。
   - 货真价实的公众号正文页若触发「环境异常」验证，保留检索到的日期并标记 `date_source=inferred`，不推测推送日。
   - 公众号正文可直接读取 `ct` / `publish_time` 时回填 `date_source=page`。
3. **时效性**：默认最大窗口 30 天；1 天内 100 分、7 天内 80 分、30 天内 50 分、更早 20 分。未经正文/RSS/API 直接核实的日期，时效性分数上限 60。超前日期超过 1 天视为异常。
4. **去重**：以与前端一致的标题前 26 字去空白键为第一键；相似度 `difflib.SequenceMatcher >= 0.86` 的条目聚类，保留可信度更高者并合并来源数。同时比对 `data/news.json` 与 `assets/js/data.js` 内置新闻；对期刊 API 结果额外用 DOI 比对 `data.js` 论文列表与历史新闻摘要，避免把已收录论文重复写成新闻。
5. **决策阈值**：见 `config.json` 的 `decision.auto_publish` 与 `decision.review`。自动发布要求相关性 ≥60、可信度 ≥70、时效性 ≥60、日期已核实、来源层级不低于 A；不满足但达到审核线的进入人工队列；其余拒绝。单次最多自动发布 10 条。

## 5. 更新触发条件

- 定时触发：由系统 cron、GitHub Actions 或 WorkBuddy 自动化按 `config.schedule.cron` 调用；`schedule.enabled` 仅作声明，实际调度在平台侧配置。
- 手动触发：`python scripts/auto_update/pipeline.py [--dry-run] [--only-source ID]`。
- 审核触发：`python scripts/auto_update/pipeline.py --approve <id>` 或 `--reject <id>`，仅对 `review_queue.json` 中 `status=pending` 的条目生效。
- 写入内容：仅当存在自动发布或被批准的条目时，才修改 `data/news.json`、`assets/js/data.js`、`index.html`（缓存戳递增），并重建 `dist/pei-lab-standalone.html`；`git.enabled` 与 `git.push` 默认关闭，需显式开启才会提交/推送。

## 6. 审核机制

`review.mode` 三选一：

| 模式 | 行为 |
| --- | --- |
| `dry_run`（默认） | 仅写 `state/auto_update/candidates.json` 与日志，绝不改动站点文件 |
| `review` | 写入 `review_queue.json`，等待 `--approve` / `--reject` |
| `auto` | 达标条目直接写入站点，未达标但可审核的进入队列 |

审核队列每条记录包含 `id`、`status`、`decision`、`reasons`、`scores`、`candidate`、`proposed_entry` 与时间。`approvers` 与 `require_two_person_rule` 为扩展预留；当前实现以命令行审批为准，后续可接入邮件/企业微信审批。

## 7. 失败重试与日志

- 重试：HTTP 408/429/5xx 与网络异常按指数退避重试，`max_attempts=3`、`backoff_seconds=2`、`max_backoff_seconds=30`、`timeout_seconds=18`，均可在配置中修改。不可重试的 4xx 立即失败并记录。
- 日志：JSONL 写入 `logs/auto_update/pipeline.jsonl`，字段为 `ts`、`run_id`、`level`、`stage`、`message`、`data`；覆盖 collect/filter/dedupe/decide/review/apply 各阶段。
- 状态：`state/auto_update/last_run.json` 记录本次原始数据数、相关数、新增候选、自动发布/审核/拒绝数与写入数。
- 保留：日志按 `logging.retention_days`（默认 90 天）自动清理。
- 幂等：写入前再次按 `frontend_key` 核对已有条目；重复审批不会重复插入。

## 8. 扩展点

1. 新来源：在 `sources` 增加一项并新增同名适配器函数，返回统一的 `base_item` 结构。
2. 新判定维度：在 `scoring.weights` 增加权重，并在 `score_candidate` 中计算。
3. 新发布目标：在 `apply_updates` 增加写入器；当前已覆盖新闻数据与单文件版。
4. 新审核渠道：读取 `review_queue.json`，审批后调用 `pipeline.py --approve <id>`。
5. 新站点：复制 `config.json` 并通过 `--config` 指向新配置，无需修改代码。

## 9. 注意事项

- 本模块不替代人工终审。涉及人物荣誉、论文卷页、未公开成果等高影响内容，建议保持 `review` 模式并人工核对原文。
- 站点前端按标题前 26 字去重；若两条不同新闻标题前 26 字相同，后写入者不会展示，需在录入时调整标题。
- `news.json` 与 `data.js` 是双数据源，流水线会同时写入；手工修改任一文件后应重新运行构建脚本或同步另一文件。
