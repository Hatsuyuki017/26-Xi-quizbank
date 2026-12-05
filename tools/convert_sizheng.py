#!/usr/bin/env python3
"""Convert questions.json (the parsed 习概 + 毛概 banks) into Quiz Ledger banks.

    python3 tools/convert_sizheng.py

Writes banks/sizheng/xi.json and banks/sizheng/mao.json, then rebuilds
banks/bundle.js (see tools/bundle.py). Question ids are kept exactly as in
questions.json, so backups exported by the old 习思想刷题.html still map onto
the same questions when imported.
"""
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "banks" / "sizheng"
TYPE = {"single": "single_choice", "multiple": "multiple_choice", "judge": "true_false"}
CHAPTER_RE = re.compile(r"^\s*[【\[]([^】\]]+)[】\]]\s*")

MAO_UNITS = [
    ("intro", "导论", "导论 马克思主义中国化时代化的历史进程与理论成果"),
    ("ch1", "第一章", "第一章 毛泽东思想及其历史地位"),
    ("ch2", "第二章", "第二章 新民主主义革命理论"),
    ("ch3", "第三章", "第三章 社会主义改造理论"),
    ("ch4", "第四章", "第四章 社会主义建设道路初步探索的理论成果"),
    ("ch5", "第五章", "第五章 中国特色社会主义理论体系的形成发展"),
    ("ch6", "第六章", "第六章 邓小平理论"),
    ("ch7", "第七章", "第七章 “三个代表”重要思想"),
    ("ch8", "第八章", "第八章 科学发展观"),
    ("misc", None, "未标注章节"),
]


def convert(q, unit):
    text = CHAPTER_RE.sub("", q["question"], count=1).strip()
    out = {"id": q["id"], "type": TYPE[q["type"]], "unit": unit, "question": text}
    if q["type"] == "judge":
        out["answer"] = q["answer"].strip() == "正确"
    else:
        out["options"] = [{"label": o["label"], "text": o["text"]} for o in q["options"]]
        labels = [a.strip() for a in re.split(r"[、,，\s]+", q["answer"]) if a.strip()]
        out["answer"] = labels[0] if q["type"] == "single" else labels
    return out


def main():
    qs = json.loads((ROOT / "questions.json").read_text(encoding="utf-8"))
    by_name = {name: uid for uid, name, _ in MAO_UNITS if name}

    def mao_unit(q):
        m = CHAPTER_RE.match(q["question"])
        name = (q.get("chapter") or (m.group(1) if m else "")).strip()
        return by_name.get(name, "misc")

    # Chapter order first, then the source order inside a chapter.
    rank = {uid: i for i, (uid, _, _) in enumerate(MAO_UNITS)}
    tord = {"single": 0, "multiple": 1, "judge": 2}
    mao = [q for q in qs if q["subject"] == "mao"]
    mao.sort(key=lambda q: (rank[mao_unit(q)], tord[q["type"]], q["sourceOrder"]))
    xi = sorted((q for q in qs if q["subject"] == "xi"), key=lambda q: (tord[q["type"]], q["sourceOrder"]))

    mao_qs = [convert(q, mao_unit(q)) for q in mao]
    used = {q["unit"] for q in mao_qs}
    banks = {
        "mao.json": {
            "schema": "quiz-ledger/bank@1",
            "id": "mao",
            "course": {"code": "毛概", "title": "毛泽东思想和中国特色社会主义理论体系概论", "language": {"question": "zh", "explanation": "zh"}},
            "meta": {"source": "毛泽东思想题库.md（由 parse_mao.py 解析）"},
            "units": [{"id": uid, "title": title} for uid, _, title in MAO_UNITS if uid in used],
            "questions": mao_qs,
        },
        "xi.json": {
            "schema": "quiz-ledger/bank@1",
            "id": "xi",
            "course": {"code": "习概", "title": "习近平新时代中国特色社会主义思想概论", "language": {"question": "zh", "explanation": "zh"}},
            "meta": {"source": "习近平新时代中国特色社会主义思想-复习题库(1).pdf（由 parse_questions.py 解析）"},
            "units": [{"id": "all", "title": "复习题库"}],
            "questions": [convert(q, "all") for q in xi],
        },
    }
    OUT.mkdir(parents=True, exist_ok=True)
    for name, bank in banks.items():
        (OUT / name).write_text(json.dumps(bank, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        print(f"banks/sizheng/{name}: {len(bank['questions'])} questions")
    subprocess.run([sys.executable, str(ROOT / "tools" / "bundle.py")], check=True)


if __name__ == "__main__":
    main()
