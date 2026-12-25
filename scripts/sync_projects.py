#!/usr/bin/env python3
"""自动同步全部公开仓库到作品集网站 data.js。

由 GitHub Actions 定期运行：
- 从 GitHub API 拉取账号下所有公开、非 fork 仓库
- 排除 profile 仓库自身和网站仓库（alan.github.io）
- 复用 profile 仓库 scripts/descriptions.json 的多语言描述
- 保留已有项目的手动字段（tag / file 下载信息）
- 补充新仓库、按推送时间排序，写回 data.js

用法（本地）：
    GH_TOKEN=xxx python scripts/sync_projects.py
Actions 里 GITHUB_TOKEN 由环境提供。
"""
import json
import os
import re
import urllib.request
from datetime import datetime

USERNAME = "alanchan-io"
SITE_REPO = "alan.github.io"
EXCLUDE = {USERNAME.lower(), SITE_REPO.lower()}
LANGS6 = ["zh-CN", "zh-TW", "ja", "en", "ko", "es"]
HERE = os.path.dirname(os.path.abspath(__file__))
DATA_FILE = os.path.join(HERE, "..", "data.js")

TOKEN = os.environ.get("GH_TOKEN") or os.environ.get("GITHUB_TOKEN") or ""


def api_get(path):
    url = path if path.startswith("http") else "https://api.github.com" + path
    req = urllib.request.Request(url)
    req.add_header("Accept", "application/vnd.github+json")
    req.add_header("User-Agent", "sync-projects")
    if TOKEN:
        req.add_header("Authorization", "Bearer " + TOKEN)
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode("utf-8"))


def fetch_repos():
    repos, page = [], 1
    while True:
        batch = api_get(f"/users/{USERNAME}/repos?per_page=100&page={page}")
        if not batch:
            break
        repos.extend(batch)
        if len(batch) < 100:
            break
        page += 1
    return [r for r in repos
            if not r.get("private") and not r.get("fork")
            and r["name"].lower() not in EXCLUDE]


def fetch_descriptions():
    """从 profile 仓库读取四语言描述，失败则返回空。"""
    try:
        data = api_get(f"/repos/{USERNAME}/{USERNAME}/contents/scripts/descriptions.json")
        return json.loads(__import__("base64").b64decode(data["content"]).decode("utf-8"))
    except Exception:
        return {}


def find_desc(descs, repo):
    key = next((k for k in descs if k.lower() == repo.lower()), None)
    return descs.get(key) if key else None


def make_i18n(repo, description, language, descs):
    d = find_desc(descs, repo) or {}
    texts = {
        "zh-CN": d.get("zh-cn") or d.get("zhCN") or d.get("zh") or description or repo,
        "zh-TW": d.get("zh-tw") or d.get("zhTW") or d.get("zh") or description or repo,
        "ja": d.get("ja") or description or repo,
        "en": d.get("en") or description or repo,
    }
    texts["ko"] = texts["en"]
    texts["es"] = texts["en"]
    return {code: {
        "title": repo,
        "desc": texts[code],
        "tags": [language or "Tool"],
    } for code in LANGS6}


def load_data():
    src = open(DATA_FILE, encoding="utf-8").read()
    # 提取 const DATA = {...}; 之间的 JSON
    m = re.search(r"const DATA = (\{.*?\});\nDATA\.projects\.forEach", src, re.S)
    if not m:
        raise RuntimeError("无法解析 data.js 中的 DATA")
    return json.loads(m.group(1))


def save_data(data):
    src = open(DATA_FILE, encoding="utf-8").read()
    new_block = "const DATA = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\nDATA.projects.forEach"
    new_src = re.sub(r"const DATA = \{.*?\};\nDATA\.projects\.forEach",
                     lambda _: new_block, src, count=1, flags=re.S)
    open(DATA_FILE, "w", encoding="utf-8", newline="\n").write(new_src)


def main():
    repos = fetch_repos()
    descs = fetch_descriptions()
    data = load_data()

    existing = {p["repo"].lower(): p for p in data["projects"]}
    for r in repos:
        key = r["name"].lower()
        if key in existing:
            # 已有项目：保留手动字段（tag/file），不覆盖
            continue
        data["projects"].append({
            "repo": r["name"],
            "tag": "",
            "file": "",
            "i18n": make_i18n(r["name"], r.get("description"), r.get("language"), descs),
        })

    pushed = {r["name"].lower(): r.get("pushed_at") or "" for r in repos}
    # 清理已不存在或已改名的旧仓库条目（例如账号改名前的 profile 仓库）
    stale = [p["repo"] for p in data["projects"] if p["repo"].lower() not in pushed]
    if stale:
        data["projects"] = [p for p in data["projects"] if p["repo"].lower() in pushed]
        print("移除已不存在的项目：" + ", ".join(stale))
    data["projects"].sort(key=lambda p: pushed.get(p["repo"].lower(), p.get("pushed_at", "")), reverse=True)

    before = len(existing)
    save_data(data)
    print(f"同步完成：{before} → {len(data['projects'])} 个项目")


if __name__ == "__main__":
    main()
