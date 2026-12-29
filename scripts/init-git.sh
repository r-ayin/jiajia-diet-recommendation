#!/usr/bin/env bash
# 佳佳家饮食推荐 · 一键初始化 Git 仓库、提交模板与门禁钩子脚本
set -e

echo "🌿 正在初始化「佳佳家饮食推荐」Git 版本库..."

if [ ! -d ".git" ]; then
  git init -b main 2>/dev/null || (git init && git checkout -B main)
fi

chmod +x .githooks/pre-commit
git config core.hooksPath .githooks
git config commit.template .gitmessage

git add .
if ! git diff --cached --quiet; then
  git commit -m "chore(release): 初始化佳佳家饮食推荐 v5.1.1 基线（含双向图谱引擎、视觉留档与维护手册）"
  git tag -a v5.1.1 -m "JiaJia Diet Recommendation v5.1.1 Baseline" 2>/dev/null || true
  echo "✅ Git 仓库初始化完成，已创建基线提交与标签 v5.1.1，并激活 .githooks/pre-commit 门禁与 .gitmessage 模板！"
else
  echo "ℹ️ 工作区已是最新提交状态。"
fi
