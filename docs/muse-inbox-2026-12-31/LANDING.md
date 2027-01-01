# Muse 互补巡检落地指令 2026-12-31

基线：GitHub origin/main 4ed96b1（Day 25）。以下 5 个文件已由 Muse 直写本仓库（未提交）：
- data/companies/sinochem-quanzhou.json（中化泉州石化二轮巡检，维持 open-campus；hotjob 校招 3 岗、实习栏泉州/暑期 0；蚌埠学院简章 404 已标注）
- data/companies/xiamen-tungsten.json（厦门钨业/厦钨新能二轮巡检，维持 open-campus；厦钨新能厦门电气/自动化工程师 2027 届在招、实习 0，金鹭校招 23/实习 0，cxtc.com 502 已标注）
- data/companies/hualian-xm.json（华联电子二轮巡检，维持 open-campus；官网校招仍 4 岗无日期、无实习入口）
- data/companies/hongfa.json（宏发二轮巡检，维持 open-campus；校招首页 24 岗批次 2026-08-28、实习专区仍 0 岗）
- data/queue.json（4 家 lastTrackedAt 同步为 2026-12-31）

Muse 已在 VM 同基线副本跑 node scripts/build_and_verify.mjs 全量通过（41/41 家、125 岗位）。

请桌面 Antigravity/Codex 执行：
1. node scripts/build_and_verify.mjs
2. git add 上述 5 个文件 + 构建产物（web/data-bundle.js、docs/data-bundle.js、docs/index.html、reports/summary_skills_ranking.md）+ 本 LANDING.md
3. commit 并 push（或并入 Day 26 日更同批提交）

注意：不要混入 2026-12-27 挂起包（九牧/铁拓/盈趣/明翰，用户已决定先不落地）。
