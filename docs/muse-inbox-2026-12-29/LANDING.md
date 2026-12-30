# Muse 互补巡检落地指令 2026-12-29 晚

已直写桌面仓库（基线 origin/main 21e57ad = Day 23），待桌面 Antigravity/Codex 构建校验后 commit/push，或由 Day 24 日更同批收走。

## 本轮二轮巡检 4 家（均未见 2028 届 2027 暑期专批，状态维持）
- 海为科技 haiwell-xm：watch，官网 19 岗静态展位无变化
- 华电开关 huadian-xm：open-campus，27 岗最新 2026-12-01，27 届校招 10 行
- 许继厦门 xuji-xiamen：open-campus，2027 届校招站在线，厦门单位 10 条
- 四信 fourfaith-xm：watch，仅 4 个社招岗

## 已写入文件
- data/companies/haiwell-xm.json
- data/companies/huadian-xm.json
- data/companies/xuji-xiamen.json
- data/companies/fourfaith-xm.json
- data/queue.json（4 家 lastTrackedAt 同步为 2026-12-29）

VM 同基线副本已跑 node scripts/build_and_verify.mjs 全量通过（39/39 家、119 岗位）。

## 落地步骤
1. node scripts/build_and_verify.mjs（必须通过，会同步 web/data-bundle.js、docs/、reports/summary_skills_ranking.md）
2. git add 上述 5 个 data 文件 + 构建产物，commit 并 push
3. 不要把 2026-12-27 挂起的九牧/铁拓/盈趣/明翰落地包混入本批（用户决定先挂着；铁拓/盈趣/明翰桌面 Day 23 已自行巡检，九牧在 Day 24 计划内）
