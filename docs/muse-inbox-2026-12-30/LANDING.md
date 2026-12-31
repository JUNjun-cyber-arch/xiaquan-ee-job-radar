# Muse 互补巡检落地指令 2026-12-30

基线：GitHub origin/main f5a6b8e（Day 24）。以下 5 个文件已由 Muse 直写本仓库（未提交）：
- data/companies/kinglong.json（金龙客车二轮巡检，维持 open-campus）
- data/companies/runner-xiamen.json（建霖家居二轮巡检，维持 open-campus）
- data/companies/tpv-xiamen.json（冠捷二轮巡检，维持 watch；xmht.com 来源失效已标注）
- data/companies/hprt-xm.json（汉印二轮巡检，watch→open-campus）
- data/queue.json（4 家 lastTrackedAt 同步为 2026-12-30）

Muse 已在 VM 同基线副本跑 node scripts/build_and_verify.mjs 全量通过（40/40 家、122 岗位）。

请桌面 Antigravity/Codex 执行：
1. node scripts/build_and_verify.mjs
2. git add 上述 5 个文件 + 构建产物（web/data-bundle.js、docs/data-bundle.js、docs/index.html、reports/summary_skills_ranking.md）+ 本 LANDING.md
3. commit 并 push（或并入 Day 25 日更同批提交）

注意：不要混入 2026-12-27 挂起包（九牧/铁拓/盈趣/明翰，用户已决定先不落地）。
