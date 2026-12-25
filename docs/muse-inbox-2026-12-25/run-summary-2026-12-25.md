# 重置前额度消耗 · 2026-12-25 上午轮次总结

## 额度
- 开跑（约10:10 CST）：Gemini 周剩余 100%（2026-12-27 10:35 CST 重置）、5小时 100%；Claude/GPT 周剩余 34%（2026-12-28 20:20 CST 重置）、5小时 100%。
- 收尾：Gemini 周剩余 92%、5小时 91%；Claude/GPT 未动，仍 34%。
- 背景：学生订阅 12-24 被撤销后用户已自费重订 AI Pro，12-25 上午明确恢复重置前消耗。模型用 gemini-helium-high/medium（Claude 池仅34%且重置更晚，保池；未用 Neon）。

## 仓库状态对齐
- 新克隆 xiaquan-ee-job-radar 到本目录，最新提交 2e23237 Day 17（2026-12-24），30 家企业、候选池 6 家。
- 未巡检 9 家中恒安、华电、金龙已排桌面 Day 18，本轮避开；其余 6 家全部跑完巡检调研。

## 本轮产出（batches/）
1. batch1-runner-tpv-sinochem.md — 建霖家居、冠捷显示、中化泉州石化巡检（15.5KB）
2. batch2-tungsten-hprt-dejishen.md — 厦门钨业/厦钨新能、厦门汉印、德基申电气巡检（20.7KB；首次调用因 headless 工具权限被拒无输出，改纯文本输出后成功）
3. batch3-candidates-wain-fourfaith-torch.md — 候选深挖：唯恩电气、厦门四信、福建火炬电子（30.6KB）
4. batch4-candidates-eastasia-qunfeng-goldstone.md — 东亚机械完整、群峰截断（17.4KB，超时中断）
5. batch4b-qunfeng-goldstone.md — 群峰+金石能源精简补跑（14.2KB）
- 共同结论：6 家巡检企业均未见 2028 届暑期专项；来源按 official-portal/campus-notice/intern-notice/unverified-lead 如实标注，未核验项已注明，未编造链接（报告内 URL 仍需落地前逐条实测）。

## 未落地 / 阻塞
- 克隆的仓库内容触发执行风险检查：本机不能在仓库内跑 git/build_and_verify/脚本，也未改 data/*.json。上述报告是独立调研稿，尚未写入雷达数据、未校验、未推送。
- 落地路径：派桌面 Antigravity/Codex 把 6 家巡检结论写入 companies/queue（lastTrackedAt=2026-12-25）+ 日报，候选深挖按转正建议处理，跑 build_and_verify 后经用户确认推送；或用户明确批准本机处理仓库内容后再落地。

## 后续接续（已存在的定时任务覆盖，不新建）
- antigravity-weekly-pre-reset-spend 每日 09:34：12-26 继续（建议顺序：先确认桌面 Day 18 是否完成恒安/华电/金龙并避开；任务 E 备战资产；任务 F PLC 仿真阶段1；C 来源审计的调研侧），12-27 09:34 做重置前收尾汇总（产出、消耗、待推送清单交用户确认）。
- xiaquan-radar-daily-complement 每日 19:27 互补轮次照常，注意与本目录批次去重（6 家巡检+6 家候选深挖已做，勿重跑）。
- 额度节奏：Gemini 仍剩 92%，远超巡检类任务消耗；12-26/27 应转向大任务（PLC 阶段1、备战资产）并给桌面日更+考试复习留头寸，Claude 池 34% 慎用。
