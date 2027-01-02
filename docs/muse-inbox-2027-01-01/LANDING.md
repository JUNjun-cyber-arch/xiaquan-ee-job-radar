# 落地指令 2027-01-01 晚互补巡检（Muse）

基线：origin/main 7268c73（Day 26）。12-31 互补 4 企已被 Day 26 收走，本批不含。
本批 11 家巡检档案已直写桌面仓库 data/companies/（lastTrackedAt=2027-01-01，状态全维持，均未见 2028 届 2027 暑期专批）：
- 2027-01-01 白天提前轮 8 家：sanan-opto、calb-xiamen、siert-xm、schneider-xiamen、fara-electronics、tianma-xiamen、uscxm、silan-xiamen
- 2027-01-01 晚互补轮 3 家：evada-xm、qixing-electric-qz、nflg
- data/queue.json 已同步上述 11 家 lastTrackedAt=2027-01-01（updatedAt 本已是 2027-01-01）
VM 同基线副本已跑 node scripts/build_and_verify.mjs 全量通过（42/42 家、128 岗位）。

桌面待办：跑 node scripts/build_and_verify.mjs 重新生成 web/data-bundle.js、docs/*、reports/summary_skills_ranking.md 后 commit/push（可与 Day 27 同批）。
明示不混入 2026-12-27 九牧/铁拓/盈趣/明翰挂起包（用户决定先不落地）。
桌面明日计划（科华/ABB/海辰巡检、立林或宇电转正）本批未触碰。
