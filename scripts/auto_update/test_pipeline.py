#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""auto_update 流水线的离线单元测试：python -m unittest scripts/auto_update/test_pipeline.py"""

import sys
import unittest
from datetime import datetime, timedelta
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import pipeline as P  # noqa: E402


class PipelineTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.cfg = P.load_config()
        P._CURRENT_CFG = cls.cfg

    def base_item(self, **overrides):
        item = {
            "source_id": "test_a",
            "source_name": "测试来源",
            "tier": "A",
            "title": "扬州大学裴玮团队在团簇自旋开关领域取得进展",
            "url": "https://example.org/news/1",
            "desc": "裴玮与扬州大学合作者发表论文。",
            "date": "",
            "date_source": "search",
            "account": "测试来源",
            "doi": "",
            "forced_relevant": False,
            "relevance_score": 80,
            "frontend_key": "",
        }
        item.update(overrides)
        item["frontend_key"] = P.frontend_key(item["title"], self.cfg)
        return item

    def test_validate_config(self):
        self.assertTrue(P.validate_config(self.cfg))
        self.assertEqual(self.cfg["review"]["mode"], "dry_run")

    def test_normalize_doi(self):
        self.assertEqual(P.normalize_doi("https://doi.org/10.1021/JACS.6C07842."),
                         "10.1021/jacs.6c07842")
        self.assertEqual(P.normalize_doi("无 DOI"), "")

    def test_frontend_key_matches_frontend_rule(self):
        title = "  JPCL  在线发表：单层 h-BN 点缺陷自旋量子比特的退相干与磁场调控 "
        key = P.frontend_key(title, self.cfg)
        self.assertEqual(key, "JPCL在线发表：单层h-BN点缺陷自旋量子比特的退")
        self.assertEqual(len(key), 26)

    def test_relevance_rules(self):
        ok, score, _ = P.relevance(self.base_item(), self.cfg)
        self.assertTrue(ok)
        self.assertGreaterEqual(score, 55)

        ok, _, reasons = P.relevance(
            self.base_item(title="中国互联网协会副秘书长裴玮出席论坛",
                           desc="边端智能产业生态论坛"), self.cfg)
        self.assertFalse(ok)
        self.assertIn("命中排除词", reasons)

        ok, _, _ = P.relevance(
            self.base_item(title="周羽：在团簇里拨动自旋", desc="扬州大学物理学院"),
            self.cfg)
        self.assertTrue(ok)

        ok, _, _ = P.relevance(
            self.base_item(title="某高中运动会闭幕", desc="无课题组信息"), self.cfg)
        self.assertFalse(ok)

    def test_cluster_dedupe(self):
        a = self.base_item(title="扬州大学裴玮团队在团簇自旋开关领域取得进展")
        b = self.base_item(title="扬州大学裴玮团队在团簇自旋开关领域取得新进展",
                           source_id="test_b")
        c = self.base_item(title="黑磷量子点自陷激子研究获新进展", source_id="test_c")
        clustered = P.cluster_candidates([a, b, c], self.cfg)
        self.assertEqual(len(clustered), 2)
        self.assertEqual(clustered[0]["corroboration_count"], 2)

    def test_score_and_decide(self):
        today = P.now(self.cfg)
        fresh = (today.date() - timedelta(days=1)).isoformat()
        old = (today.date() - timedelta(days=90)).isoformat()

        auto = self.base_item(date=fresh, date_source="api", tier="A")
        P.score_candidate(auto, self.cfg, today)
        items = P.decide([auto], self.cfg, today)
        self.assertEqual(items[0]["action"], "auto_publish")

        inferred = self.base_item(date=fresh, date_source="inferred", tier="C",
                                  relevance_score=50)
        P.score_candidate(inferred, self.cfg, today)
        items = P.decide([inferred], self.cfg, today)
        self.assertIn(items[0]["action"], ("review", "reject"))

        stale = self.base_item(date=old, date_source="api", tier="A")
        P.score_candidate(stale, self.cfg, today)
        items = P.decide([stale], self.cfg, today)
        self.assertEqual(items[0]["action"], "reject")

    def test_bump_cache_stamp(self):
        today = P.now(self.cfg).strftime("%Y%m%d")
        html = '<script src="assets/js/data.js?v=%sa"></script>' % today
        updated, stamp = P.bump_cache_stamp(html, self.cfg)
        self.assertEqual(stamp, today + "b")
        self.assertIn("?v=" + today + "b", updated)

        old_html = '<script src="assets/js/data.js?v=20200101z"></script>'
        _, old_stamp = P.bump_cache_stamp(old_html, self.cfg)
        self.assertEqual(old_stamp, today + "a")

    def test_insert_news_js(self):
        text = "window.LAB = {\n  news: [\n    {\"date\": \"2026-01-01\"}\n  ]\n};\n"
        entry = {
            "date": "2026-12-10",
            "t": {"zh": "新条目", "en": "New"},
            "u": "https://example.org/2",
        }
        out = P.insert_news_js(text, [entry])
        self.assertEqual(out.count('"date": "2026-12-10"'), 1)
        self.assertEqual(out.count('"date": "2026-01-01"'), 1)
        self.assertIn('"zh": "新条目"', out)

    def test_entry_from_candidate(self):
        item = self.base_item(date="2026-12-10", date_source="page", tier="A")
        entry = P.entry_from_candidate(item)
        for key in ("date", "type", "pl", "src", "t", "d", "u"):
            self.assertIn(key, entry)
        self.assertEqual(entry["t"]["zh"], item["title"])
        self.assertEqual(entry["pl"], "web")


if __name__ == "__main__":
    unittest.main()
