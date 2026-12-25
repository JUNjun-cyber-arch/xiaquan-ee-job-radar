/* 自动生成文件，请勿手动编辑。运行 node scripts/build_and_verify.mjs 更新 */
window.__RADAR_DATA__ = {
  "schemaVersion": 2,
  "generatedAt": "2026-12-25",
  "overview": {
    "totalCompanies": 35,
    "totalQueue": 35,
    "pendingQueue": 0,
    "completionPct": 100,
    "totalMatchedRoleInstances": 107,
    "realInternJdRoles": 19,
    "campusRefRoles": 88,
    "summerSupportCount": 5,
    "summerFitCounts": {
      "fit-8w": 5,
      "short-4w": 1,
      "need-3m": 3,
      "negotiable": 16,
      "long-or-senior": 10
    },
    "trackedCompaniesCount": 35,
    "recruitStatusCounts": {
      "open-summer": 0,
      "open-daily": 1,
      "pre-heating": 0,
      "open-campus": 19,
      "not-opened": 0,
      "closed": 0,
      "watch": 15
    },
    "uniqueSkillCount": 28,
    "cityCounts": {
      "厦门": 28,
      "泉州": 8
    },
    "trackCounts": {
      "电力电子/储能与配电": 16,
      "高端装备与智能制造": 13,
      "半导体/光电与精密制造": 5,
      "流程工业与能源央国企": 1
    }
  },
  "roles": [
    {
      "id": "equip-elec",
      "name": "设备电气 / 电气设计实习生",
      "shortName": "电气设计实习",
      "category": "设计与集成",
      "summary": "协助完成配电柜、储能系统或成套装备的电气原理图绘制、BOM 整理、元器件选型核对及车间装配配合。",
      "typicalDay": "跟着导师学看整套电气原理图、用 AutoCAD/EPLAN 改局部图纸和端子表、核对物料 BOM 清单、去装配区跟着查线试电。",
      "courseLinks": [
        "电路（三相/功率）",
        "电机学（异步电机与起动）",
        "AutoCAD/EPLAN 基础（待补）"
      ],
      "starterProjectHint": "低压电机与控制柜国标选型器 + 经典控制回路原理图识读与排故沙盒"
    },
    {
      "id": "plc-debug",
      "name": "PLC 控制与自动化调试实习生",
      "shortName": "PLC 调试实习",
      "category": "控制与调试",
      "summary": "协助编写局部 PLC 控制逻辑、制作 HMI 触摸屏页面、核对 I/O 点表以及参与厂内设备通电联调与信号测试。",
      "typicalDay": "跟着工程师核对传感器/执行器 I/O 点表、在测试台架跑简单西门子/三菱 PLC 逻辑、调变频器基础参数、记录联调异常。",
      "courseLinks": [
        "自动控制原理",
        "电路逻辑基础",
        "主流 PLC 入门（待补）"
      ],
      "starterProjectHint": "浏览器 PLC 梯形图/ST 逻辑仿真与安全互锁校验平台"
    },
    {
      "id": "fab-equip",
      "name": "产线设备 / 维护工程实习生",
      "shortName": "设备工程实习",
      "category": "产线运维与改善",
      "summary": "在电池、开关或半导体制造基地协助执行自动化产线设备点检、预防性保养（PM）、故障记录、SOP 编写与 OEE 数据统计。",
      "typicalDay": "跟师父巡检产线机台、记录报警代码和停机原因、协助更新设备作业指导书（SOP）、参与简单传感器更换或自动化改善数据整理。",
      "courseLinks": [
        "电路基础",
        "自动控制原理",
        "机械识图与 PLC 入门（待补）"
      ],
      "starterProjectHint": "产线设备故障树排故 SOP 知识库 + 传感器/Modbus 日志诊断小工具"
    },
    {
      "id": "ee-test",
      "name": "电气 / 硬件产品测试实习生",
      "shortName": "产品测试实习",
      "category": "研发验证与质量",
      "summary": "协助搭建 UPS、储能 PCS、光伏逆变器、电池或开关器件测试台架，操作示波器/功率分析仪采集数据、编写测试报告并跟进缺陷复现。",
      "typicalDay": "按测试用例接好电子负载和示波器、抓开关电源纹波与效率波形、把实测数据整理成规范图表报告、帮研发复现偶发保护异常。",
      "courseLinks": [
        "电力电子技术",
        "电路（正弦/三相/磁耦合）",
        "电机学",
        "自动控制原理"
      ],
      "starterProjectHint": "示波器/Multisim 波形 CSV 自动分析（有效值/纹波/THD/效率）与测试报告生成器"
    },
    {
      "id": "tech-support",
      "name": "电气技术支持 / FAE 实习生",
      "shortName": "技术支持实习",
      "category": "客户与现场交付",
      "summary": "协助售前/售后工程师整理技术方案、配置报价单、查阅设备手册解答常规技术问题，以及在导师带领下参与厂内或项目现场调试跟做。",
      "typicalDay": "整理产品选型参数与技术协议文档、跟进客户常规技术咨询记录、在厂内测 Modbus/CAN 通信与开机自检流程、整理常见故障案例库。",
      "courseLinks": [
        "电路基础",
        "电力电子技术",
        "电机学"
      ],
      "starterProjectHint": "工业现场 Modbus/串口协议调试工具 + UPS/储能典型报错排查决策树"
    }
  ],
  "queue": {
    "schemaVersion": 2,
    "updatedAt": "2026-12-25",
    "dailyTargetCount": 2,
    "items": [
      {
        "order": 1,
        "id": "kehua-data",
        "name": "科华数据",
        "city": "厦门",
        "track": "电力电子/储能与配电",
        "priority": "S",
        "status": "done",
        "researchedAt": "2026-11-22",
        "lastTrackedAt": "2026-12-21",
        "focusHint": "UPS/储能PCS/光伏逆变器，重点扒硬件测试与技术支持岗"
      },
      {
        "order": 2,
        "id": "nflg",
        "name": "南方路机",
        "city": "泉州",
        "track": "高端装备与智能制造",
        "priority": "S",
        "status": "done",
        "researchedAt": "2026-11-22",
        "lastTrackedAt": "2026-12-22",
        "focusHint": "泉州洛江上市装备龙头，重点扒设备电气设计与PLC调试/售后"
      },
      {
        "order": 3,
        "id": "abb-xiamen",
        "name": "ABB（厦门工业中心）",
        "city": "厦门",
        "track": "电力电子/储能与配电",
        "priority": "S",
        "status": "done",
        "researchedAt": "2026-11-22",
        "lastTrackedAt": "2026-12-21",
        "focusHint": "中低压开关柜与配电外企标杆，扒电气工程/设备维护/技术支持与英语门槛"
      },
      {
        "order": 4,
        "id": "hithium",
        "name": "海辰储能",
        "city": "厦门",
        "track": "电力电子/储能与配电",
        "priority": "S",
        "status": "done",
        "researchedAt": "2026-11-22",
        "lastTrackedAt": "2026-12-21",
        "focusHint": "厦门同安储能独角兽，扒设备工程/电气测试/储能系统技术支持"
      },
      {
        "order": 5,
        "id": "hongfa",
        "name": "宏发股份",
        "city": "厦门",
        "track": "电力电子/储能与配电",
        "priority": "S",
        "status": "done",
        "researchedAt": "2026-11-22",
        "lastTrackedAt": "2026-12-22",
        "focusHint": "全球继电器龙头，重点扒设备电气/自动化装备开发/产品测试岗"
      },
      {
        "order": 6,
        "id": "schneider-xiamen",
        "name": "施耐德电气（厦门）",
        "city": "厦门",
        "track": "电力电子/储能与配电",
        "priority": "A",
        "status": "done",
        "researchedAt": "2026-11-22",
        "lastTrackedAt": "2026-12-22",
        "focusHint": "外企中低压配电与工业自动化，对比ABB看实习门槛与岗位差异"
      },
      {
        "order": 7,
        "id": "fara-electronics",
        "name": "法拉电子",
        "city": "厦门",
        "track": "电力电子/储能与配电",
        "priority": "A",
        "status": "done",
        "researchedAt": "2026-11-23",
        "lastTrackedAt": "2026-12-23",
        "focusHint": "薄膜电容全球龙头，扒设备电气/测试与产线自动化岗"
      },
      {
        "order": 8,
        "id": "tianma-xiamen",
        "name": "天马微电子（厦门）",
        "city": "厦门",
        "track": "半导体/光电与精密制造",
        "priority": "A",
        "status": "done",
        "researchedAt": "2026-11-23",
        "lastTrackedAt": "2026-12-23",
        "focusHint": "翔安显示面板大厂，扒设备工程师/厂务电气真实倒班与培养情况"
      },
      {
        "order": 9,
        "id": "sanan-opto",
        "name": "三安光电（厦门/泉州）",
        "city": "厦门/泉州",
        "track": "半导体/光电与精密制造",
        "priority": "A",
        "status": "done",
        "researchedAt": "2026-11-24",
        "lastTrackedAt": "2026-12-21",
        "focusHint": "跨厦泉双基地，对比光电芯片设备工程与厂务动力电气岗"
      },
      {
        "order": 10,
        "id": "uscxm",
        "name": "联芯集成电路",
        "city": "厦门",
        "track": "半导体/光电与精密制造",
        "priority": "A",
        "status": "done",
        "researchedAt": "2026-11-24",
        "lastTrackedAt": "2026-12-23",
        "focusHint": "翔安晶圆厂，扒设备工程师/厂务电力系统要求与暑期项目详情"
      },
      {
        "order": 11,
        "id": "silan-xiamen",
        "name": "士兰集科 / 士兰明镓",
        "city": "厦门",
        "track": "半导体/光电与精密制造",
        "priority": "A",
        "status": "done",
        "researchedAt": "2026-11-25",
        "lastTrackedAt": "2026-12-22",
        "focusHint": "海沧功率半导体晶圆制造，扒设备工程与测试岗"
      },
      {
        "order": 12,
        "id": "jomoo",
        "name": "九牧集团（智能工厂）",
        "city": "泉州",
        "track": "高端装备与智能制造",
        "priority": "A",
        "status": "done",
        "researchedAt": "2026-11-25",
        "lastTrackedAt": "2026-12-22",
        "focusHint": "（已前置优先补齐泉州与 PLC 样本）南安 5G 智能工厂标杆，重点核实设施运维/产线电气与 PLC 编程岗"
      },
      {
        "order": 13,
        "id": "ttm-quanzhou",
        "name": "铁拓机械",
        "city": "泉州",
        "track": "高端装备与智能制造",
        "priority": "A",
        "status": "done",
        "researchedAt": "2026-11-26",
        "lastTrackedAt": "2026-12-22",
        "focusHint": "（已前置优先补齐泉州装备与 PLC 样本）泉州洛江北交所上市装备厂，对比南方路机看厂内联调与电控要求"
      },
      {
        "order": 14,
        "id": "intretech",
        "name": "盈趣科技",
        "city": "厦门",
        "track": "高端装备与智能制造",
        "priority": "A",
        "status": "done",
        "researchedAt": "2026-11-26",
        "lastTrackedAt": "2026-12-22",
        "focusHint": "海沧智能制造与电子产品测试大户，扒自动化电气与测试工程岗"
      },
      {
        "order": 15,
        "id": "xiamen-ampace",
        "name": "厦门新能安（Ampace）",
        "city": "厦门",
        "track": "电力电子/储能与配电",
        "priority": "A",
        "status": "done",
        "researchedAt": "2026-11-27",
        "lastTrackedAt": "2026-12-24",
        "focusHint": "宁德时代与ATL合资储能/小动力电池企业，扒测试/设备/自动化岗"
      },
      {
        "order": 16,
        "id": "kinglong",
        "name": "金龙客车",
        "city": "厦门",
        "track": "高端装备与智能制造",
        "priority": "B",
        "status": "done",
        "researchedAt": "2026-11-27",
        "lastTrackedAt": "2026-12-25",
        "focusHint": "集美新能源整车，扒三电测试/整车电气与售后技术支持"
      },
      {
        "order": 17,
        "id": "runner-xiamen",
        "name": "建霖家居（智能制造）",
        "city": "厦门",
        "track": "高端装备与智能制造",
        "priority": "B",
        "status": "done",
        "researchedAt": "2026-11-28",
        "lastTrackedAt": "2026-12-25",
        "focusHint": "集美上市制造企业，扒自动化设备电气与测试工程岗"
      },
      {
        "order": 18,
        "id": "tpv-xiamen",
        "name": "冠捷显示科技（厦门）",
        "city": "厦门",
        "track": "半导体/光电与精密制造",
        "priority": "B",
        "status": "done",
        "researchedAt": "2026-11-28",
        "lastTrackedAt": "2026-12-25",
        "focusHint": "翔安大型电子制造厂，扒测试工程与产线自动化设备岗"
      },
      {
        "order": 19,
        "id": "sinochem-quanzhou",
        "name": "中化泉州石化",
        "city": "泉州",
        "track": "流程工业与能源央国企",
        "priority": "B",
        "status": "done",
        "researchedAt": "2026-11-29",
        "lastTrackedAt": "2026-12-25",
        "focusHint": "泉州惠安大型流程工业，扒电气运行维护/继电保护与仪表自动化（区分正式用工与基地）"
      },
      {
        "order": 20,
        "id": "xiamen-tungsten",
        "name": "厦门钨业 / 厦钨新能",
        "city": "厦门",
        "track": "电力电子/储能与配电",
        "priority": "B",
        "status": "done",
        "researchedAt": "2026-11-29",
        "lastTrackedAt": "2026-12-25",
        "focusHint": "厦门新能源电池正极材料龙头，扒工厂设备电气与自动化控制岗（区分不同实体基地）"
      },
      {
        "order": 21,
        "id": "quangong-qz",
        "name": "福建泉工股份",
        "city": "泉州",
        "track": "高端装备与智能制造",
        "priority": "A",
        "status": "done",
        "researchedAt": "2026-12-14",
        "lastTrackedAt": "2026-12-24",
        "focusHint": "二期启动：泉州台商区成套智能装备单项冠军，重点扒 EPLAN/西门子博途电气设计、PLC 厂内联调与售后技术支持"
      },
      {
        "order": 22,
        "id": "haiwell-xm",
        "name": "厦门海为科技（Haiwell）",
        "city": "厦门",
        "track": "高端装备与智能制造",
        "priority": "A",
        "status": "done",
        "researchedAt": "2026-12-14",
        "lastTrackedAt": "2026-12-24",
        "focusHint": "二期启动：集美软件园三期/翔安火炬国产 PLC/HMI/SCADA 专精特新小巨人，重点扒工控调试、技术支持与产品测试"
      },
      {
        "order": 23,
        "id": "hengan-qz",
        "name": "恒安集团（晋江/泉州基地）",
        "city": "泉州",
        "track": "高端装备与智能制造",
        "priority": "A",
        "status": "done",
        "researchedAt": "2026-12-15",
        "lastTrackedAt": "2026-12-25",
        "focusHint": "二期储备：晋江/泉州连续高速自动化产线规模大，重点查产线设备维护与 PLC 电气控制及高校实训合作"
      },
      {
        "order": 24,
        "id": "huadian-xm",
        "name": "厦门华电开关",
        "city": "厦门",
        "track": "电力电子/储能与配电",
        "priority": "A",
        "status": "done",
        "researchedAt": "2026-12-15",
        "lastTrackedAt": "2026-12-25",
        "focusHint": "二期储备：厦门本地中高压配电开关柜核心企业，横向对比 ABB/施耐德看电气设计、质量测试与技术支持"
      },
      {
        "order": 25,
        "id": "hprt-xm",
        "name": "厦门汉印实业",
        "city": "厦门",
        "track": "高端装备与智能制造",
        "priority": "B",
        "status": "done",
        "researchedAt": "2026-12-16",
        "lastTrackedAt": "2026-12-25",
        "focusHint": "二期储备：厦门理工电气与智能制造专场合作硬件企业，重点查电气测试与技术支持实习入口"
      },
      {
        "order": 26,
        "id": "dejishen-xm",
        "name": "德基申（厦门）电气",
        "city": "厦门",
        "track": "电力电子/储能与配电",
        "priority": "B",
        "status": "done",
        "researchedAt": "2026-12-16",
        "lastTrackedAt": "2026-12-25",
        "focusHint": "二期储备：厦门理工电气专场配网技术储干企业，重点查配电图纸设计与样品测试对比样本"
      },
      {
        "order": 27,
        "id": "siert-xm",
        "name": "厦门航天思尔特",
        "city": "厦门",
        "track": "高端装备与智能制造",
        "priority": "A",
        "status": "done",
        "researchedAt": "2026-12-21",
        "lastTrackedAt": "2026-12-21",
        "focusHint": "自主拓展：中国航天科工旗下集美灌口机器人系统集成“小巨人”，重点扒 PLC 调试、电气设计与售后调试实习"
      },
      {
        "order": 28,
        "id": "minghan-xm",
        "name": "厦门明翰电气",
        "city": "厦门",
        "track": "电力电子/储能与配电",
        "priority": "A",
        "status": "done",
        "researchedAt": "2026-12-22",
        "lastTrackedAt": "2026-12-22",
        "focusHint": "候选转正：翔安火炬园国家级配电小巨人（ABB 联合制造商），重点扒中低压开关柜电气设计、DTU/TTU 配网自动化与 35kV 继保技术支持"
      },
      {
        "order": 29,
        "id": "evada-xm",
        "name": "厦门爱维达电子",
        "city": "厦门",
        "track": "电力电子/储能与配电",
        "priority": "A",
        "status": "done",
        "researchedAt": "2026-12-23",
        "lastTrackedAt": "2026-12-23",
        "focusHint": "候选转正：海沧国家级专精特新重点“小巨人”暨厦理横向合作企业，专注 UPS/储能 PCS/逆变器，重点扒电源硬件应力测试、功率硬件与技术支持"
      },
      {
        "order": 30,
        "id": "motic-electric-xm",
        "name": "麦克奥迪（厦门）电气",
        "city": "厦门",
        "track": "电力电子/储能与配电",
        "priority": "A",
        "status": "done",
        "researchedAt": "2026-12-24",
        "lastTrackedAt": "2026-12-24",
        "focusHint": "候选转正：翔安火炬园国资控股上市电气龙头（300341）暨厦理联合培养基地/SST 创新联合体牵头单位，重点扒中高压绝缘试验、仿真研发与技术支持"
      },
      {
        "order": 31,
        "id": "eastasia-mach-xm",
        "name": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
        "city": "厦门",
        "track": "高端装备与智能制造",
        "priority": "A",
        "status": "done",
        "researchedAt": "2026-12-25",
        "lastTrackedAt": "2026-12-25",
        "focusHint": "候选转正（P1）：同安 A 股上市装备龙头（301028，2026-01 更名鼎熔岩），同翔新基地 2026 年中竣工验收，重点扒设备工程、永磁变频电控与售前应用"
      },
      {
        "order": 32,
        "id": "fourfaith-xm",
        "name": "厦门四信（四信数字科技）",
        "city": "厦门",
        "track": "电力电子/储能与配电",
        "priority": "A",
        "status": "done",
        "researchedAt": "2026-12-25",
        "lastTrackedAt": "2026-12-25",
        "focusHint": "候选转正（P1）：集美软件园三期紧邻厦理国家级“小巨人”，旗下四信智慧电力专攻配网 DTU/FTU 通信与工业网关，重点扒技术支持与终端测试"
      },
      {
        "order": 33,
        "id": "wain-xm",
        "name": "厦门唯恩电气（WAIN）",
        "city": "厦门",
        "track": "电力电子/储能与配电",
        "priority": "B",
        "status": "done",
        "researchedAt": "2026-12-25",
        "lastTrackedAt": "2026-12-25",
        "focusHint": "候选转正（P2）：翔安千人级重载连接器与新能源高压线束小巨人，官网 2026-09 校招在招 QE/新能源研发/线束研发且明文周末双休"
      },
      {
        "order": 34,
        "id": "qunfeng-qz",
        "name": "福建群峰机械",
        "city": "泉州",
        "track": "高端装备与智能制造",
        "priority": "B",
        "status": "done",
        "researchedAt": "2026-12-25",
        "lastTrackedAt": "2026-12-25",
        "focusHint": "候选转正（P2）：泉州南安国家级机电液成套装备小巨人，补强泉州装备 PLC 四强样本，重点直联探测厂内电气联调/测试助理"
      },
      {
        "order": 35,
        "id": "xuji-xiamen",
        "name": "许继（厦门）智能电力设备",
        "city": "厦门",
        "track": "电力电子/储能与配电",
        "priority": "A",
        "status": "done",
        "researchedAt": "2026-12-25",
        "lastTrackedAt": "2026-12-25",
        "focusHint": "自主拓展：中国电气装备/许继集团旗下翔安火炬园央企中高压开关底座，重点扒工程设计、出厂调试测试与技术支持"
      }
    ],
    "phase2Candidates": [
      {
        "id": "torch-electron-qz",
        "name": "福建火炬电子科技股份有限公司",
        "city": "泉州",
        "track": "半导体/光电与精密制造",
        "roles": [
          "fab-equip",
          "ee-test"
        ],
        "reason": "【2026-12-25 深挖+实测｜暂列 P3 有条件观察池】A 股上市元器件龙头（603678，2025 年报营收 41.21 亿/员工 3,083 人，CNAS 实验室+国家企业技术中心）；实测官网 join.php（HTTP 200 跳转 http）确有五天八小时、免费午餐、双人酒店式公寓、校招邮箱 xyzp@torch.cn 及电话 0595-22353525。但未见 2028 届暑期专批及已核验 2027 届高校简章，且 8 周暑期面临泉州跨城住宿待定+MLCC 无尘服/两班倒+涉密权限受限四重阻力；暂置观察池，待 2027 春季确认白班/宿舍或 2028 届秋招再转正。",
        "clueUrl": "https://www.torch.cn/"
      },
      {
        "id": "gold-stone-qz",
        "name": "福建省金石能源股份有限公司",
        "city": "泉州",
        "track": "高端装备与智能制造",
        "roles": [
          "equip-elec",
          "plc-debug",
          "fab-equip"
        ],
        "reason": "【2026-12-25 深挖+实测｜暂列 P2-/P3 有条件观察池】泉州晋江五里园泉源路 17 号（另鲤城金上路 88 号），HJT/HBC 光伏整线小巨人，技术偏好 EPLAN+西门子/倍福+Profinet/EtherCAT；实测官网 join-us.html 与 /join-us 均 HTTP 200 但仅静态页无岗位单，contact-us.html 仅业务邮箱 sales@/services@ 及 400 6060 635。因未见 2028 届暑期与 2027 校招岗单、社招多限 3–10 年且现场交付出差强度极高，暂置观察池，待 2027 年 3–5 月晋江引才/直联确认厂内不外派再转正。",
        "clueUrl": "https://www.g-solar.com/join-us.html"
      },
      {
        "id": "hualian-xm",
        "name": "厦门华联电子股份有限公司",
        "city": "厦门",
        "track": "电力电子/储能与配电",
        "roles": [
          "ee-test",
          "equip-elec"
        ],
        "reason": "【2026-12-25 联网发掘+实测】同翔高新城舫阳南路 189-1 号，国家企业技术中心及国家技术创新示范企业；实测官网校招页 job/4317.html（HTTP 200）公开在招「硬件工程师（电源方向）」，明确欢迎电力电子/电气自动化本科优秀应届生，要求 DC-DC/正激反激拓扑、磁性器件、Altium Designer 与电源测试报告，高度匹配电源硬件测试与设计方向。",
        "clueUrl": "https://www.xmhl.com/job/4317.html"
      },
      {
        "id": "calb-xiamen",
        "name": "中创新航新能源（厦门）有限公司（CALB）",
        "city": "厦门",
        "track": "电力电子/储能与配电",
        "roles": [
          "fab-equip",
          "plc-debug",
          "ee-test"
        ],
        "reason": "【2026-12-25 联网发掘+实测】厦门翔安区民安大道 6666 号大型动力及储能电池基地；实测官网 Recruitment.html 与 calbjs.zhiye.com/campus/jobs（HTTP 200），公开 2027 届「设备工程师（厦门 2027 届）J14780」「工艺/质量工程师」含 OEE 提升、设备参数优化与电气改造，可与海辰储能、厦门新能安形成翔安/同安储能电池三强对照。",
        "clueUrl": "https://calbjs.zhiye.com/campus/jobs"
      },
      {
        "id": "setfuse-xm",
        "name": "厦门赛尔特电子股份有限公司（SETsafe | SETfuse）",
        "city": "厦门",
        "track": "电力电子/储能与配电",
        "roles": [
          "ee-test",
          "tech-support"
        ],
        "reason": "【2026-12-25 联网发掘+实测】总部位于厦门翔安，专注光伏逆变器、储能系统、EV 充电与数据中心用电路安全保护元器件与模组，自建 CNAS/WTDP/CTF 实验中心并参编国标；实测官网 Job-and-Requirements.html（HTTP 200），配多线免费班车与人才宿舍，适合补强安规可靠性测试与 FAE 支持样本。",
        "clueUrl": "https://www.setsafe.cn/Career-Opportunities/Job-and-Requirements.html"
      }
    ]
  },
  "changelog": [
    {
      "day": 1,
      "date": "2026-11-22",
      "batchId": "day-1",
      "reportFile": "daily-2026-11-22.md",
      "addedCompanies": [
        "kehua-data",
        "nflg"
      ],
      "headline": "雷达建站首发：厦门「科华数据」× 泉州「南方路机」",
      "keyTakeaway": "初步建立厦门电力电子与泉州高端装备双赛道样本，验证跨企业技能聚合与横向对比框架。"
    },
    {
      "day": 2,
      "date": "2026-11-22",
      "batchId": "day-2",
      "reportFile": "daily-2026-11-22-test-run.md",
      "addedCompanies": [
        "abb-xiamen",
        "hithium"
      ],
      "headline": "升级「2027 暑期/日常实习生专用雷达」（参考 2025–2026 实习信息复核前 4 企）",
      "keyTakeaway": "基于 2025/2026 招聘资料复核：① 科华、ABB、海辰明确存在暑期 2～3 个月项目窗口且带转正机制；② 南方路机较少办大规模独立暑期网申，需春季直联 HR 或校内宣讲协商；③ 大三投实习前最核心的基础在于电路/电力电子原理、原理图识读、示波器/AutoCAD 入门与清晰排故表达。"
    },
    {
      "day": 3,
      "date": "2026-11-22",
      "batchId": "day-3",
      "reportFile": "daily-2026-11-22-batch3-intern.md",
      "addedCompanies": [
        "hongfa",
        "schneider-xiamen"
      ],
      "headline": "按实习视角新增双企：「宏发股份（集美/海沧）」×「施耐德电气（翔安）」",
      "keyTakeaway": "全库已达 6/20 企。① 宏发距厦门理工较近、支持暑期 1.5～3 个月实习并配基础食宿班车，适合大三切入继电器测试与自动化设备；② 施耐德与 ABB 同属翔安外企配电样本，作息相对规范且具备 Intern-to-Fulltime 通道，但历史暑期项目偏 6–9 月（约 3 个月），面试关注 8D/RCA 质量分析与英文读写。"
    },
    {
      "day": 4,
      "date": "2026-11-23",
      "batchId": "day-4",
      "reportFile": "daily-2026-11-23.md",
      "addedCompanies": [
        "fara-electronics",
        "tianma-xiamen"
      ],
      "headline": "双企深挖：「法拉电子（海沧）」×「天马微电子（翔安）」",
      "keyTakeaway": "全库推进至 8/20 企。① 天马支持 7–8 月约 2 个月暑期并带「Offer 直通车」机制，厂务电气较对口强电本科，产线设备/电测多涉及无尘服、倒班与色觉体检条件；② 法拉电子以大四顶岗见习/校招为主（标为 campus-ref），官网与校招要求重视 PLC（梯形图/ST）与测试上位机（C#/LabVIEW）基础。"
    },
    {
      "day": 5,
      "date": "2026-11-24",
      "batchId": "day-5",
      "reportFile": "daily-2026-11-24.md",
      "addedCompanies": [
        "sanan-opto",
        "uscxm"
      ],
      "headline": "双企深挖：「三安光电（厦门/泉州）」×「联芯集成电路（翔安 12 寸晶圆厂）」",
      "keyTakeaway": "全库进度过半至 10/20 企。① 联芯每年 5 月前后开放的暑期项目暨校招提前批通常约 4 周并附秋招直通卡（如需拉满 8 周须面试协商，2025 公开公告列工艺整合/工艺/良率方向，设备本科暑期直投须当期核实）；② 三安光电以毕业顶岗及提前批为主（标为 campus-ref），在厦门与泉州南安双基地均设有厂务与设备方向。"
    },
    {
      "day": 6,
      "date": "2026-11-25",
      "batchId": "day-6",
      "reportFile": "daily-2026-11-25-day-6.md",
      "addedCompanies": [
        "silan-xiamen",
        "jomoo"
      ],
      "headline": "双企深挖：「士兰集科 / 士兰明镓（海沧）」×「九牧集团·智能工厂（南安）」",
      "keyTakeaway": "全库推进至 12/20 企。① 士兰厦门制造中心校招本科设备（80人）/测试设备（8人）对口度高，但已公开实习简章为士兰明镓 12 小时两班倒「生产实习生」，暂缺大三 8 周研发暑期夏令营（标为 long-or-senior）；② 九牧南安 5G 灯塔工厂在 NCSS 明确招募「电气设计百川生」（6.5–7.5K/月，要求 CAD+PLC）与「生产技术（电气）」，同样以春秋招/订单班为主（标为 campus-ref + long-or-senior），配标双公寓及厦泉南安周末班车。"
    },
    {
      "day": 7,
      "date": "2026-11-26",
      "batchId": "day-7",
      "reportFile": "daily-2026-11-26-day-7.md",
      "addedCompanies": [
        "ttm-quanzhou",
        "intretech"
      ],
      "headline": "双企深挖：「铁拓机械（泉州洛江）」×「盈趣科技（厦门海沧）」",
      "keyTakeaway": "全库推进至 14/20 企（70%）。① 铁拓机械与南方路机同处泉州洛江，研发三部电气岗明确覆写原理图+PLC+HMI+AutoCAD/SolidWorks（标为 campus-ref + negotiable，春季可直联协商）；② 盈趣科技系厦门理工“实践教学基地+双百计划”深度合作名企，自研 ITTS 测试系统与自动化测试工装高度对口「产品测试」与「PLC/上位机联调」，但日常实习偏重 3–6 个月连贯出勤（标为 need-3m），大三仅做 8 周需通过校企通道提前协商。"
    },
    {
      "day": 8,
      "date": "2026-11-27",
      "batchId": "day-8",
      "reportFile": "daily-2026-11-27-day-8.md",
      "addedCompanies": [
        "xiamen-ampace",
        "kinglong"
      ],
      "headline": "双企深挖：「厦门新能安（Ampace·同安）」×「金龙客车（大金龙·集美）」",
      "keyTakeaway": "全库推进至 16/20 企（80%）。① 厦门新能安虽在官网设有常年实习入口并专门面向本科开设同安「“芯”跃计划」（测试/设备/工艺/认证，月薪 7–9K + 免费公寓式单人宿舍），但日常实习普遍偏好每周 3–4 天且连续 3 个月+（标为 need-3m + campus-ref）；② 金龙客车总部就在集美，研发/售后/工艺/质量岗均明确招收电气本科并全包食宿班车，但主渠道为校招入职半年车间轮岗实习及高校教学实践基地（标为 long-or-senior + campus-ref），少见公开独立 8 周暑期网申。"
    },
    {
      "day": 9,
      "date": "2026-11-28",
      "batchId": "day-9",
      "reportFile": "daily-2026-11-28-day-9.md",
      "addedCompanies": [
        "runner-xiamen",
        "tpv-xiamen"
      ],
      "headline": "双企深挖：「建霖家居（智能制造·集美）」×「冠捷显示科技（厦门·翔安）」",
      "keyTakeaway": "全库推进至 18/20 企（90%）。两家均属本地大型制造业但均未见面向大三的统一 8 周暑期夏令营（标为 long-or-senior + campus-ref）：① 建霖家居总部就在集美区天凤路（紧邻厦门理工），2027「未来引擎」校招本科研发/智造营运 6–8K/月，需核对岗位在厦门（QA/机器人储干）与漳州（PLC电控）的分布；② 冠捷厦门位于翔安翔海路（2026-10 已赴厦门理工双选会，开薪 6–10K/月），但公开实习以高职 6 个月+产线两班倒「岗位实习」（5–6.5K/月）为主，本科生须盯紧五天八小时常白班的测试/自动化/质量工程校招通道。"
    },
    {
      "day": 10,
      "date": "2026-11-29",
      "batchId": "day-10",
      "reportFile": "daily-2026-11-29-day-10.md",
      "addedCompanies": [
        "sinochem-quanzhou",
        "xiamen-tungsten"
      ],
      "headline": "一期 20 企收官双企：「中化泉州石化（惠安央企）」×「厦门钨业 / 厦钨新能（海沧/集美）」",
      "keyTakeaway": "一期 20/20 企（100%）圆满收官！① 中化泉州石化是泉州惠安央企正式编制旗舰（直签合同+七险二金+免费班车，本科「生产运行岗」直招电气/自动化），但无大三独立 8 周暑期夏令营且明确要求四班三倒与 CET-4≥425；② 厦门钨业系（厦钨新能海沧、厦门金鹭/虹鹭集美/同安/海沧）同样以 8–9 月全球校招与校企实践基地为主（金鹭标明 5 天 7.5 小时+七险二金+13 天春节假），本科侧重 PLC/变频器/CAD-EPLAN/OPC UA 产线自动化与设备运维。"
    },
    {
      "day": 11,
      "date": "2026-12-14",
      "batchId": "day-11",
      "reportFile": "daily-2026-12-14-day-11.md",
      "addedCompanies": [
        "quangong-qz",
        "haiwell-xm"
      ],
      "headline": "二期扩容首发双企：「福建泉工股份（泉州台商区）」×「厦门海为科技 Haiwell（集美/翔安）」",
      "keyTakeaway": "二期 6 企正式并入队列，全库推进至 22/26 企（85%）。两家均未设大三独立 8 周暑期夏令营（均标为 negotiable + campus-ref），但工控含金量突出：① 泉工股份官网电气工程师直接明文要求 EPLAN/Pro Panel + 西门子 TIA Portal（S7-1200/1500），应届「售后管培生」（6–8K/月）配 3 个月厂内安装调试培训考核与免费宿舍，与南方路机/铁拓形成泉州成套装备 PLC 三强；② 海为科技为 2026 国家级专精特新“小巨人”，总部就在集美软件园三期（紧邻厦门理工）且官网公示 5 天 8 小时（8:30–17:15）+ 岛内免费班车，极适合就近切入国产 PLC/HMI/SCADA 应用调试、技术支持与 EMC/板级测试。"
    },
    {
      "day": 12,
      "date": "2026-12-15",
      "batchId": "day-12",
      "reportFile": "daily-2026-12-15-day-12.md",
      "addedCompanies": [
        "hengan-qz",
        "huadian-xm"
      ],
      "headline": "二期推进双企：「恒安集团（晋江/泉州基地）」×「厦门华电开关（湖里火炬园）」",
      "keyTakeaway": "全库推进至 24/26 企（92%）。两家均未在官网单设统一大三 8 周暑期夏令营（均标为 campus-ref）：① 恒安集团以「千帆计划」校招（生产管培生·设备方向，5–7K/月）与本地产教融合基地为主，晋江安海产线含大量 PLC/全伺服/ABB 机械手/MES+SCADA，但基层轮岗期多涉两班/三班倒且需锁定晋江基地（标为 long-or-senior）；② 厦门华电开关为岛内火炬园国家级专精特新“小巨人”（2026-12-01 仍在招 27 届「技术储备工程师」20 人及质量/海外支持岗，配六险一金+人才公寓+免费工作餐），横向对标 ABB/施耐德，强要求 KYN 开关柜一二次回路、8D/PFMEA 及良好英语读写（标为 negotiable）。"
    },
    {
      "day": 13,
      "date": "2026-12-16",
      "batchId": "day-13",
      "reportFile": "daily-2026-12-16-day-13.md",
      "addedCompanies": [
        "hprt-xm",
        "dejishen-xm"
      ],
      "headline": "二期收官双企：「厦门汉印实业（湖里/同安）」×「德基申（厦门）电气（海沧东孚）」",
      "keyTakeaway": "二期 26/26 企（100%）全面收官！两家均未在官网单设统一大三 8 周暑期夏令营，均具厦门理工产学研/校企合作背景且适合春季主动直联协商（均标为 negotiable + campus-ref）：① 厦门汉印实业（母体汉印股份为国家级制造业单项冠军及 2025 国家企业技术中心）北森官网在招硬件/嵌入式校招及社招测试工程师，偏弱电硬件板级测试、8D 客诉闭环与产线工装治具；② 德基申（厦门）电气（海沧东孚 1.138 亿元注册资本高新小巨人）官网明文公布与厦门理工学院开展校企融合，主攻 10kV/35kV 一二次融合成套开关与 FTU/DTU（满足 IEC61000-4-IV 电磁兼容），强聚焦配网二次图纸、微机继保、试验检测中心与方案支持。"
    },
    {
      "day": 14,
      "date": "2026-12-21",
      "batchId": "day-14",
      "taskType": "mixed",
      "reportFile": "daily-2026-12-21-day-14.md",
      "addedCompanies": [
        "siert-xm"
      ],
      "updatedCompanies": [
        "kehua-data",
        "abb-xiamen",
        "hithium"
      ],
      "headline": "自主排班首战（拓展+巡检）：新入库「厦门航天思尔特（集美）」× 巡检 3 家 S 级龙头（科华 / ABB / 海辰）",
      "keyTakeaway": "雷达正式升级为「永不空转」自主拓展与 2027 招聘动态追踪模式，全库推进至 27 企并储备 3 家待研候选（明翰电气 / 麦克奥迪电气 / 火炬电子）：① 新增 #27 厦门航天思尔特（航天科工旗下集美灌口机器人系统集成小巨人，标 negotiable + campus-ref，往年高校简章载明本科实习补贴约 3500 元/月包餐，PLC/电气设计/售后调试高度契合）；② 首次动态巡检 3 家 S 级龙头：科华数据与海辰储能均处于 2027 届秋招尾声/补录期（已补齐双方 Moka 校招直达 HTTP 200 链接），ABB 厦门全年滚动日常 Intern；三家均未开启面向 2028 届的 2027 暑期专项，预计 2027 年 3–6 月放岗。"
    },
    {
      "day": 15,
      "date": "2026-12-22",
      "batchId": "day-15",
      "taskType": "mixed",
      "reportFile": "daily-2026-12-22-day-15.md",
      "addedCompanies": [
        "minghan-xm"
      ],
      "updatedCompanies": [
        "nflg",
        "hongfa",
        "schneider-xiamen"
      ],
      "headline": "候选转正「厦门明翰电气（#28）」× 清空 S 级巡检（南方路机 / 宏发股份 / 施耐德厦门）",
      "keyTakeaway": "全库推进至 28 企且 S 级 5 企（科华/南方路机/ABB/海辰/宏发）全部完成首轮动态核验，并顺手补强候选池至 5 家（新入爱维达电子/东亚机械/群峰机械）：① 候选转正 #28 厦门明翰电气（翔安火炬园国家级配电小巨人、ABB 中低压联合制造商且与厦门理工开展校企联培，官网电气设计与售前支持均明文欢迎“优秀应届生亦可”，标 negotiable + spring-main）；② 南方路机升级官网 2027 校招专题 HTTP 200 直链（研发 40 人 5-15K/月、售后 25 人 4-6K/月+出差补贴，配七险一金、免费宿舍与周末双休）；③ 宏发股份官方校招 2027 届持续在线，而官网实习生专区目前显示 0 个在招职位；施耐德 2027 秋招专题与 AI 星火实习在线，原暑期专页仍停留在往期 2026 版本，2027 暑期预计明年 3–5 月集中放岗。"
    },
    {
      "day": 16,
      "date": "2026-12-23",
      "batchId": "day-16",
      "taskType": "mixed",
      "reportFile": "daily-2026-12-23-day-16.md",
      "addedCompanies": [
        "evada-xm"
      ],
      "updatedCompanies": [
        "tianma-xiamen",
        "uscxm",
        "fara-electronics"
      ],
      "headline": "候选转正「厦门爱维达电子（#29）」× A 级首轮巡检启动（天马微电子 / 联芯 / 法拉电子）",
      "keyTakeaway": "全库推进至 29 企并补齐 5 家候选池（新入泉州国家级专精特新小巨人「金石能源」）：① 新增 #29 厦门爱维达电子（海沧国家级专精特新重点“小巨人”暨厦门理工储能变流重大横向合作企业，专注 UPS/储能 PCS/逆变器，官网明文实行五天八小时工作制且硬件校招含单板应力测试，标 negotiable + spring-main）；② 天马微电子实测官网已切入 Moka 2027 校招站点（campus-recruitment/tianma/170490，134 岗在招含厦门自动化/电路设计，暂未开 2028 届 T-MAN 暑期专项）；③ 联芯集成电路实测官网简历投递与薪酬福利页 HTTP 200，维持 Jobs@uscxm.com 2027 届设备/制造课长直投，4 周暑期项目待 2027 年 4–5 月开启；④ 法拉电子成功消除历史官网未核验线索，升级为 faratronic.com/jobs.html 与 contact.html HTTP 200 直链（海沧在招设备工程师 20 人明确要求 PLC 梯形图/ST + C#/LabVIEW 优先）。"
    },
    {
      "day": 17,
      "date": "2026-12-24",
      "batchId": "day-17",
      "taskType": "mixed",
      "reportFile": "daily-2026-12-24-day-17.md",
      "addedCompanies": [
        "motic-electric-xm"
      ],
      "updatedCompanies": [
        "xiamen-ampace",
        "quangong-qz",
        "haiwell-xm"
      ],
      "headline": "破 30 企里程碑：转正「麦克奥迪（厦门）电气（#30）」× 清巡未核查 A 级重点三企（新能安 / 泉工股份 / 海为科技）",
      "keyTakeaway": "全库迈入 30 家企业并扩充候选池至 6 家（新入翔安「唯恩电气」与集美「厦门四信」）：① 新增 #30 麦克奥迪（厦门）电气（翔安火炬园国资控股上市电气龙头 300341，与厦门理工学院共建联合培养基地暨 2026-06 牵头成立厦门市固态变压器 SST 创新联合体，重点覆盖高压绝缘件研发仿真、耐压/局放 DQE 测试与技术支持，标 negotiable + spring-main）；② 巡检厦门新能安 Dayee 官方接口（ampace.hotjob.cn）实测 27 届校招 41 岗在招（含本科厂房电气/运维/制程质量/储能交付/AIDC 售前），而实习专区 interns.html 当前 0 岗、2028 届 2027 暑期专项未启动；③ 实测福建泉工股份官网人才中心 15 岗仍为 2023-03 常年展位、厦门海为科技官网 19 岗仍为 2020–2022 静态展位，两家均暂未开独立 2027 暑期批，须 2027 年 3–5 月带图档/仿真作品主动直联协商。"
    },
    {
      "day": 18,
      "date": "2026-12-25",
      "batchId": "day-18-muse-complement",
      "taskType": "mixed",
      "reportFile": "daily-2026-12-25-day-18.md",
      "addedCompanies": [
        "eastasia-mach-xm",
        "fourfaith-xm",
        "wain-xm",
        "qunfeng-qz"
      ],
      "updatedCompanies": [
        "runner-xiamen",
        "tpv-xiamen",
        "sinochem-quanzhou",
        "xiamen-tungsten",
        "hprt-xm",
        "dejishen-xm"
      ],
      "headline": "互补巡检与候选深挖集中落地：转正 4 企（鼎熔岩/四信/唯恩/群峰）× 巡检 6 企（建霖/冠捷/中化/厦钨/汉印/德基申）",
      "keyTakeaway": "全库推进至 34 企、动态巡检覆盖 31/34 企（避开原排独立巡检的恒安/华电/金龙 3 企）：① 6 家存量巡检均未见 2028 届暑期专项，完成 41 条报告 URL 逐条实测纠偏（排除 jinlin.zhiye.com 404，核实 xtc-xny.com 证书过期、job.sinochem.com 自签/403、qpcc.com.cn 缺证书链、dgsl-e.com 仅 HTTP 可达，新增 cxtc2027 官方 HTTP 200 直链）；② 6 家候选深挖按建议转正 4 企（#31 鼎熔岩科技/原东亚机械 P1、#32 厦门四信 P1、#33 厦门唯恩电气 P2、#34 福建群峰机械 P2），2 家有条件观察标的（火炬电子 P3、金石能源 P2-/P3）保留候选池并更新实测备注。"
    },
    {
      "day": 19,
      "date": "2026-12-25",
      "batchId": "day-19",
      "taskType": "mixed",
      "reportFile": "daily-2026-12-25-day-19.md",
      "addedCompanies": [
        "xuji-xiamen"
      ],
      "updatedCompanies": [
        "huadian-xm",
        "hengan-qz",
        "kinglong"
      ],
      "headline": "首轮巡检 100% 清零（华电开关 / 恒安集团 / 金龙客车）× 自主拓展央企「许继（厦门）智能电力设备（#35）」",
      "keyTakeaway": "全库推进至 35 企且全部 35/35 企均完成动态巡检（100% 覆盖），并新充实 3 家高匹配厦门候选（华联电子 / 中创新航厦门 / 赛尔特电子）：① 补齐最后 3 家未巡检存量企业——厦门华电开关官网 12-01 批次 27 届 9 类校招（含技术储备 20 人）持续在招；恒安集团北森门户接口当前返回 0 岗、仍靠高校「千帆计划」推进；金龙客车大易门户与嘉庚学院 27 届简章在线；三家均未见 2028 届暑期专项；② 新增 #35 许继（厦门）智能电力设备（翔安火炬园央企中高压 GIS/开关设备基地，标 negotiable + spring-main），完善厦门配电“外企+民企小巨人+央企”完整对比图谱。"
    }
  ],
  "companies": [
    {
      "id": "kehua-data",
      "name": "科华数据",
      "fullName": "科华数据股份有限公司",
      "city": "厦门",
      "districts": [
        "湖里区火炬高新区（马垄路总部/研发）",
        "翔安区（智造产业园）"
      ],
      "track": "电力电子/储能与配电",
      "companyType": "A股上市民企（SZ 002335）",
      "coreProducts": [
        "高端电源（UPS）",
        "数据中心（IDC）",
        "光伏逆变器（PV）",
        "储能变流器（PCS）",
        "充电桩"
      ],
      "researchedAt": "2026-11-22",
      "lastTrackedAt": "2026-12-21",
      "recruitStatus2027": "open-campus",
      "trackingNote": "2026-12-21 巡检：2027 届校招秋招进入尾声/补录期，Moka 官方校招门户可达；面向 2028 届的 2027 暑期实习尚未启动（预计 2027 年 3–5 月开放）。",
      "trackingLogs": [
        {
          "date": "2026-12-21",
          "status": "open-campus",
          "summary": "核验官方 Moka 校招入口（app.mokahr.com/campus_apply/kehua/92510）HTTP 200 正常。当前主招 2027 届校招（电气/硬件/测试/技术支持/供应链补录与科班计划），未见 2028 届 2027 暑期实习专项放岗；建议 2027 年 3 月起每周复查。"
        }
      ],
      "internshipProfile": {
        "internType": "专项暑期实习 + 日常实习",
        "summer2MonthOk": "支持暑假 2～3 个月",
        "durationReq": "通常要求连续实习 2～3 个月以上（时间越长转正越有优势）",
        "weeklyDays": "每周至少到岗 4–5 天（暑期建议全职）",
        "openWindowRef": "参考 2025/2026：春季（3–5 月）启动暑期实习及“科班计划”前置选拔，全年滚动日常实习",
        "conversionPolicy": "配备导师一对一带教，实习表现优秀者在秋招拥有直通 Offer 或优先转正机会",
        "stipendNote": "未查到官方公开统一定额实习日薪（随学历与岗位动态核定，待 2027 春季实测/面试核实）",
        "summerFit": "fit-8w",
        "windowGroup": "spring-main",
        "evidenceStatus": "historical-verified"
      },
      "fitForXmut": {
        "level": "高匹配（厦门本地最贴合电力电子的实习首选之一）",
        "reason": "本科在校生（大三暑期/大四）可投硬件测试、电气研发辅助与技术支持实习；总部就在湖里火炬园，且硬件测试实习高度契合已学的《电力电子》《电路》《电机学》。"
      },
      "internshipAndRecruit": {
        "channels": [
          "科华数据官方招聘网 / Moka 校招实习平台",
          "“科华招聘”微信公众号",
          "福建高校春季宣讲与实习内推"
        ],
        "program": "“科班计划”导师带教 + 实验室/基地实践 + 实习答辩优先转正",
        "timelineNote": "2027 暑期实习（面向 2028 届）预计 2027 年 3–5 月开放，当前档案基于 2025/2026 实习生公开要求整理。",
        "benefits": [
          "导师一对一带教",
          "园区食堂/免费班车（实习生享园区基础配套，住宿补贴细则以当期 Offer 为准，待核实）",
          "实习转正可衔接六险一金与厦门人才公寓/宿舍"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "实习生无产线倒班（实验室与研发坐班为主）",
        "travelLevel": "测试与电气研发实习基本不出差；技术支持实习以总部辅助方案/文档为主，少量跟师父出差",
        "certNote": "本科实习生无需提前考取电工证，但面试强调实验室强弱电安全意识。"
      },
      "matchedRoles": [
        {
          "roleId": "ee-test",
          "jdSourceType": "real-intern-jd",
          "jdSourceLabel": "参考 2025/2026 实习生公开 JD（硬件测试/自动化测试实习生）",
          "officialTitles": [
            "硬件测试实习生（电力电子/电源方向）",
            "测试工程师实习生"
          ],
          "internTasks": "协助搭建 UPS/储能 PCS/充电桩测试环境；在导师指导下操作示波器、万用表、功率分析仪执行样机功能与可靠性测试；记录实测数据、编写测试报告并跟进缺陷复现。",
          "responsibilities": [
            "配合拟定并执行 UPS、储能变流器（PCS）、光伏逆变器等样机的基础测试用例",
            "操作示波器、万用表、电子负载与功率分析仪采集电压/电流/纹波/效率等数据",
            "整理实验记录、输出规范测试报告，并将异常波形和缺陷反馈给研发闭环"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【实习底线】扎实掌握电路分析、二极管/MOS 管开关特性与基本运放电路"
            },
            {
              "name": "电力电子拓扑（整流/斩波/逆变）",
              "category": "基础理论",
              "level": "must",
              "detail": "【实习底线】懂 Buck/Boost/单相三相整流与逆变基本工作模态及 PWM 原理"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "must",
              "detail": "【实习底线】会用示波器测电源纹波/触发抓波形、用万用表测通断压降"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】能看懂基本控制板/功率板原理图，定位测试点"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】能用 Excel/Word 清晰整理测试数据曲线与异常现象记录"
            },
            {
              "name": "功率分析仪与电子负载",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【实习加分】了解可编程交直流电源、电子负载与功率分析仪原理（入职可带教）"
            },
            {
              "name": "安规与 EMC 测试基础",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【实习加分】了解安规爬电距离、浪涌/传导辐射 EMC 基本概念更受青睐"
            },
            {
              "name": "C 语言与自动化脚本基础",
              "category": "软件与脚本",
              "level": "plus",
              "detail": "【实习加分】会用 Python/C 处理测试数据或辅助自动化测试脚本"
            },
            {
              "name": "竞赛或电源实测项目经历",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【实习加分】有电赛、Multisim 仿真复现或实验室电源调试闭环经历极加分"
            }
          ],
          "interviewFocus": [
            "实习笔/面试重点问基础：Buck/Boost 拓扑原理、MOS 管导通条件、二极管续流作用",
            "实操必问：怎么用示波器准确测量开关电源的输出纹波？（接地弹簧、带宽限制、交流耦合）",
            "项目复盘：挑一个你做过的课程实验/仿真/项目，讲清楚遇到什么波形异常、怎么查出来的"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "极少出差"
        },
        {
          "roleId": "equip-elec",
          "jdSourceType": "real-intern-jd",
          "jdSourceLabel": "参考 2025/2026 实习生公开 JD（电气/硬件研发实习生）",
          "officialTitles": [
            "电气工程师实习生",
            "硬件研发实习生（数字能源/UPS）"
          ],
          "internTasks": "协助研发团队参与 UPS、储能 PCS、数据中心微模块等电气原理图绘制、元器件选型核对、样机焊接装配与基础电气性能试验。",
          "responsibilities": [
            "协助开展电源、储能或数据中心配电系统的局部电气原理图绘制与器件参数核对",
            "配合工程师完成样机制作、初步调试与性能摸底试验",
            "跟进试验中发现的基础电气或器件异常并整理记录"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【实习底线】具备扎实电路与模数电理论基础"
            },
            {
              "name": "电力电子拓扑（整流/斩波/逆变）",
              "category": "基础理论",
              "level": "must",
              "detail": "【实习底线】理解 AC/DC、DC/DC、DC/AC 基本变换电路"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】能读懂中低压控制与电源原理图"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】了解常见开关、电容、电感、接触器基本参数含义"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【实习加分】熟悉 AutoCAD 或 EPLAN 基础绘图的本科生更容易脱颖而出"
            },
            {
              "name": "Altium Designer 硬件/PCB 基础",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【实习加分】若偏功率/控制单板方向，会 Altium Designer 或 Multisim/PSIM 仿真大加分"
            }
          ],
          "interviewFocus": [
            "问电源/电路基础、常见器件（电容/电感/MOS 管）选型考量",
            "核实每周可实习天数与连续实习时长（能否至少坚持 2～3 个月）"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "极少出差"
        },
        {
          "roleId": "tech-support",
          "jdSourceType": "real-intern-jd",
          "jdSourceLabel": "参考 2025/2026 实习生公开 JD（售前/售后技术支持实习生）",
          "officialTitles": [
            "技术支持实习生（售前/售后方向）",
            "数字能源技术服务实习生"
          ],
          "internTasks": "协助资深技术支持工程师编写项目技术方案、核对技术协议、整理客户常见问答与故障案例，并在指导下辅助线上技术咨询或跟做现场调试。",
          "responsibilities": [
            "协助开展高端电源、数据中心或光储充产品的售前方案整理与技术资料编制",
            "协助响应客户常规技术咨询，配合整理现场故障记录并向内部研发反馈",
            "在导师带领下熟悉设备开机调试流程与客户技术培训材料准备"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】能看懂整机强弱电基本接线与配电图"
            },
            {
              "name": "电力电子拓扑（整流/斩波/逆变）",
              "category": "基础理论",
              "level": "must",
              "detail": "【实习底线】能用通俗语言讲清 UPS、逆变器、储能变流器是怎么工作的"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】具备分步骤排查思维（电源输入→保护报警→负载侧隔离）"
            },
            {
              "name": "客户沟通与现场抗压",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】表达清晰、有服务意识、跨部门协作积极"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【实习加分】懂 RS485/Modbus/CAN 基本概念，上手后台监控调试更快"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【实习加分】海外技术支持实习方向看重英语读写与口语"
            }
          ],
          "interviewFocus": [
            "情景题：如果一台 UPS 开机报错跳闸，你的分步排查思路是什么？",
            "沟通面：考察逻辑表达清晰度、团队配合意愿及实习稳定性"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "实习期以总部辅助为主，转正后高频出差"
        }
      ],
      "prosAndCons": {
        "pros": [
          "明确接受 2～3 个月暑期实习（每周 4–5 天），且有导师带教和秋招直通/优先转正通道",
          "硬件测试实习岗是本科生切入电力电子/储能大厂的黄金入口，对你现在大三已学课程 100% 对口",
          "地点就在厦门湖里火炬高新区，寒暑假通勤/住宿成本可控"
        ],
        "watchouts": [
          "核心电力电子单板研发实习竞争激烈且多偏硕士，大三本科优先冲「硬件测试实习生」和「技术支持/电气实习生」命中率最高",
          "面试必考示波器实操细节与电力电子基础概念，哪怕没个人板卡，也要用学校实验/Multisim 提前把纹波与拓扑讲透"
        ]
      },
      "sources": [
        {
          "label": "科华数据官方招聘与校招页面（kehua.com.cn/join）",
          "date": "2026-11-22",
          "sourceKind": "official-portal",
          "url": "https://www.kehua.com.cn/join",
          "lead": null
        },
        {
          "label": "科华数据官方 Moka 校招网申门户（2026-12-21 实测 HTTP 200）",
          "date": "2026-12-21",
          "sourceKind": "official-portal",
          "url": "https://app.mokahr.com/campus_apply/kehua/92510",
          "lead": null
        },
        {
          "label": "高校就业网科华数据 2025/2026 暑期与日常实习生简章线索（lzu.edu.cn / wondercv）",
          "date": "2026-11-22",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "lzu.edu.cn / wondercv 历史简章线索（待补具体岗位直达链接与本科硬件测试条款）"
        },
        {
          "label": "公开招聘平台科华厦门硬件测试与技术支持实习/初级岗线索（liepin / nowcoder）",
          "date": "2026-11-22",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "liepin / nowcoder 厦门硬件测试与技术支持汇总线索（待核实 2027 当期原文）"
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "nflg",
      "name": "南方路机",
      "fullName": "福建南方路面机械股份有限公司",
      "city": "泉州",
      "districts": [
        "泉州市洛江区/丰泽区高新产业园（总部及智控研发制造基地）"
      ],
      "track": "高端装备与智能制造",
      "companyType": "A股上市民企（SH 603280）",
      "coreProducts": [
        "沥青/混凝土搅拌站",
        "机制砂成套设备",
        "固废资源化处理生产线",
        "装备智控自动化系统"
      ],
      "researchedAt": "2026-11-22",
      "lastTrackedAt": "2026-12-22",
      "recruitStatus2027": "open-campus",
      "trackingNote": "2026-12-22 巡检：官网 2027 校招专题页（xiaoyuanzhaopin2027.htm）在线在招（研发 40 人 5-15K/月、售后 25 人 4-6K/月含电气自动化），附七险一金/免费宿舍/双休；未设 2028 届独立暑期批次，2027 年 3–4 月直联 hr@nflg.com 协商。",
      "trackingLogs": [
        {
          "date": "2026-12-22",
          "status": "open-campus",
          "summary": "核验官网 2027 届校园招聘专题页（www.nflg.com/hr/xiaoyuanzhaopin2027.htm）HTTP 200 正常，并将历史官网未核验线索升级为官方直链。当前主招 2027 届应届生（研发类 40 人 5-15K、售后服务类 25 人 4-6K+出差补贴，明文含电气工程及其自动化与看懂电路图要求），配七险一金、免费宿舍、福利食堂与周末双休；未单设面向 2028 届的 8 周暑期夏令营。"
        }
      ],
      "internshipProfile": {
        "internType": "日常/暑期直招实习（较少大规模独立网申，需主动直联 HR 或走省内高校宣讲）",
        "summer2MonthOk": "支持 2～3 个月以上（具体按部门排期协商）",
        "durationReq": "一般要求至少持续 2～3 个月以上，时间充裕更易安排进智控/调试实操项目",
        "weeklyDays": "每周保证出勤 4–5 天（可结合课表与部门协商）",
        "openWindowRef": "参考 2025/2026：无固定大规模暑期网申批，春季高校宣讲会及 Boss 直聘/官网社招实习通道可提前直联 HR",
        "conversionPolicy": "导师一对一带教 + 车间/智控中心轮岗，实习表现优秀者校招可直接发正式 Offer 转正",
        "stipendNote": "提供基础实习补贴、厂区福利食堂与住宿协助/集体宿舍（具体日薪/月薪面议，待核实）",
        "summerFit": "negotiable",
        "windowGroup": "rolling",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "高匹配（福建省内工科院校友好，适合练扎实工控/PLC 基本功）",
        "reason": "泉州本土上市装备龙头，对厦门理工学院等省内工科生非常友好；虽较少单独办大型暑期网申，但接受大三/研二日常或暑期实习，且实习能接触完整成套设备电控与西门子 PLC。"
      },
      "internshipAndRecruit": {
        "channels": [
          "南方路机官网招聘板块（nflg.com）",
          "官方招聘公众号 / Boss 直聘直联泉州 HR",
          "厦门理工等福建高校春季宣讲会现场投递"
        ],
        "program": "“导师制”一对一带教 + 车间电控装配见习 + 智控研发/调试实操轮岗",
        "timelineNote": "建议 2027 年 3–4 月主动通过官网或 Boss 联系泉州 HR 询问智控/电气暑期实习坑位（避免傻等独立网申公告）。",
        "benefits": [
          "基础实习补贴（面议）",
          "厂区福利食堂",
          "集体宿舍/住宿协助",
          "转正留泉州可叠加泉州工科生安居、社保及落户补贴"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "实习生无流水线倒班（泉州总部研发/厂内车间正常作息）",
        "travelLevel": "实习期以泉州厂内装配/智控联调为主；转正后若选售后/现场调试则出差频率很高",
        "certNote": "实习生无需提前持电工证，但车间实操强调低压配电安全规范。"
      },
      "matchedRoles": [
        {
          "roleId": "equip-elec",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见大规模独立暑期实习网申 · 参照 2025/2026 智控电气实习/初级岗",
          "officialTitles": [
            "电气工程师实习生（智控事业部）",
            "成套装备电气设计实习生"
          ],
          "internTasks": "在导师指导下读懂搅拌站/固废产线成套电气原理图；协助用 AutoCAD/EPLAN 修改局部接线图、核对电柜元器件 BOM 清单，并下车间对照实物电柜核线。",
          "responsibilities": [
            "协助绘制与整理成套工程装备控制柜的局部电气原理图和接线图",
            "协助核对 PLC、变频器、断路器、传感器等低压元器件清单（BOM）与出厂技术文档",
            "配合工程师在泉州厂内车间进行电柜核线、上电前检查与基础记录"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】面试高频必查：能读懂常见电机启停、自锁互锁与控制柜原理图"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】至少会用 AutoCAD 画标准电气原理图，懂 EPLAN 极加分"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】认识断路器、接触器、热继电器、中间继电器、开关电源等基础件"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【实习加分】了解西门子 S7-1200/1500 或三菱基本梯形图逻辑即可明显加分"
            },
            {
              "name": "变频器与电机调试",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【实习加分】懂三相异步电机启停与变频调速基本原理（与电机学衔接）"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【实习加分】协助整理操作规程与出厂电气说明书"
            },
            {
              "name": "SolidWorks 机械识图基础",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【实习加分】了解基础机械图纸便于配合电柜安装定位"
            }
          ],
          "interviewFocus": [
            "直接拿基础电路/电气原理图问能不能看懂，以及接触过哪些制图或 PLC 软件",
            "问在校做过的电赛/课程设计/单片机实操经历，看重踏实动手能力",
            "确认暑期到岗时间、是否愿意在泉州发展"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "实习期厂内为主（转正偶尔出差）"
        },
        {
          "roleId": "plc-debug",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见大规模独立暑期实习网申 · 参照 2025/2026 智控 PLC 调试实习/初级岗",
          "officialTitles": [
            "PLC 调试实习生",
            "自动化控制实习生（智控方向）"
          ],
          "internTasks": "协助工程师核对成套设备 I/O 点表、在厂内试车台调试传感器信号与基础 PLC 逻辑，协助制作或测试简单的 HMI 触摸屏画面。",
          "responsibilities": [
            "协助编写与测试局部 PLC 控制逻辑（如皮带机顺序启停、电机互锁）",
            "配合工程师在泉州厂内完成电气联调、传感器/限位开关信号点检",
            "协助完善 HMI 触摸屏或上位机组态界面与厂内调试问题记录"
          ],
          "skills": [
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【实习底线】掌握至少一种主流 PLC（西门子/三菱）基础编程思维与 I/O 概念"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】能按原理图对照查控制柜端子和 I/O 信号"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】具备按信号链排查传感器/继电器/输出异常的逻辑思维"
            },
            {
              "name": "HMI 触摸屏与组态软件",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【实习加分】了解触摸屏或组态画面与 PLC 变量绑定的基本方式"
            },
            {
              "name": "变频器与电机调试",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【实习加分】了解变频器启停控制与模拟量/通信调速基础"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【实习加分】认识现场常见光电开关、接近开关与电磁阀接线"
            }
          ],
          "interviewFocus": [
            "考察基本 PLC 控制逻辑思维（比如电机正反转互锁、定时启停思路）",
            "考察对工程机械车间/调试环境的适应度与动手意愿"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "实习期厂内联调为主，转正后中～高频出差"
        },
        {
          "roleId": "tech-support",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见大规模独立暑期实习网申 · 参照 2025/2026 售后技术支持通道",
          "officialTitles": [
            "售后服务实习生（电气方向）",
            "工程技术支持实习生"
          ],
          "internTasks": "在泉州基地跟学搅拌站整机电气装配与出厂调试，协助整理售后常见电气故障案例与客户培训文档，视项目安排跟师父赴现场见习。",
          "responsibilities": [
            "在基地学习大型工程机械电气安装调试规范与常见报警排查流程",
            "协助售后团队整理远程故障咨询记录与设备操作维护手册",
            "协助开展厂内客户培训准备或跟岗见习现场调试"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】能看懂基本强弱电控制图纸"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】动手能力强，敢查线、会用万用表测通断电压"
            },
            {
              "name": "客户沟通与现场抗压",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】沟通踏实、抗压、能接受未来转正后高频全国/海外出差"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【实习加分】会看 PLC 在线状态监控排查信号断点"
            },
            {
              "name": "变频器与电机调试",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【实习加分】了解电机过载与变频器常见故障码含义"
            }
          ],
          "interviewFocus": [
            "几乎必问：如果转正走售后/调试方向，能不能接受长期去工地/项目现场出差？",
            "看重吃苦耐劳、踏实靠谱与扎根泉州的稳定性"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "实习期基地学习为主，转正后高频全国/海外出差"
        }
      ],
      "prosAndCons": {
        "pros": [
          "泉州本地上市高端装备龙头，对厦门理工等省内工科生非常务实友好，实习竞争压力远小于一线大厂",
          "实习生能接触到真实的工业成套控制柜、西门子 PLC、HMI 与变频器全流程，工控入门含金量极高",
          "提供厂区食堂与住宿协助，泉州实习生活成本低"
        ],
        "watchouts": [
          "较少发布大规模统一“暑期实习网申”，需要 2027 年 3–4 月主动找 HR 直联或盯紧学校春季宣讲会",
          "需要寒假/大三下提前补一点 AutoCAD 制图和西门子 PLC 入门，否则面试容易答不上工控实操问题"
        ]
      },
      "sources": [
        {
          "label": "南方路机官网 2027 年校园招聘专题页（2026-12-22 实测 HTTP 200）",
          "date": "2026-12-22",
          "sourceKind": "official-portal",
          "url": "https://www.nflg.com/hr/xiaoyuanzhaopin2027.htm",
          "lead": null
        },
        {
          "label": "高校就业网南方路机宣讲与培养简章线索（jlu.edu.cn / nankai.edu.cn / sdu.edu.cn）",
          "date": "2026-11-22",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "jlu.edu.cn / nankai.edu.cn / sdu.edu.cn 校招宣讲简章线索（待补直链）"
        },
        {
          "label": "公开招聘平台南方路机泉州设备电气/PLC 调试初级岗线索（liepin / zhipin / nowcoder）",
          "date": "2026-11-22",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "liepin / zhipin / nowcoder 泉州电控/PLC 校招参考线索（待补直链）"
        }
      ],
      "cities": [
        "泉州"
      ]
    },
    {
      "id": "abb-xiamen",
      "name": "ABB（厦门工业中心）",
      "fullName": "ABB 厦门工业中心（含厦门ABB开关/低压电器/电力设备等）",
      "city": "厦门",
      "districts": [
        "厦门火炬高新区（翔安）产业区 ABB 工业园"
      ],
      "track": "电力电子/储能与配电",
      "companyType": "跨国电气巨头（外企）",
      "coreProducts": [
        "中压/低压成套开关柜（如 MNS / UniGear）",
        "断路器与低压元器件",
        "互感器与绝缘件",
        "数字化智慧配电解决方案"
      ],
      "researchedAt": "2026-11-22",
      "lastTrackedAt": "2026-12-21",
      "recruitStatus2027": "open-daily",
      "trackingNote": "2026-12-21 巡检：官方申请指南可达；厦门基地全年滚动招日常 Intern（多要求 3 月+/每周 3–4 天），2027 暑期专项尚未启动（往年 4–6 月集中开放）。",
      "trackingLogs": [
        {
          "date": "2026-12-21",
          "status": "open-daily",
          "summary": "核验 ABB 中国官方申请入口（careers.abb/china/zh/how-to-apply）HTTP 200 正常。2027 届秋招主窗口已收尾，春招通常 2–4 月补录；未见 2027 暑期实习专项简章上线，日常 Intern 维持按业务单元滚动释放，建议重点盯防“ABB中国招聘”与 51job/猎聘厦门列表。"
        }
      ],
      "internshipProfile": {
        "internType": "专项暑期实习 + 常年滚动日常 Intern（外企成熟实习通道）",
        "summer2MonthOk": "支持暑期 2 个月（7–8 月）；日常实习通常要求 3～6 个月",
        "durationReq": "暑期项目约 2 个月（7–8 月）；日常 Intern 常规要求 3 个月以上（部分偏好 6 个月）",
        "weeklyDays": "每周至少出勤 3–4 天（研发/测试岗偏向 4–5 天或全职）",
        "openWindowRef": "参考 2025/2026：全年在官网/51job/猎聘滚动招日常 Intern，3–5 月集中放暑期实习名额",
        "conversionPolicy": "实习表现优异者在秋招 Power U / E Next / 正式岗享有转正绿色通道或直通面试机会",
        "stipendNote": "按外企标准发放实习津贴（具体日薪依厦门对应实体与本科/硕士层级而定，未查到统一公开数额，待核实）",
        "summerFit": "fit-8w",
        "windowGroup": "spring-main",
        "evidenceStatus": "historical-verified"
      },
      "fitForXmut": {
        "level": "中高匹配（简历含金量天花板级，但英语与制图软件是硬分水岭）",
        "reason": "面向全日制统招本科及以上在校生（大三/大四）常年招收电气设计、测试质量、设备维护与数字化/技术支持 Intern；园区就在厦门翔安，极看重英语读写、EPLAN/AutoCAD 基础和规范意识。"
      },
      "internshipAndRecruit": {
        "channels": [
          "ABB 中国官网 Career 实习生专区（careers.abb）",
          "“ABB中国招聘”微信公众号",
          "前程无忧（51job）/ 猎聘搜索“ABB 厦门 实习生”"
        ],
        "program": "日常 Intern / 暑期实习生项目，优秀者可衔接 Power U / E Next 培训生或直接转正",
        "timelineNote": "建议大三下（2027 年 3–4 月）起每周刷一次“ABB中国招聘”与 51job 厦门实习生列表，外企日常实习滚招快、先到先面。",
        "benefits": [
          "规范外企工作环境与 EHS 安全体系",
          "国际标准电气规范（IEC/EPLAN）实战熏陶",
          "具体实习日薪、班车与餐补标准以当期厦门实体 Offer 为准（待核实）"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "研发/工程/测试/技术支持实习生均无倒班（标准外企作息）",
        "travelLevel": "实习生基本在翔安工业园内办公，极少出差",
        "certNote": "实习生不要求提前持电工证，但外企极度看重 EHS 安全合规意识。"
      },
      "matchedRoles": [
        {
          "roleId": "equip-elec",
          "jdSourceType": "real-intern-jd",
          "jdSourceLabel": "参考 2025/2026 真实实习生 JD（ABB 厦门电气设计/助理工程实习生）",
          "officialTitles": [
            "电气设计实习生",
            "助理研发工程师实习生（中低压开关柜方向）"
          ],
          "internTasks": "协助工程部/研发中心绘制或修改开关柜局部电气原理图（AutoCAD/EPLAN）、整理元器件技术资料与 BOM 清单、协助跟进样品试制与文档归档。",
          "responsibilities": [
            "协助开展中低压开关柜或低压电器产品的局部电气原理图绘制与图纸核对",
            "协助整理产品技术文档、部件库信息及 BOM 清单，参与样品装配与测试跟进",
            "协助工程师处理部分英文技术手册查阅与跨部门数据整理"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【实习底线】扎实的电路与模数电理论基础"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】能看懂基本强弱电控制与配电原理图"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】能用 AutoCAD 进行基础电气制图与图纸修改（规范图层、线号与元器件符号）"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】具备良好英语读写能力，能看懂英文产品手册与处理英文邮件"
            },
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "plus",
              "detail": "【实习加分】了解一次/二次回路、断路器、互感器与 IEC/GB 基础概念"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【实习加分】了解常见低压断路器/继电器选型规范"
            },
            {
              "name": "SolidWorks 机械识图基础",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【实习加分】了解 Creo / SolidWorks 三维看图方便与结构配合"
            },
            {
              "name": "EPLAN 电气设计软件",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【实习加分】会使用 EPLAN Electric P8 绘制二次原理图、导出端子表与物料 BOM 清单更有竞争优势"
            }
          ],
          "interviewFocus": [
            "外企常见 2 分钟英文自我介绍 + 英文技术阅读/简单项目问答",
            "会问用 AutoCAD/EPLAN 画过什么图，以及对 EPLAN 相比 AutoCAD 优势的理解",
            "看重 STAR 法则结构化讲述项目经历，以及能否保证每周 3–5 天稳定到岗"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "极少出差"
        },
        {
          "roleId": "ee-test",
          "jdSourceType": "real-intern-jd",
          "jdSourceLabel": "参考 2025/2026 真实实习生 JD（ABB 厦门测试开发/过程质量实习生）",
          "officialTitles": [
            "测试开发实习生",
            "过程质量实习生（电气/开关设备方向）"
          ],
          "internTasks": "协助实验室/质量部执行低压电器或开关柜零部件的基础性能测试、整理质量检验数据、协助维护简单测试工装或自动化测试脚本。",
          "responsibilities": [
            "协助开展产品过程质量检验、电气测试数据记录与异常统计分析",
            "在工程师指导下操作基础测试仪表，协助测试台架点检与报告归档",
            "参与简单测试脚本或数据表格自动化整理，提升测试记录效率"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【实习底线】具备扎实电路与测控基础"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "must",
              "detail": "【实习底线】熟悉万用表、示波器等实验室常规仪器基本操作"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】数据严谨、能规范整理测试报告与质量统计表"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】能读懂英文测试规范与系统界面"
            },
            {
              "name": "C 语言与自动化脚本基础",
              "category": "软件与脚本",
              "level": "plus",
              "detail": "【实习加分】测试开发实习生会 Python/C/VBA 做测试数据处理极加分"
            },
            {
              "name": "安规与 EMC 测试基础",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【实习加分】了解电气绝缘、耐压等基本安规测试概念"
            }
          ],
          "interviewFocus": [
            "考察实验数据严谨度、基础仪表使用常识以及英文读写能力",
            "问做过的课程实验/测试里怎么定位异常原因"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "极少出差"
        },
        {
          "roleId": "fab-equip",
          "jdSourceType": "real-intern-jd",
          "jdSourceLabel": "参考 2025/2026 实习生/培训生 JD（设备维护与生产工程实习生）",
          "officialTitles": [
            "设备维护实习生",
            "生产工程 / 精益改善实习生"
          ],
          "internTasks": "在翔安工厂协助工程师执行自动化产线与测试设备的日常点检、更新设备作业指导书（SOP）、整理停机故障与 OEE 统计看板。",
          "responsibilities": [
            "协助落实工厂生产设备与测试设备的日常点检保养（PM）记录",
            "协助编写、更新设备 SOP 与安全操作规程，跟进简单故障排查记录",
            "配合生产工程团队整理产线效率（OEE）与精益改善数据"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】能看懂基础产线电气原理图"
            },
            {
              "name": "设备点检保养（PM）与 OEE 改善",
              "category": "产线设备运维",
              "level": "must",
              "detail": "【实习底线】理解设备点检、预防性保养与精益效率改善基本概念"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】动手能力强，有条理排查产线设备小故障的潜质"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】协助更新标准作业指导书（SOP）"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【实习加分】懂西门子/ABB AC500 等 PLC 基础逻辑大加分"
            },
            {
              "name": "机械识图与气动液压基础",
              "category": "产线设备运维",
              "level": "plus",
              "detail": "【实习加分】能看懂基础机械图或了解气动元件更优"
            }
          ],
          "interviewFocus": [
            "考察工厂环境适应度、动手能力与 EHS 安全意识",
            "问过往项目中排查电路/控制 Bug 的真实案例"
          ],
          "shiftWork": "实习生一般跟随白班导师（具体排班以部门为准，待核实）",
          "travelLevel": "极少出差"
        },
        {
          "roleId": "tech-support",
          "jdSourceType": "real-intern-jd",
          "jdSourceLabel": "参考 2025/2026 真实实习生 JD（ABB 厦门数字化运营/技术支持配置报价实习生）",
          "officialTitles": [
            "技术支持 / 配置报价实习生",
            "数字化运营实习生（电气方向）"
          ],
          "internTasks": "协助销售支持/工程团队整理客户配电需求、在内部系统做开关柜基础配置报价辅助、整理英文技术邮件与订单交付跟踪表格。",
          "responsibilities": [
            "协助为海内外客户及内部团队整理配电产品选型资料与基础配置报价表",
            "协助处理英文技术文档、订单进度跟踪与跨部门沟通纪要",
            "支持数字化配电运营数据的整理与简单可视化汇报"
          ],
          "skills": [
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】外企核心门槛：能顺畅阅读英文技术文档并撰写英文邮件"
            },
            {
              "name": "客户沟通与现场抗压",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】逻辑清晰、细心、具备良好跨部门协作与服务意识"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】具备基础电气配电与开关元件认知"
            },
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "plus",
              "detail": "【实习加分】理解开关柜一次/二次方案概念上手报价更快"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【实习加分】数字化运营方向了解 Modbus/Profinet/IEC 61850 概念大加分"
            }
          ],
          "interviewFocus": [
            "重点考察英文口语与书面表达、细致程度与多任务条理性",
            "问对 ABB 数字化配电或开关柜产品的基本了解"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "实习期园区坐班为主"
        }
      ],
      "prosAndCons": {
        "pros": [
          "有非常成熟、透明的暑期（7–8 月 2 个月）与日常（3–6 个月）外企 Intern 通道，且岗位横跨设计、测试、设备与技术支持",
          "ABB 厦门翔安工业中心履历对秋招求职（无论留外企还是去国内储能/电气大厂）都是超强背书",
          "实习生作息规范，不靠无意义加班消耗体力，能学到正统国际电气标准"
        ],
        "watchouts": [
          "英语是明确硬门槛，如果四六级/英文自我介绍/技术英语阅读不过关很容易在初面被刷",
          "日常实习很多偏好 3～6 个月，纯暑期 2 个月名额竞争较激烈，需明年 3 月就紧盯放岗"
        ]
      },
      "sources": [
        {
          "label": "ABB 中国官方招聘申请指南（careers.abb/china/zh/how-to-apply）",
          "date": "2026-12-21",
          "sourceKind": "official-portal",
          "url": "https://careers.abb/china/zh/how-to-apply",
          "lead": null
        },
        {
          "label": "高校就业网与招聘平台 ABB 厦门 2025/2026 Intern 岗位线索（gdut.edu.cn / sjtu.edu.cn / yingjiesheng / liepin）",
          "date": "2026-11-22",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "gdut.edu.cn / sjtu.edu.cn / yingjiesheng / liepin 厦门 Intern 线索（待按实体与岗别补直链）"
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "hithium",
      "name": "海辰储能",
      "fullName": "厦门海辰储能科技股份有限公司",
      "city": "厦门",
      "districts": [
        "厦门市同安区（全球总部、CNAS/TUV 测试中心及智能制造灯塔基地）"
      ],
      "track": "电力电子/储能与配电",
      "companyType": "新能源储能头部独角兽（民企）",
      "coreProducts": [
        "储能专用锂离子电芯",
        "储能模组与电池簇",
        "液冷储能集装箱系统（BMS/PCS/EMS）"
      ],
      "researchedAt": "2026-11-22",
      "lastTrackedAt": "2026-12-21",
      "recruitStatus2027": "open-campus",
      "trackingNote": "2026-12-21 巡检：2027 届“未来星”校招自 10 月启动后推进收尾/补录，Moka 官方门户可达；面向 2028 届的 2027 暑期实习尚未启动（预计 2027 年 3–5 月开放）。",
      "trackingLogs": [
        {
          "date": "2026-12-21",
          "status": "open-campus",
          "summary": "核验海辰储能官方 Moka 校招门户（app.mokahr.com/campus-recruitment/hithium/70080）HTTP 200 正常。2027 届校招主招同安总部研发/工艺/设备/质量岗位（含半年首次晋升通道）；未见 2028 届 2027 暑期实习专项开放，后续关注春招同步实习补录。"
        }
      ],
      "internshipProfile": {
        "internType": "专项暑期实习 + 长期转正实习（“未来星”提前蓄水池）",
        "summer2MonthOk": "支持暑期 2～3 个月（7–8 月）；日常实习偏好 3 个月以上",
        "durationReq": "常规暑期实习 2～3 个月（覆盖 7–8 月完整档期）；日常/衔接转正实习偏好 3 个月以上",
        "weeklyDays": "每周至少出勤 4–5 天（暑期全职到岗）",
        "openWindowRef": "参考 2025/2026：春季（3–5 月）启动暑期实习招聘，秋冬季同步招可长期实习的应届/大三大四生",
        "conversionPolicy": "转正通道极强：暑期实习结束可通过答辩直拿秋招正式 Offer；长期实习表现优异者实习期可直接抵扣试用期",
        "stipendNote": "未查到官方公开统一定额实习日薪（同安园区配套免费宿舍/食堂/班车，具体补贴以当期 Offer 为准，待核实）",
        "summerFit": "fit-8w",
        "windowGroup": "spring-main",
        "evidenceStatus": "historical-verified"
      },
      "fitForXmut": {
        "level": "高匹配（厦门同安本地招聘大户，转正通道清晰）",
        "reason": "统招本科及以上电气工程及其自动化专业可投设备、电气件/系统测试、自动化与技术支持实习；同安基地距厦门高校近，非常鼓励提前实习并通过答辩转正。"
      },
      "internshipAndRecruit": {
        "channels": [
          "海辰储能官方招聘平台 / 小程序（Moka）",
          "“海辰储能招聘”微信公众号",
          "厦门本地高校春季宣讲会与实习专场"
        ],
        "program": "暑期实习生项目 + 双导师制（业务导师 + HR 导师）+ 实习结业答辩直通秋招正式 Offer",
        "timelineNote": "2027 暑期实习预计 2027 年 3–5 月开放；部分核心研发测试实验室偏硕士，本科生建议优先瞄准电气件测试、制造设备/自动化与技术支持实习。",
        "benefits": [
          "实习结业答辩直通转正",
          "同安园区免费宿舍（空调/独立卫浴）或住宿配套",
          "员工食堂/餐补与往返通勤班车",
          "转正留厦可叠加厦门“留厦六条”与人才补贴"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "分岗位：制造产线「设备实习生」需评估车间节奏（正式设备岗涉及 24 小时产线两班倒/白夜班）；研发/测试实验室无固定倒班但节奏较快",
        "travelLevel": "实习期均以厦门同安基地为主，基本不出差（转正后技术支持 AE 出差多）",
        "certNote": "实习生不强制要求提前持电工证，但制造工厂与高压电池测试实验室高度重视安全规范。"
      },
      "matchedRoles": [
        {
          "roleId": "ee-test",
          "jdSourceType": "real-intern-jd",
          "jdSourceLabel": "参考 2025/2026 实习生公开 JD（海辰厦门测试验证中心实习生）",
          "officialTitles": [
            "电气件/系统测试实习生",
            "实验室测试验证实习生（CNAS/TUV 中心）"
          ],
          "internTasks": "在厦门同安 CNAS/TUV 认证测试中心协助执行电芯、模组、电池簇、BMS 或电气件的性能/安全测试；记录充放电与温湿度试验数据并输出规范报告。",
          "responsibilities": [
            "协助开展电池模组、储能系统电气件及 BMS 的基础性能、安全与可靠性测试",
            "严格按 CNAS/TUV 实验室操作规范记录试验数据、整理图表并输出测试报告",
            "协助发现并追踪测试异常，参与简单测试数据处理脚本或效率改进"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【实习底线】扎实的电工学与基础电路理论"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】数据敏感度高、细致严谨，能规范整理实验报告"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "must",
              "detail": "【实习底线】熟悉万用表、示波器等实验室基础仪器操作"
            },
            {
              "name": "电池充放电与环境可靠性测试设备",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【实习加分】了解充放电测试机、温湿度箱或锂电测试流程优先（入职带教）"
            },
            {
              "name": "安规与 EMC 测试基础",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【实习加分】了解 CNAS/TUV 实验室测试规范与电气安规概念"
            },
            {
              "name": "C 语言与自动化脚本基础",
              "category": "软件与脚本",
              "level": "plus",
              "detail": "【实习加分】会 Python/Excel 脚本批量处理测试曲线数据大加分"
            }
          ],
          "interviewFocus": [
            "问电工学/电路基础、高校实验室经历与数据异常排查意识",
            "注意：部分核心研发测试实验室偏硕士，本科生面试要重点展示动手实操、细致度与能稳定实习 2～3 个月以上"
          ],
          "shiftWork": "无固定倒班（视测试排期可能加班）",
          "travelLevel": "极少出差"
        },
        {
          "roleId": "fab-equip",
          "jdSourceType": "real-intern-jd",
          "jdSourceLabel": "参考 2025/2026 实习生公开 JD（智能工厂设备/自动化实习生）",
          "officialTitles": [
            "设备工程师实习生（同安智能工厂）",
            "产线自动化实习生"
          ],
          "internTasks": "跟岗学习同安灯塔工厂电芯/模组自动化产线设备运行，协助开展设备日常点检保养（PM）、报警记录整理、MES 对接辅助与产线电气维护跟做。",
          "responsibilities": [
            "协助跟进同安制造基地自动化产线设备的日常点检、维护保养（PM）与台账更新",
            "在导师带领下参与设备报警记录分析、故障排查跟做及良率/OEE 数据统计",
            "协助新设备进厂验收（FAT/SAT）记录与一线操作指导书整理"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】能看懂自动化产线基础电气原理图"
            },
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【实习底线】具备扎实电工学、电路或自动控制基础"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】动手能力强、抗压、能适应制造工厂现场节奏"
            },
            {
              "name": "设备点检保养（PM）与 OEE 改善",
              "category": "产线设备运维",
              "level": "plus",
              "detail": "【实习加分】了解工厂 PM 保养、FAT/SAT 验收与 OEE 概念"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【实习加分】熟悉西门子/三菱 PLC 编程或工业机器人基础者极优先"
            },
            {
              "name": "机械识图与气动液压基础",
              "category": "产线设备运维",
              "level": "plus",
              "detail": "【实习加分】能看懂简单机械装配图与气动回路"
            }
          ],
          "interviewFocus": [
            "必问：为什么想进储能/制造行业？能不能适应灯塔工厂车间环境和快节奏？",
            "考察基础电路/PLC/机械识图水平与动手解决问题的真实小案例"
          ],
          "shiftWork": "产线 24h 运转，转正后可能两班倒/白夜班（实习期排班面试时务必确认）",
          "travelLevel": "极少出差"
        },
        {
          "roleId": "equip-elec",
          "jdSourceType": "real-intern-jd",
          "jdSourceLabel": "参考 2025/2026 实习生/初级岗 JD（储能电气实习生）",
          "officialTitles": [
            "电气工程师实习生（储能系统/工厂电气方向）"
          ],
          "internTasks": "协助储能系统或工厂配电团队完成局部电气原理图绘制（AutoCAD/EPLAN）、器件参数与 BOM 整理及基础样机调试配合。",
          "responsibilities": [
            "协助开展储能电池舱、PCS 配套或工厂产线的局部电气原理图绘制与 BOM 核对",
            "配合工程师参与电气器件选型资料整理与样机/产线基础调试记录",
            "协助编写基础电气技术规范与测试验证文档"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【实习底线】扎实掌握电路分析、电力电子与自动控制原理"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】能准确识读储能/工业电气原理图"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】了解高低压配电基础及常见开关、继电器、线缆概念"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【实习加分】会用 AutoCAD / EPLAN 绘图，偏板级方向会 Altium Designer 更优"
            },
            {
              "name": "电力电子拓扑（整流/斩波/逆变）",
              "category": "基础理论",
              "level": "plus",
              "detail": "【实习加分】理解储能变流器 PCS 与直流变换基础原理"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【实习加分】协助整理电气规范与验证报告"
            }
          ],
          "interviewFocus": [
            "问电路、电力电子、自控基础课内容及用过哪些电气绘图/仿真软件",
            "考察实干风格、团队协作与连续实习时长"
          ],
          "shiftWork": "无倒班（节奏较快）",
          "travelLevel": "极少出差"
        },
        {
          "roleId": "tech-support",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见单独公开技术支持实习细则 · 参照 2025/2026 储能 AE/技术支持初级岗折算",
          "officialTitles": [
            "储能技术支持 / 应用工程实习生（AE 方向）"
          ],
          "internTasks": "协助整理储能系统（BMS/PCS/EMS）售前技术方案、客户技术答疑文档及培训 PPT，跟进内部项目交付资料核对。",
          "responsibilities": [
            "协助编制储能系统售前技术方案、参数对比表与客户宣讲材料",
            "协助整理项目现场技术交底记录与常见运维问答知识库",
            "配合团队对接研发与供应链，跟踪客户技术需求反馈"
          ],
          "skills": [
            {
              "name": "储能系统架构（BMS / PCS / EMS）",
              "category": "基础理论",
              "level": "must",
              "detail": "【实习底线】理解储能系统里电池簇、BMS、PCS、EMS 各自干什么"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】能看懂储能集装箱基本电气一次/二次框图"
            },
            {
              "name": "客户沟通与现场抗压",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】表达条理清楚、抗压、有方案呈现能力"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【实习加分】具备系统级故障定位思维"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【实习加分】海外储能支持方向看重 CET-6 与英语听说读写"
            }
          ],
          "interviewFocus": [
            "问对储能行业及 BMS/PCS/EMS 基本架构的理解",
            "考察沟通表达、抗压意愿及（海外方向）英语能力"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "实习期基地支持为主，转正后高频国内/海外出差"
        }
      ],
      "prosAndCons": {
        "pros": [
          "明确支持 7–8 月 2～3 个月暑期实习（每周 4–5 天），且结业答辩可直通秋招正式 Offer、长期实习可抵试用期",
          "同安基地就在厦门本地，食宿班车配套齐全，对厦门理工等本地工科生友好",
          "CNAS/TUV 测试中心和灯塔工厂平台大，暑期实习履历含金量高"
        ],
        "watchouts": [
          "核心研发测试部分偏硕士，大三本科投递时优先选「电气件测试」「制造设备/自动化」「电气辅助」更稳",
          "制造产线设备岗工作节奏快且转正后可能涉及两班倒，面试时务必问清具体部门作息"
        ]
      },
      "sources": [
        {
          "label": "海辰储能官方招聘门户（cn.hithium.com/about/careers.html）",
          "date": "2026-11-22",
          "sourceKind": "official-portal",
          "url": "https://cn.hithium.com/about/careers.html",
          "lead": null
        },
        {
          "label": "海辰储能官方 Moka 校招网申门户（2026-12-21 实测 HTTP 200）",
          "date": "2026-12-21",
          "sourceKind": "official-portal",
          "url": "https://app.mokahr.com/campus-recruitment/hithium/70080",
          "lead": null
        },
        {
          "label": "高校就业网海辰储能“未来星”校招简章（career.muc.edu.cn）",
          "date": "2026-11-25",
          "sourceKind": "campus-notice",
          "url": "https://career.muc.edu.cn/front/zwxx.jspa?xqzwId=38471&zpxxId=32179",
          "lead": null
        },
        {
          "label": "公开招聘平台海辰厦门同安测试/设备/电气实习岗位线索（iguopin / liepin / wondercv）",
          "date": "2026-11-22",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "iguopin / liepin / wondercv 同安暑期 8 周实习与转正答辩线索（待补具体岗位直链）"
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "hongfa",
      "name": "宏发股份",
      "fullName": "厦门宏发电声股份有限公司（含海沧宏发电力电器）",
      "city": "厦门",
      "districts": [
        "厦门市集美区（总部及核心研发制造基地）",
        "厦门市海沧区一农路（宏发电力电器·智能电网/高压直流继电器）"
      ],
      "track": "电力电子/储能与配电",
      "companyType": "A股上市民企（SH 600885 · 全球继电器龙头）",
      "coreProducts": [
        "通用/汽车/新能源高压直流继电器",
        "中低压电器与开关模块",
        "自动化精密装配产线设备"
      ],
      "researchedAt": "2026-11-22",
      "lastTrackedAt": "2026-12-22",
      "recruitStatus2027": "open-campus",
      "trackingNote": "2026-12-22 巡检：官方智业校招门户 2027 届（产品/电气/设备/检测等厦门岗）持续在线；官方实习生页（hongfa.zhiye.com/intern）当前显示「无任何在招职位」，2027 暑期/日常实习尚未放岗（预计 2027 年 3–5 月开启）。",
      "trackingLogs": [
        {
          "date": "2026-12-22",
          "status": "open-campus",
          "summary": "核验宏发智业官方校招页（hongfa.zhiye.com/Campus）与实习生专区（hongfa.zhiye.com/intern）均 HTTP 200 正常。校招页挂牌 2027 届厦门电气设计/产品设计/设备技术/检测分析等岗位；实习生专区当前在招职位数为 0，2027 暑期及日常实习尚未启动，预计 2027 年 3–5 月放岗并进驻厦理等省内高校。"
        }
      ],
      "internshipProfile": {
        "internType": "专项暑期实习 + 常年日常实习（高校双选会与实习僧/Boss 活跃）",
        "summer2MonthOk": "支持暑假 1.5～3 个月（7–8 月）；日常实习要求 3 个月以上",
        "durationReq": "暑期实习约 1.5～3 个月（7–8 月）；日常实习连续不少于 3 个月",
        "weeklyDays": "每周出勤 3–5 天（暑期建议全职）",
        "openWindowRef": "参考 2025/2026：3–5 月开放暑期实习并在厦门理工/集美大学等校办宣讲双选，全年在实习僧/Boss 滚招日常实习",
        "conversionPolicy": "1 对 1 导师帮扶，暑期/日常实习表现优异者可在毕业前直拿秋招或春招正式转正 Offer",
        "stipendNote": "提供实习补贴、免费工作餐/餐补、公寓式宿舍（如 4 人间）与免费班车（具体实习日薪标准待核实）",
        "summerFit": "fit-8w",
        "windowGroup": "spring-main",
        "evidenceStatus": "historical-verified"
      },
      "fitForXmut": {
        "level": "极高匹配（就在集美/海沧，与厦门理工校企联动紧密）",
        "reason": "宏发总部就在集美区（离厦门理工极近），常年在校内开展专场宣讲与双选会；本科电气/自动化/测控专业可投电气设计、自动化设备、产品可靠性测试三大对口实习方向，且实习常包吃住班车。"
      },
      "internshipAndRecruit": {
        "channels": [
          "“宏发股份招聘”官方公众号 / 官网校招",
          "厦门理工学院就业网与校内专场双选会",
          "实习僧 / Boss 直聘 / 前程无忧搜索“宏发股份 厦门 实习”"
        ],
        "program": "1 对 1 导师带教 + 一线岗位历练 + 实习表现优异直通校招转正",
        "timelineNote": "2027 暑期实习预计 2027 年 3–5 月开放；集美总部与海沧宏发电力电器均会放岗，建议同步关注。",
        "benefits": [
          "免费工作餐或餐补",
          "免费标准化公寓宿舍（拎包入住）",
          "免费上下班通勤班车",
          "转正后享五险一金/补充保障、年终双薪与厦门人才补贴"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "研发/测试/电气设计实习生无倒班；产线自动化/设备实习生需深入制造一线（具体排班以事业部为准，待核实）",
        "travelLevel": "实习期均在厦门集美/海沧基地，基本不出差",
        "certNote": "实习生不要求提前考电工证，但非常看重动手实操与扎根制造一线的踏实态度。"
      },
      "matchedRoles": [
        {
          "roleId": "ee-test",
          "jdSourceType": "real-intern-jd",
          "jdSourceLabel": "参考 2025/2026 实习生公开 JD（宏发测试/质量可靠性实习生）",
          "officialTitles": [
            "电气测试实习生",
            "质量 / 可靠性试验实习生（检测分析方向）"
          ],
          "internTasks": "协助实验室开展继电器、高压直流接触器及低压电器新品的性能测试、寿命/可靠性试验与失效样品记录，整理测试数据报告。",
          "responsibilities": [
            "协助开展继电器及低压电器产品的电性能、温升、机械寿命与可靠性试验",
            "记录试验过程中的电压/电流/通断波形数据，协助输出检测与失效分析基础报告",
            "协助维护实验室基础测试工装、参与测试标准资料整理"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【实习底线】扎实掌握电路分析、电磁铁/线圈吸合（磁路）与触点通断电基础"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "must",
              "detail": "【实习底线】会用示波器抓继电器吸合/释放波形与弹跳时间，会用万用表测接触电阻"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】细致踏实，能规范整理大批量寿命/可靠性试验数据表"
            },
            {
              "name": "安规与 EMC 测试基础",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【实习加分】了解绝缘耐压、温升与安规试验标准概念更优"
            },
            {
              "name": "C 语言与自动化脚本基础",
              "category": "软件与脚本",
              "level": "plus",
              "detail": "【实习加分】测试设备升级或自动数据采集方向会 C/Python/LabVIEW 基础加分"
            }
          ],
          "interviewFocus": [
            "考察基础电路分析、测试原理与对继电器/电磁元件工作的直观理解",
            "结合简历课程实验/项目问异常排查过程，看重踏实稳重与抗压能力"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "极少出差"
        },
        {
          "roleId": "equip-elec",
          "jdSourceType": "real-intern-jd",
          "jdSourceLabel": "参考 2025/2026 实习生公开 JD（宏发电气设计/自动化产线电气实习生）",
          "officialTitles": [
            "电气工程师实习生",
            "自动化产线电气设计实习生"
          ],
          "internTasks": "协助自动化装备团队绘制非标装配线局部电气原理图、核对低压元器件与传感器选型表，并参与厂内自动装配设备的基础通电调试。",
          "responsibilities": [
            "协助开展高精度自动化装配产线或低压电器系统的局部电气原理图绘制（AutoCAD）",
            "协助整理气缸传感器、PLC、伺服/步进驱动器及低压电器 BOM 清单",
            "在导师带领下参与厂内自动化设备接线核查与基础联调"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【实习底线】扎实的电路基础与基本电气控制知识"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】能读懂自动化非标产线控制回路图纸"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】熟悉 AutoCAD 基础绘图（懂 EPLAN 更优）"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】认识继电器、接触器、开关电源与常见工业传感器"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【实习加分】懂三菱/西门子/欧姆龙 PLC 基础控制逻辑极受自动化部门欢迎"
            },
            {
              "name": "SolidWorks 机械识图基础",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【实习加分】会看 SolidWorks 装配图方便对接非标自动化机械团队"
            }
          ],
          "interviewFocus": [
            "考察电路基础、AutoCAD 制图、PLC 或单片机动手经历",
            "看重对精密制造业的认同感与长期在厦门发展的意愿"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "极少出差"
        },
        {
          "roleId": "fab-equip",
          "jdSourceType": "real-intern-jd",
          "jdSourceLabel": "参考 2025/2026 实习生公开 JD（宏发自动化设备/TPM 运维实习生）",
          "officialTitles": [
            "设备工程师实习生（自动化装配线）",
            "自动化 / TPM 技术实习生"
          ],
          "internTasks": "在集美或海沧自动化车间跟岗学习高精度继电器装配线运行，协助处理设备日常保养（TPM）、传感器微调、停机故障记录与自动化效率改善。",
          "responsibilities": [
            "协助开展继电器自动化装配产线的日常设备点检、TPM 维护保养与异常记录",
            "在师父带领下参与设备传感器、电气回路及气动执行件的小故障排查",
            "协助统计产线停机原因与自动化良率改善数据"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】能看懂车间自动化机台基础电气图纸"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】动手意愿强、愿意深入制造一线查问题"
            },
            {
              "name": "设备点检保养（PM）与 OEE 改善",
              "category": "产线设备运维",
              "level": "must",
              "detail": "【实习底线】理解 TPM 全员生产维护、预防性保养与提效思路"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【实习加分】会在线看 PLC I/O 状态辅助查产线卡料/停机极加分"
            },
            {
              "name": "机械识图与气动液压基础",
              "category": "产线设备运维",
              "level": "plus",
              "detail": "【实习加分】熟悉气缸、电磁阀等自动化装配常用气动元件"
            }
          ],
          "interviewFocus": [
            "考察动手实操经历、是否愿意下车间一线扎根历练",
            "问基础电气/PLC/传感器排故逻辑"
          ],
          "shiftWork": "以白班一线跟岗为主（具体看车间排班，待核实）",
          "travelLevel": "极少出差"
        }
      ],
      "prosAndCons": {
        "pros": [
          "总部就在厦门集美区（离厦门理工最近的一线制造龙头），暑期 1.5～3 个月即可投，且常配免费食宿与班车",
          "产品（继电器/高压直流接触器）和你学的磁路、电路、电机学底层物理完全相通，面试容易聊深",
          "拥有海量自主研发的非标自动化装配线，想练「电气设计 + PLC + 自动化测试」一站式全能看得到"
        ],
        "watchouts": [
          "制造业风格非常务实，注重扎根一线车间历练，面试切忌眼高手低",
          "自动化设备/电气设计方向提前学一点 AutoCAD 和基础 PLC 梯形图会明显拉开差距"
        ]
      },
      "sources": [
        {
          "label": "宏发股份官方校园招聘平台（hongfa.zhiye.com/Campus）",
          "date": "2026-12-22",
          "sourceKind": "official-portal",
          "url": "https://hongfa.zhiye.com/Campus",
          "lead": null
        },
        {
          "label": "宏发股份官方实习生招聘专区（2026-12-22 实测 HTTP 200，暂显示无在招职位）",
          "date": "2026-12-22",
          "sourceKind": "intern-notice",
          "url": "https://hongfa.zhiye.com/intern",
          "lead": null
        },
        {
          "label": "厦门理工学院等省内高校宏发春招与实习宣讲线索（xmut.edu.cn / fzu.edu.cn / iguopin）",
          "date": "2026-11-22",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "xmut.edu.cn / fzu.edu.cn / iguopin 集美/海沧基地实习及食宿线索（待补具体实习批次直链）"
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "schneider-xiamen",
      "name": "施耐德电气（厦门）",
      "fullName": "施耐德电气（厦门）开关设备有限公司",
      "city": "厦门",
      "districts": [
        "厦门市翔安区（翔安火炬园区 / 马巷工业园制造基地）"
      ],
      "track": "电力电子/储能与配电",
      "companyType": "世界 500 强跨国电气巨头（外企）",
      "coreProducts": [
        "中低压成套开关设备",
        "预制数据中心电力模块",
        "UPS 及配电自动化成套产品"
      ],
      "researchedAt": "2026-11-22",
      "lastTrackedAt": "2026-12-22",
      "recruitStatus2027": "open-campus",
      "trackingNote": "2026-12-22 巡检：2027 施耐德电气秋招专题（四大新星+AI 星火实习生计划）在线，但暑期实习专页（shixisheng.html）仍停留往期版本尚未更新为 2027 暑期计划；预计 2027 年 3–5 月刷新暑期与日常 Intern 放岗。",
      "trackingLogs": [
        {
          "date": "2026-12-22",
          "status": "open-campus",
          "summary": "核验施耐德中国校招专题页（zhipin.com/zt/schneider/index.html 与 xingyipeixunsheng.html）HTTP 200 正常，2027 秋招四大新星计划及 AI 星火实习生计划在线；原暑期实习专页（shixisheng.html）仍展示“2026暑期实习生计划”历史内容且导航暂未挂出 2027 暑期链接，se.com 官网探测返回 403/超时。建议 2027 年 3 月起重点盯紧公众号与智联/直聘厦门日常及暑期 Intern 更新。"
        }
      ],
      "internshipProfile": {
        "internType": "专项暑期实习（商业/供应链新星预科）+ 常年日常 Intern（Intern-to-Fulltime 强转正）",
        "summer2MonthOk": "支持暑期约 3 个月（通常 6–9 月，需核对期末考试周衔接）；日常实习 3～6 个月",
        "durationReq": "暑期项目一般为期约 3 个月（6–9 月）；日常实习要求 3～6 个月（越稳定越易转正）",
        "weeklyDays": "每周出勤 3–5 天（暑期偏向全职）",
        "openWindowRef": "参考 2025/2026：春季（3–5 月）启动暑期实习生计划与新星预科，全年在官网/Boss 滚招日常实习生",
        "conversionPolicy": "典型外企 Intern-to-Fulltime 选拔模式：具备清晰的实习转正评估流程，实际留用名额以当期 HC 与结业表现考核为准",
        "stipendNote": "外企规范实习津贴 + 翔安厂区工作餐/往返岛内外班车（具体日薪未见官方统一披露，待核实）",
        "summerFit": "need-3m",
        "windowGroup": "spring-main",
        "evidenceStatus": "historical-verified"
      },
      "fitForXmut": {
        "level": "中高匹配（WLB 口碑极佳的翔安外企标杆，重细致规范与英文读写）",
        "reason": "本科及以上面向电气工程及其自动化、自动化、电力电子、测控招收测试、质量与技术支持实习生；与 ABB 同在翔安形成外企双雄，制造/测试/质量实习对英语口语相对宽容但强调英文读写与逻辑闭环。"
      },
      "internshipAndRecruit": {
        "channels": [
          "施耐德电气官网校招/实习生专区（se.com）",
          "“施耐德电气招聘”官方公众号",
          "Boss 直聘 / 前程无忧搜索“施耐德 厦门 实习”"
        ],
        "program": "暑期实习生计划 / 新星计划预科 + 导师带教（Mentor 制）+ Intern-to-Fulltime 转正评估",
        "timelineNote": "注意施耐德暑期实习偏 6–9 月（约 3 个月），2027 年 3–4 月投递时提前规划好大三下期末周与到岗衔接。",
        "benefits": [
          "Work-Life Balance 文化口碑极好、少无意义加班",
          "翔安厂区工作餐/餐补与岛内外通勤班车",
          "转正后享最高基数六险一金、商业补充医疗险与带薪年/病假"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "测试/质量/技术支持实习生均无倒班（规范外企作息）",
        "travelLevel": "实习期在翔安工厂办公，基本不出差",
        "certNote": "实习生不要求提前考电工证，但外企出厂测试与开关柜厂验极度强调安全规程与操作合规。"
      },
      "matchedRoles": [
        {
          "roleId": "ee-test",
          "jdSourceType": "real-intern-jd",
          "jdSourceLabel": "参考 2025/2026 真实实习生 JD（施耐德厦门电气测试 / 过程质量实习生）",
          "officialTitles": [
            "测试工程师实习生（开关柜/电力模块出厂测试）",
            "过程质量 / 项目质量实习生"
          ],
          "internTasks": "在翔安工厂协助执行中压开关柜、预制数据中心电力模块与 UPS 的出厂电气功能测试；按标准填写测试与检验报告，协助工程师准备客户厂验（FAT）及质量异常根因分析（RCA/8D）。",
          "responsibilities": [
            "协助开展中低压开关柜、预制电力模块与 UPS 的出厂电气功能测试及检验记录",
            "按国际与厂内规范整理测试报告、协助工程师完成客户出厂验收（FAT）准备",
            "参与生产过程质量检验数据统计，协助开展根因分析（RCA/8D）与持续改善（Kaizen）"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【实习底线】具备扎实电路与电气设备基础知识"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】能看懂开关柜与配电模块基础电气图纸"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "must",
              "detail": "【实习底线】掌握万用表等常规电气测试仪表使用，动手能力强"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】极度注重细节、规范填写英文/中文测试与检验报告"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】能看懂英文 SOP、图纸标注与测试系统界面（HR 面可能简短切英文）"
            },
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "plus",
              "detail": "【实习加分】了解中低压配电与开关柜出厂测试基本流程"
            },
            {
              "name": "质量工具与 8D/RCA 分析",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【实习加分】了解测试质量缺陷统计、8D/RCA 根因分析与 FMEA 基本概念更易通过外企质量面"
            }
          ],
          "interviewFocus": [
            "网申后有性格与逻辑认知在线测评，HR 面可能突然切换英语简单问答（准备 1 分钟英文自我介绍）",
            "业务面高频：测试/质量岗常问 8D、RCA（根因分析）、Lean 精益基础概念以及 STAR 法则复盘项目",
            "非常看重施耐德价值观匹配度（客户至上、主动改善、逻辑闭环与团队包容）"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "极少出差"
        },
        {
          "roleId": "tech-support",
          "jdSourceType": "real-intern-jd",
          "jdSourceLabel": "参考 2025/2026 真实实习生 JD（施耐德现场技术执行/商业新星技术支持实习生）",
          "officialTitles": [
            "技术支持实习生（新星计划预科）",
            "现场技术执行实习生"
          ],
          "internTasks": "协助团队支持工业或楼宇配电/自动化项目的技术交底材料整理、方案选型辅助、客户技术资料核对及前端销售技术支持。",
          "responsibilities": [
            "协助支持电气化、自动化项目在工业或楼宇领域的方案整理与技术交底文档编写",
            "配合资深工程师响应前端销售与客户的基础产品技术咨询",
            "整理项目执行进度表与数字化配电产品资料"
          ],
          "skills": [
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】具备扎实低/中压配电与电气设备基础概念"
            },
            {
              "name": "客户沟通与现场抗压",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】逻辑清晰、善于协作沟通、注重响应闭环"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】商业/技术支持类外企实习重视英文读写与基本口语交流"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】能读懂基本配电系统图与控制图"
            },
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "plus",
              "detail": "【实习加分】了解施耐德配电产品线或开关柜架构更易获青睐"
            }
          ],
          "interviewFocus": [
            "行为面试占比高：用 STAR 法则讲清楚“你如何主动推动解决一个复杂协作问题”",
            "考察英语沟通、客户思维与对工业数字化/绿色能源的理解"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "实习期基地支持为主"
        }
      ],
      "prosAndCons": {
        "pros": [
          "外企中 Work-Life Balance 口碑顶尖、不提倡无效加班，且 Intern-to-Fulltime 转正机制透明友好",
          "测试/质量实习岗位与大三电气本科生匹配度高，面试对英语口语相对核心研发岗更宽容（重读写+基础表达）",
          "能真实接触中压开关柜、预制数据中心电力模块与 UPS 出厂测试及 FAT 厂验，工程规范含金量极高"
        ],
        "watchouts": [
          "暑期实习项目常按 6–9 月（约 3 个月）排期，需提前确认大三下考试周请假/衔接安排",
          "面试前除了电气基础，务必花半小时补齐 8D / RCA 根因分析、精益改善（Lean/Kaizen）和 1 分钟英文自我介绍"
        ]
      },
      "sources": [
        {
          "label": "施耐德电气中国官方招聘门户（careers.se.com/china）",
          "date": "2026-11-22",
          "sourceKind": "official-portal",
          "url": "https://careers.se.com/china",
          "lead": null
        },
        {
          "label": "施耐德电气 2027 秋季校园招聘专题首页（2026-12-22 实测 HTTP 200）",
          "date": "2026-12-22",
          "sourceKind": "official-portal",
          "url": "https://www.zhipin.com/zt/schneider/index.html",
          "lead": null
        },
        {
          "label": "施耐德电气 2027 校招星熠培训生与 AI 星火实习专页（2026-12-22 实测 HTTP 200）",
          "date": "2026-12-22",
          "sourceKind": "official-portal",
          "url": "https://www.zhipin.com/zt/schneider/xingyipeixunsheng.html",
          "lead": null
        },
        {
          "label": "施耐德电气往期暑期实习生项目专页（2026-12-22 复核仍为 2026 暑期页面，待 2027 春季更新）",
          "date": "2026-12-22",
          "sourceKind": "intern-notice",
          "url": "https://www.zhipin.com/zt/schneider/shixisheng.html",
          "lead": null
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "fara-electronics",
      "name": "法拉电子",
      "fullName": "厦门法拉电子股份有限公司",
      "city": "厦门",
      "districts": [
        "厦门市海沧区新园路 99 号（海沧总部及三大制造厂区）"
      ],
      "track": "电力电子/储能与配电",
      "companyType": "A股上市民企（SH 600563 · 全球薄膜电容器龙头/单项冠军）",
      "coreProducts": [
        "新能源汽车薄膜电容器",
        "光伏/风电储能薄膜电容器",
        "工业控制与家电用薄膜电容器",
        "金属化薄膜产线自动化装备"
      ],
      "researchedAt": "2026-11-23",
      "lastTrackedAt": "2026-12-23",
      "recruitStatus2027": "open-campus",
      "trackingNote": "2026-12-23 巡检：升级官网 jobs.html 与 contact.html 直链（HTTP 200），当前海沧基地在招本科设备工程师 20 人（明确 PLC 梯形图/ST 与 C#/LabVIEW 上位机优先）及工艺工程师 20 人，邮箱 farahr@faratronic.com.cn；暂未单设大三 8 周暑期批次，2027 年 3–4 月须主动邮件或双选会直联协商。",
      "trackingLogs": [
        {
          "date": "2026-12-23",
          "status": "open-campus",
          "summary": "消除历史官网未核验线索：实测 faratronic.com.cn 重定向至 https://www.faratronic.com/，官网招聘页（jobs.html）与联系页（contact.html）均 HTTP 200 正常。核实海沧当前在招设备工程师（本科，20 人，PLC 梯形图/ST + C#/LabVIEW 上位机优先）、工艺工程师（本科，20 人）及设备维护技术员（大专，60 人，夜班），投递邮箱 farahr@faratronic.com.cn；仍无独立大三 8 周暑期网申，2027 春季须直联沟通。"
        }
      ],
      "internshipProfile": {
        "internType": "以校园招聘衔接的「毕业前顶岗/见习转正实习」为主（较少针对非应届生的独立暑期网申）",
        "summer2MonthOk": "较少独立大三 2 个月暑期网申（多为大四/毕业前顶岗见习，大三暑期需春季直联 HR 协商）",
        "durationReq": "未见公开统一 2 个月暑期项目要求；常规毕业前顶岗/见习实习多为 3 个月以上直接衔接转正",
        "weeklyDays": "全职跟班/标准工时（每周 5 天，具体按厂区产线或研发部门排期，待核实）",
        "openWindowRef": "参考 2025/2026：主要随春招（3–4 月）与秋招（9–11 月）在厦门高校开展宣讲双选，未见独立暑期实习大规模网申",
        "conversionPolicy": "入职后配「1 对 1 导师制」带教，毕业前顶岗/见习期表现合格直接转正留用（技术与管理双通道）",
        "stipendNote": "公开招聘简章显示大专/本科入职实习见习期扣除社保后税后实领约 4,000+ 元/月（加班/夜班另算），提供免费两人间宿舍与免费三餐（大三短期暑期日薪未见公开披露，待核实）",
        "summerFit": "long-or-senior",
        "windowGroup": "autumn-watch",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "中高匹配（海沧本地薄膜电容全球龙头，食宿全包但更适合大四顶岗/春招直联）",
        "reason": "与厦门理工、集美大学等本地工科院校校招合作紧密，电气/自动化/测控本科生可匹配设备工程、产线自动化电气与产品工艺测试方向；不过大三暑假想进需春季主动发邮件给 farahr@faratronic.com.cn 或在双选会现场直联询问。"
      },
      "internshipAndRecruit": {
        "channels": [
          "法拉电子官网人才招聘专栏（faratronic.com.cn）",
          "官方招聘邮箱直投（farahr@faratronic.com.cn）",
          "厦门本地高校春/秋招双选会及前程无忧/WonderCV/Boss 直聘"
        ],
        "program": "1 对 1 入职导师制 + 产线/技术岗见习轮岗 + 技术与管理双通道晋升",
        "timelineNote": "2027 年春季（3–4 月）若想争取大三暑期实习，切勿空等网申入口，建议直接带简历和成绩单联系官方招聘邮箱或校内双选会 HR 询问非应届短周期实习机会。",
        "benefits": [
          "海沧厂区免费员工宿舍（标准两人间，配空调热水器）",
          "免费一日三餐与厂区通勤班车",
          "转正后五险一金、满三年享企业年金、可协助办理厦门落户与节日礼金"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "分部门：工艺/研发测试岗以常白班为主；分厂产线设备与制造维护岗视产线排班可能涉及跟班或倒班（面试需核实）",
        "travelLevel": "实习与工作均在厦门海沧三大厂区，极少出差",
        "certNote": "不强制实习前持电工证，但产线设备维护重视低压电气安全与动手实操能力。"
      },
      "matchedRoles": [
        {
          "roleId": "fab-equip",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立公开暑期实习 JD · 参照 2025/2026 校招初级岗（设备工程师 / 设备维护技术岗）折算",
          "officialTitles": [
            "设备工程师（参照校招初级岗折算）",
            "产线设备维护与自动化技术岗"
          ],
          "internTasks": "协助分厂工程师开展薄膜电容器卷绕、镀膜、喷金、分切等自动化设备日常使用管理与点检，协助编制设备操作保养规程（SOP）、整理备品备件台账并跟学 PLC/电气故障排除。",
          "responsibilities": [
            "协助负责海沧分厂自动化生产设备的日常点检、维护保养与备品备件/工装管理",
            "在导师带领下参与产线设备电气与机械小故障排查，保障产线平稳运转",
            "协助编写与更新设备操作规程、保养规程，并参与局部设备改造数据整理"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】能读懂自动化产线电气控制回路与元器件图纸"
            },
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【校招折算底线】扎实的电气、自动控制或机电一体化基础理论"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【校招折算底线】踏实肯干、乐于深入车间一线排查设备异常"
            },
            {
              "name": "设备点检保养（PM）与 OEE 改善",
              "category": "产线设备运维",
              "level": "must",
              "detail": "【校招折算底线】具备设备点检、预防性保养与规程记录意识"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【官网明确优先项】掌握 PLC 编程（梯形图或 ST 语言）者优先考虑"
            },
            {
              "name": "测试上位机基础（LabVIEW / C#）",
              "category": "软件与脚本",
              "level": "plus",
              "detail": "【官网明确优先项】了解上位机编程软件（如 C# 或 LabVIEW）者优先"
            },
            {
              "name": "机械识图与气动液压基础",
              "category": "产线设备运维",
              "level": "plus",
              "detail": "【实习加分】能看懂基本工装机械图、了解气缸与张力控制基础更优"
            }
          ],
          "interviewFocus": [
            "官网明确点出「会 PLC（梯形图/ST）与上位机（C#/LabVIEW）优先」，面试大概率围绕实操项目深挖",
            "看重性格开朗、踏实稳定、是否愿意长期扎根厦门海沧制造一线（并询问对可能倒班/加班的接受度）"
          ],
          "shiftWork": "部分产线设备岗涉及倒班或跟班（以分厂为准，待核实）",
          "travelLevel": "极少出差"
        },
        {
          "roleId": "equip-elec",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立公开暑期实习 JD · 参照 2025/2026 校招电气与工艺自动化岗折算",
          "officialTitles": [
            "电气工程师（产线技改与自动化方向）",
            "工艺 / 设备电气工程岗（参照校招折算）"
          ],
          "internTasks": "协助开展制造产线非标改造或工装测试台的局部电气原理图绘制、低压元器件核对、PLC 逻辑辅助测试以及新产品开发过程设计文档整理。",
          "responsibilities": [
            "协助分厂及自动化团队进行产线电气改造的局部图纸绘制与控制柜元器件选型核对",
            "配合工程师编写设备电气工艺文件、FMEA 及新产线导入调试记录",
            "协助推进产线传感器、伺服与低压配电系统的标准化整理"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【校招折算底线】扎实的电路分析与电气控制理论功底"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】能准确读懂并核对产线电气控制柜原理图"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】熟悉接触器、断路器、继电器与常见工业传感元件"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【实习加分】会用 AutoCAD 绘制电气原理图与接线图"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【实习加分】掌握 PLC 基础控制逻辑在技改方向非常吃香"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【实习加分】协助编写工艺文件、FMEA 与调试作业手册"
            }
          ],
          "interviewFocus": [
            "考察基础电路/强弱电控制常识与在校电气制图、课程设计动手深度",
            "问对薄膜电容器行业及在厦门海沧稳定发展的规划"
          ],
          "shiftWork": "以白班研发/工程作息为主",
          "travelLevel": "极少出差"
        },
        {
          "roleId": "ee-test",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立公开暑期实习 JD · 参照 2025/2026 校招工艺质量/成品测试岗折算",
          "officialTitles": [
            "测试工程师 / 质量与工艺试验岗（参照校招折算）",
            "薄膜电容器电性能测试辅助岗"
          ],
          "internTasks": "协助实验室与质量部门开展薄膜电容器耐压、容值、损耗角、温升等电性能测试及测试工装日常维护，整理现场质量异常统计表与技术文件。",
          "responsibilities": [
            "协助执行薄膜电容器成品及来料电性能测试、可靠性试验与数据记录",
            "协助处理生产现场技术与质量异常分析，编写检验与试验统计文件",
            "配合优化产线测试工装或测试数据分析流程"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【校招折算底线】深刻理解电容充放电、ESR、耐压与交流损耗等基础概念"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "must",
              "detail": "【校招折算底线】熟练使用万用表、LCR/示波器等常规电测仪器"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【校招折算底线】耐心细致，能规范整理实验数据与质量/FMEA 文档"
            },
            {
              "name": "安规与 EMC 测试基础",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【实习加分】了解高压绝缘耐压、击穿测试与元件可靠性标准"
            },
            {
              "name": "测试上位机基础（LabVIEW / C#）",
              "category": "软件与脚本",
              "level": "plus",
              "detail": "【实习加分】掌握上位机（LabVIEW/C#）或脚本统计大批量测试数据更优"
            }
          ],
          "interviewFocus": [
            "薄膜电容与新能源/光伏逆变器直流支撑高度相关，理解电容基本电参数（容值/ESR/纹波电流/耐压）很加分",
            "考察实验数据严谨性、沟通协作与抗压度"
          ],
          "shiftWork": "研发/质量实验室常白班为主（产线质量支援视情况）",
          "travelLevel": "极少出差"
        }
      ],
      "prosAndCons": {
        "pros": [
          "全球薄膜电容器行业绝对龙头，新能源/光伏/储能核心上游，在海沧本地经营极稳健且待遇性价比高（包免费三餐+两人间宿舍+班车）",
          "官方公开岗位直接点明「掌握 PLC（梯形图/ST）与上位机（C#/LabVIEW）优先」，技能风向标非常清晰",
          "与厦门本地高校联动深，是秋招保底/稳妥留厦的优质制造名企"
        ],
        "watchouts": [
          "未设大规模大三 2 个月独立暑期网申批次，大三暑期想进去不能干等网申，必须春季主动邮件/现场联系 HR 沟通",
          "部分分厂产线设备岗涉及跟班或倒班，投递前需核清具体属制造分厂还是研发/工艺部门"
        ]
      },
      "sources": [
        {
          "label": "法拉电子官网人才招聘专栏（设备工程师 20 人/工艺工程师 20 人/维护技工 60 人，2026-12-23 实测 HTTP 200）",
          "date": "2026-12-23",
          "sourceKind": "official-portal",
          "url": "https://www.faratronic.com/jobs.html",
          "lead": null
        },
        {
          "label": "法拉电子官网联系我们与海沧总部坐标（faratronic.com/contact.html，2026-12-23 实测 HTTP 200）",
          "date": "2026-12-23",
          "sourceKind": "official-portal",
          "url": "https://www.faratronic.com/contact.html",
          "lead": null
        },
        {
          "label": "高校就业网与招聘平台法拉电子校招/顶岗见习简章线索（xidian.edu.cn / fjpit.edu.cn / wondercv / nowcoder）",
          "date": "2026-12-23",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "xidian.edu.cn / fjpit.edu.cn / wondercv 顶岗见习食宿（五天 7.5h/免费两人间/免费三餐）与大三暑期情况线索（待补直链）"
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "tianma-xiamen",
      "name": "天马微电子（厦门）",
      "fullName": "厦门天马微电子有限公司 / 厦门天马显示科技有限公司",
      "city": "厦门",
      "districts": [
        "厦门市翔安区（火炬高新区翔安产业区 TM16/TM18/TM19 基地）"
      ],
      "track": "半导体/光电与精密制造",
      "companyType": "央企控股上市公司（中航工业旗下深天马 A · SZ 000050）",
      "coreProducts": [
        "LTPS-LCD 中小尺寸显示面板",
        "第 6 代柔性 AMOLED 面板",
        "车载与工控专业显示模组",
        "Micro-LED 新型显示产线"
      ],
      "researchedAt": "2026-11-23",
      "lastTrackedAt": "2026-12-23",
      "recruitStatus2027": "open-campus",
      "trackingNote": "2026-12-23 巡检：官网 tianma.cn 已切换至 Moka 2027 校招门户（campus-recruitment/tianma/170490，在招 134 岗含厦门电路设计/自动化/MES运营），社招门户 99441 持续更新至 12-22；暂未开启面向 2028 届的 2027 T-MAN 暑期专项，预计 2027 年 3–5 月开放。",
      "trackingLogs": [
        {
          "date": "2026-12-23",
          "status": "open-campus",
          "summary": "实测天马官网（www.tianma.cn）与最新 Moka 2027 届校园招聘系统（app.mokahr.com/campus-recruitment/tianma/170490）均 HTTP 200 正常，当前挂牌 134 个 2027 届校招岗（含厦门自动化岗、电路设计岗、MES 运营岗等），未设实习专项筛选开关；社招 99441 在招 590 岗且设备岗更新至 2026-12-22。面向 2028 届的 2027 T-MAN 暑期 8 周专项暂未启动，2027 年 3 月起高频盯紧 170490 门户刷新。"
        }
      ],
      "internshipProfile": {
        "internType": "T-MAN 专项暑期实习（春季开放）+ 常年日常/顶岗实习",
        "summer2MonthOk": "支持暑期约 2 个月（7–8 月）；日常/顶岗实习偏好 3 个月以上",
        "durationReq": "暑期实习约 2 个月（7–8 月）；日常或毕业前顶岗实习通常要求 3～6 个月",
        "weeklyDays": "每周出勤 4–5 天（暑期全职到岗，产线设备岗需配合产线排班）",
        "openWindowRef": "参考 2025/2026：3–5 月开放春招及暑期实习专项（4–6 月集中面试），7–9 月启动 T-MAN 秋季校招",
        "conversionPolicy": "「T-Plan」导师一对一带教，暑期实习表现优异并通过考核答辩者可获秋招「Offer 直通车」提前转正资格",
        "stipendNote": "提供本科实习津贴（公开求职平台参考约 100–200 元/天或税前 4,000–6,000 元/月含补助与加班/倒班津贴，具体以厦门当期 Offer 为准，待核实）；配宿舍、食堂餐补、班车与夜班补贴",
        "summerFit": "fit-8w",
        "windowGroup": "may-early",
        "evidenceStatus": "historical-verified"
      },
      "fitForXmut": {
        "level": "高匹配（厦门翔安大型央企背景制造基地，对双非工科本科友好、留用通道宽）",
        "reason": "电气工程及其自动化、自动化、测控本科生可精准投递「厂务电气」「产线设备工程」「显示电测」三大实习方向；但需提前评估是否能接受洁净室无尘服与面板厂倒班节奏。"
      },
      "internshipAndRecruit": {
        "channels": [
          "天马微电子校招官网（Moka 系统）",
          "“天马微电子招聘” / “天马招聘”官方微信公众号",
          "厦门本地高校就业网及前程无忧/猎聘/Boss 直聘厦门基地直招"
        ],
        "program": "T-MAN 校园招聘体系 + T-Plan 老带新导师制 + 暑期实习答辩 Offer 直通车",
        "timelineNote": "2027 暑期实习预计 2027 年 3–5 月开放网申（4–6 月面试，7–8 月入职 2 个月）；不想倒班的电气本科生优先选「厂务电气」白班或先确认具体科室排班。",
        "benefits": [
          "集体宿舍（4–6 人间，空调热水）或住房补贴",
          "园区食堂/餐补与厦门岛内外班车",
          "夜班津贴与高温补贴（按排班政策）",
          "转正后享央企规范六险一金（含补充医疗）与定期体检"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "分岗位：产线「设备工程」「测试」因 7×24 运转多涉及白夜班两班倒（或工程师轮流值班）；「厂务电气」分白班运维与 24h 值班运行（面试务必确认）",
        "travelLevel": "实习与工作均在厦门翔安园区，极少出差",
        "certNote": "入职体检必查「色盲/色弱」（面板点检硬性要求）；厂务电气岗考取高低压电工证或特种设备意识会加分。"
      },
      "matchedRoles": [
        {
          "roleId": "fab-equip",
          "jdSourceType": "real-intern-jd",
          "jdSourceLabel": "参考 2025/2026 实习生公开 JD（厦门天马设备工程师/产线设备实习生）",
          "officialTitles": [
            "设备工程师实习生（Array / Cell / Module 段）",
            "产线设备技术员实习生（厦门翔安基地）"
          ],
          "internTasks": "穿戴全套无尘服进入翔安面板洁净室（Cleanroom），跟岗学习高精度镀膜/光刻/贴合机台的日常点检、预防性保养（PM）、报警记录整理、SOP 修订与设备稼动率（Uptime）数据统计。",
          "responsibilities": [
            "协助开展 Array/CF/Cell/Module 段生产设备的日常巡检、点检与预防性保养（PM）",
            "在师父带领下记录机台报警代码、协助排查简单电气/传感器异常以提升稼动率",
            "协助更新设备标准作业程序（SOP）、备品备件统计与新机台验收跟学"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】能看懂自动化机台基础电气与控制信号图纸"
            },
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【实习底线】具备电工学、电路及基础自动控制知识"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】抗压能力强、动手意愿足，接受穿无尘服与产线快节奏"
            },
            {
              "name": "设备点检保养（PM）与 OEE 改善",
              "category": "产线设备运维",
              "level": "must",
              "detail": "【实习底线】理解设备点检、PM 保养、Uptime/OEE 与安全生产（LOTO）意识"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【实习加分】能规范协助编写 SOP 与机台故障复盘记录"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【实习加分】熟悉 PLC 逻辑或传感器信号诊断在设备科非常加分"
            },
            {
              "name": "机械识图与气动液压基础",
              "category": "产线设备运维",
              "level": "plus",
              "detail": "【实习加分】懂基础机械传动、气动/真空阀门元件更易上手"
            }
          ],
          "interviewFocus": [
            "几乎必问：对进无尘室穿无尘服、白夜班倒班及产线快节奏的心理准备",
            "情景排查题：如果深夜机台突然报警停机，你第一步、第二步会怎么做？（安全锁止 LOTO → 查 SOP 与报错代码 → 上报协调）",
            "近年来天马初面常含 AI 面试（行为题+部分岗位简短英文自我介绍/看图说话）"
          ],
          "shiftWork": "产线 7×24 运转，多涉及白夜班两班倒或轮班值守（实习期跟班制视科室而定）",
          "travelLevel": "极少出差"
        },
        {
          "roleId": "equip-elec",
          "jdSourceType": "real-intern-jd",
          "jdSourceLabel": "参考 2025/2026 实习生公开 JD（厦门天马厂务电气/动力系统实习生）",
          "officialTitles": [
            "厂务电气工程师实习生（Facility）",
            "厂务动力系统工程实习生"
          ],
          "internTasks": "在翔安基地厂务部协助监控厂区高低压供配电、变配电设备、UPS 应急电源及洁净室动力系统的运行参数，参与日常巡检记录、EHS 安全隐患排查与节能统计。",
          "responsibilities": [
            "协助监控厂务高低压供配电系统、变压器、UPS 及动力照明设备的稳定运行",
            "参与配电房与动力管网日常巡检、运行数据记录及预防性维护资料整理",
            "严格落实 EHS 电气安全规范，协助整理厂务节能降耗与改造项目资料"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【实习底线】电气工程及其自动化核心对口：扎实的电路与供配电基础"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】能读懂厂区高低压一次/二次配电系统图"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】熟悉断路器、变压器、继电保护及配电安全常识"
            },
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "plus",
              "detail": "【实习加分】懂高压供配电倒闸、UPS 备电与继电保护原理极大加分"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【实习加分】会用 AutoCAD 查阅或修改厂务配电改造图纸"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【实习加分】严谨细心，能规范记录电力巡检与 EHS 安全台账"
            }
          ],
          "interviewFocus": [
            "电气专业对口题：高低压配电系统常识、变压器/配电柜安全操作规程、PLC/自控基础",
            "极度看重安全意识（强电高压零容错）与应急值守责任心"
          ],
          "shiftWork": "工程规划岗以白班为主；厂务运行值班岗需保障 24h 供电而涉及轮班（面试需确认）",
          "travelLevel": "极少出差"
        },
        {
          "roleId": "ee-test",
          "jdSourceType": "real-intern-jd",
          "jdSourceLabel": "参考 2025/2026 实习生公开 JD（厦门天马显示电测/产品测试实习生）",
          "officialTitles": [
            "产品测试实习生（Array / Module 电测方向）",
            "显示光学与电性能测试实习生"
          ],
          "internTasks": "协助执行手机/车载显示面板的点灯测试、电性能检测与 ATE/AOI 测试机台辅助操作，统计良率（Yield）与不良 Issue 数据并及时隔离上报。",
          "responsibilities": [
            "协助开展显示面板在生产过程中的电性能测试、点灯检验及不良品拦截记录",
            "统计测试良率数据与常见不良分布，辅助工程师排查测试程序或治具小问题",
            "配合维护 ATE/AOI 测试机台日常点检与测试规范归档"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【实习底线】掌握基础模拟/数字电路与常用电子元器件特性"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "must",
              "detail": "【实习底线】熟练操作万用表、示波器排查测试治具与信号异常"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】数据敏感度高，细心规范整理良率统计表"
            },
            {
              "name": "C 语言与自动化脚本基础",
              "category": "软件与脚本",
              "level": "plus",
              "detail": "【实习加分】了解测试程序脚本或数据处理工具可提升效率"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【实习加分】部分机台界面为英文且 AI 面试可能含英文简介环节"
            }
          ],
          "interviewFocus": [
            "体检红线：面板电测与点灯岗严格要求无色盲、色弱",
            "考察细心程度、实验室测量经历及对无尘车间/倒班的适应度"
          ],
          "shiftWork": "产线电测多需穿无尘服并可能涉及两班倒；研发实验室测试相对偏白班",
          "travelLevel": "极少出差"
        }
      ],
      "prosAndCons": {
        "pros": [
          "支持 7–8 月 2 个月暑期实习（T-MAN 专项春招/暑期体系成熟），表现优异可直接拿秋招 Offer 直通车",
          "厂务电气（Facility）是电气工程及其自动化专业最直接对口的强电/供配电方向，简历价值高且后期可横向拓展至芯片厂务或电网/能源工程",
          "央企控股福利规范，翔安园区配套宿舍、食堂、班车齐全，对厦门本地工科生接纳度高"
        ],
        "watchouts": [
          "产线设备与电测岗位在面板厂普遍存在「穿无尘服进洁净室」和「白夜班两班倒」情况，投递前务必想清楚自己能否接受；偏好白班的同学优先瞄准「厂务电气工程」方向",
          "入职体检会查色盲/色弱，且初面常有 AI 面试，需提前准备 STAR 行为题和简短英文介绍"
        ]
      },
      "sources": [
        {
          "label": "天马微电子官网首页（链接至最新 Moka 2027 届校园招聘系统，2026-12-23 实测 HTTP 200）",
          "date": "2026-12-23",
          "sourceKind": "official-portal",
          "url": "https://www.tianma.cn/",
          "lead": null
        },
        {
          "label": "天马微电子 2027 届校园招聘官方 Moka 门户（在招 134 岗含厦门自动化/电路设计，2026-12-23 实测 HTTP 200）",
          "date": "2026-12-23",
          "sourceKind": "official-portal",
          "url": "https://app.mokahr.com/campus-recruitment/tianma/170490",
          "lead": null
        },
        {
          "label": "厦门大学就业网天马光电子招聘与 T-MAN 培养说明（smcareer.xmu.edu.cn，2026-12-23 复测 HTTP 200）",
          "date": "2026-12-23",
          "sourceKind": "campus-notice",
          "url": "https://smcareer.xmu.edu.cn/info/1008/30945.htm",
          "lead": null
        },
        {
          "label": "高校就业网与平台厦门天马设备/厂务电气/电测暑期实习与倒班面经线索（fzu.edu.cn / ustc.edu.cn / zhipin / nowcoder）",
          "date": "2026-12-23",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "fzu.edu.cn / ustc.edu.cn / zhipin 翔安专项暑期 2 个月、日薪补贴及色觉体检细则线索（待 2027 春季暑期公告核实）"
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "sanan-opto",
      "name": "三安光电（厦门/泉州）",
      "fullName": "三安光电股份有限公司（厦门总部 / 厦门三安集成 / 泉州三安半导体）",
      "city": "厦门/泉州",
      "districts": [
        "厦门市思明区吕岭路 / 翔安火炬园（三安光电总部与三安集成）",
        "泉州市南安市石井镇（泉州芯谷·泉州三安半导体基地）"
      ],
      "track": "半导体/光电与精密制造",
      "companyType": "A股上市民企（SH 600703 · 全球 LED 芯片龙头及化合物半导体/碳化硅平台）",
      "coreProducts": [
        "LED 外延片与高端发光芯片",
        "碳化硅（SiC）/ 氮化镓（GaN）功率芯片",
        "射频前端与光通讯化合物半导体芯片",
        "车规级 Mini/Micro LED 芯片"
      ],
      "researchedAt": "2026-11-24",
      "lastTrackedAt": "2026-12-21",
      "recruitStatus2027": "watch",
      "trackingNote": "2026-12-21 巡检：未找到官方校招门户直链或 2027 暑期实习公告，公开线索以社招为主（如 2026-12-03 厦门/泉州三安集成设备工程师社招，要求 2 年以上经验）；long-or-senior / autumn-watch 维持，现有来源保持 unverified-lead 不升级。",
      "trackingLogs": [
        {
          "date": "2026-12-21",
          "status": "watch",
          "summary": "公开搜索未见官方校招门户直链与面向 2028 届的 2027 暑期公告；智联等平台线索为社招/校招混合岗位，2026-12-03 厦门/泉州三安集成社招设备工程师要求 2 年以上经验。无推翻 long-or-senior 判断的证据。"
        }
      ],
      "internshipProfile": {
        "internType": "日常/毕业前顶岗见习 + 秋招提前批直接衔接（较少针对大三的独立暑期专项网申）",
        "summer2MonthOk": "较少独立大三 2 个月暑期网申（以日常/毕业顶岗见习及 7–8 月秋招提前批为主；大三暑期需春季直联 HR 协商）",
        "durationReq": "未见统一 2 个月大三暑期项目要求；公开见习/实习多为 1–3 个月试岗衔接转正或毕业前长期顶岗",
        "weeklyDays": "每周全职出勤 5 天（产线设备/技术员跟岗需配合车间排班）",
        "openWindowRef": "参考 2025/2026：3–5 月春招及省内高校宣讲、7–8 月即启动三安集成/三安光电秋招提前批，日常岗位常年在 Boss 直聘/猎聘滚动",
        "conversionPolicy": "见习/实习期（通常 1–3 个月）经导师带教与考核合格后直接转正留用，享技术与管理双通道晋升",
        "stipendNote": "公开校招及见习简章显示技术员/见习阶段综合约 5,000–6,000 元/月（本科正式工程师约 6,000–10,000 元/月；大三短期暑期日薪未见统一披露，待核实）；泉州园区配免费 4 人间公寓、餐补约 14 元/天及夜班津贴约 24 元/晚",
        "summerFit": "long-or-senior",
        "windowGroup": "autumn-watch",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "中高匹配（跨厦泉双基地规模大、对省内双非工科友好，但需看清产线倒班与校招为主的节奏）",
        "reason": "三安在厦门（光电/三安集成）与泉州南安（三安半导体）均有大规模产线，对厦门理工等福建本地工科本科生接受度高；电气本科生可匹配设备工程、厂务动力电气与芯片测试方向，但大三暑假想提前进需春季主动在双选会或招聘平台联系 HR，不能干等独立暑期网申。"
      },
      "internshipAndRecruit": {
        "channels": [
          "三安光电 / 三安集成官网招聘专栏（sanan-ic.com / zhiye.com）",
          "“三安光电招聘”官方微信公众号",
          "福建高校（厦大/福大/华大等）春秋季宣讲双选会及 Boss 直聘/猎聘“厦门三安”“泉州三安半导体”"
        ],
        "program": "高校管培/技术员见习培养 + 技术/管理双通道晋升（部分基地设实习工龄补贴）",
        "timelineNote": "若瞄准 2027 年暑期实习，建议 2027 年 3–5 月直接在 Boss 直聘或春季校招双选会联系厦门/泉州基地 HR 询问日常短周期实习可能；同时留意 7–8 月即提前开启的三安集成秋招提前批。",
        "benefits": [
          "泉州园区免费花园式人才公寓（本科 4 人间，上床下桌、空调、洗衣机、独立卫浴，仅摊水电）",
          "自营食堂与工作餐补（泉州园区参考约 14 元/天）及夜班补贴（参考约 24 元/晚）",
          "五险一金、13 薪/年终奖、定期免费体检与厦泉人才落户协助"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "分层级：技术员及产线一线运维多为白夜班两班倒或四班三运转；设备/厂务工程师平时以长白班为主，但因产线 7×24 运转需轮流值班或 On-call",
        "travelLevel": "实习与工作均在厦门或泉州厂区内，极少出差",
        "certNote": "半导体产线多数设备与测试岗位需穿无尘服进入洁净室；厂务强电方向考取电工证或熟悉高压安全规程会加分。"
      },
      "matchedRoles": [
        {
          "roleId": "fab-equip",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立大三暑期工程师 JD · 参照 2025/2026 校招设备工程师及自动化设备技术员见习简章折算",
          "officialTitles": [
            "设备工程师（参照校招初级岗折算）",
            "半导体设备 / 自动化机台技术员实习生（厦门/泉州基地）"
          ],
          "internTasks": "在洁净室跟学 MOCVD、光刻、刻蚀、镀膜或封装等化合物半导体产线机台的日常点检、预防性保养（TPM/PM）、报警日志整理与异常辅助排查，配合工程师统计设备稼动率（Uptime）。",
          "responsibilities": [
            "协助开展半导体制造机台的日常巡检、预防性保养（PM）与备品备件记录",
            "在导师带领下跟进机台电气/传感器/气动小故障排查与恢复验证",
            "协助整理设备操作规程（SOP）、点检表单与产线稼动率改善数据"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】能看懂半导体产线机台基础强弱电与控制信号图纸"
            },
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【校招折算底线】具备扎实的电路分析、电工学与自动控制基础"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【校招折算底线】动手意愿强、抗压，能适应穿无尘服进洁净室跟班"
            },
            {
              "name": "设备点检保养（PM）与 OEE 改善",
              "category": "产线设备运维",
              "level": "must",
              "detail": "【校招折算底线】理解设备点检保养（TPM/PM）、SOP 与安全锁止意识"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【实习加分】熟悉 PLC 控制逻辑或自动化机台数控基础在设备科很加分"
            },
            {
              "name": "机械识图与气动液压基础",
              "category": "产线设备运维",
              "level": "plus",
              "detail": "【实习加分】懂基础机械传动、真空与气动阀门元件更易上手机台维护"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【实习加分】能规范协助撰写设备保养记录与异常复盘档案"
            }
          ],
          "interviewFocus": [
            "高频考察：是否接受洁净室无尘服环境、产线轮班/On-call 及厦泉基地长期稳定工作",
            "问在校电工/机械拆装、实验室项目经历与遇到机台突发报警时的排查思路"
          ],
          "shiftWork": "技术员多涉及两班倒；工程师长白班为主但需轮流值班或 On-call",
          "travelLevel": "极少出差"
        },
        {
          "roleId": "equip-elec",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立大三暑期实习 JD · 参照 2025/2026 校招厂务/动力电气工程师初级岗折算",
          "officialTitles": [
            "厂务电气 / 动力工程师（参照校招初级岗折算）",
            "洁净厂房供配电运维技术岗"
          ],
          "internTasks": "协助厂务动力部门监控高耗能芯片厂区的高低压供配电系统、变压器、UPS 应急电源、防雷接地及机电自控设施运行数据，参与日常巡检台账与节能降耗资料整理。",
          "responsibilities": [
            "协助监控厂区高低压变配电系统、UPS 不间断电源及洁净室动力照明运行状态",
            "参与配电房日常安全巡检、运行参数记录与隐患排查",
            "协助整理厂务机电系统扩建改造图纸与节能统计资料"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【校招折算底线】电气工程及其自动化核心对口：扎实的电路与供配电基础"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】能读懂厂务高低压一次/二次配电接线图"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】熟悉断路器、变压器、开关柜及强电安全操作规范"
            },
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "plus",
              "detail": "【实习加分】懂高压配电倒闸、UPS 备电切换与继电保护原理非常加分"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【实习加分】会用 AutoCAD 查阅与修改厂务动力配电图纸"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【实习加分】严谨细心，能规范整理配电巡检台账与安全记录"
            }
          ],
          "interviewFocus": [
            "强电对口问答：高低压供配电基础、UPS 作用与电气安全防触电规程",
            "看重责任心、安全红线意识与对值班排班的配合度"
          ],
          "shiftWork": "工程规划偏白班；运行保障需配合 24h 值班或轮流值守",
          "travelLevel": "极少出差"
        },
        {
          "roleId": "ee-test",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立大三暑期本科实习 JD · 参照 2025/2026 校招光电/半导体测试岗及测试技术员简章折算",
          "officialTitles": [
            "电性能 / 可靠性测试工程师（参照校招折算）",
            "芯片测试 / 品质技术员实习生（化合物半导体方向）"
          ],
          "internTasks": "协助完成 LED 或 SiC/GaN 芯片的光电性能表征、电性测试机台辅助操作、实验室失效分析（FA）数据记录及出货品质统计报表整理。",
          "responsibilities": [
            "协助开展芯片电性参数测试、可靠性验证及测试夹具日常维护",
            "准确记录测试曲线与实验数据，整理异常批次统计文档",
            "配合工程师维护测试机台程序及作业指导文件"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【校招折算底线】理解半导体器件伏安特性、功率器件基本参数与模电基础"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "must",
              "detail": "【校招折算底线】熟练操作万用表、示波器等电测仪器辅助定位测试治具异常"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【校招折算底线】细致耐心，能规范记录海量测试数据与撰写试验记录"
            },
            {
              "name": "C 语言与自动化脚本基础",
              "category": "软件与脚本",
              "level": "plus",
              "detail": "【实习加分】会用 Python/Excel 或脚本批量清洗芯片测试数据更优"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【实习加分】能看懂英文测试机台界面与半导体器件 Datasheet"
            }
          ],
          "interviewFocus": [
            "考察对半导体/电性测试仪器的熟悉度、数据严谨性与实验室实操经历",
            "确认是否适应无尘室环境及测试产线节奏"
          ],
          "shiftWork": "实验室研发测试偏白班；产线品质/芯片测试技术员多涉及两班倒",
          "travelLevel": "极少出差"
        }
      ],
      "prosAndCons": {
        "pros": [
          "厦门与泉州南安双基地联动，既有 LED 又有前沿碳化硅（SiC）/氮化镓化合物半导体，本地工科生留厦留泉选择面广",
          "泉州基地免费花园式 4 人间公寓 + 餐补 + 宿舍配套齐全，实习/入职生活成本低",
          "对省内双非本科接纳度高，厂务电气与设备工程方向专业对口度直接"
        ],
        "watchouts": [
          "较少设独立大三 2 个月暑期网申批次，主要靠日常滚动见习或 7–8 月秋招提前批，大三暑期必须春季主动联系 HR",
          "洁净室穿无尘服及产线轮班/On-call 是常态，投递前需核清属研发测试白班还是产线运维岗位"
        ]
      },
      "sources": [
        {
          "label": "三安光电官方招聘与厦门/泉州南安基地校招简章线索（sanan-e.com / zhaopin / liepin）",
          "date": "2026-11-24",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "sanan-e.com / zhaopin / liepin 厦门思明/翔安与泉州南安分基地招聘线索（待补直链）"
        },
        {
          "label": "高校就业网三安光电工艺设备、厂务动力及测试工程师要求与福利线索（fjnu.edu.cn / xmut.edu.cn / nowcoder）",
          "date": "2026-11-24",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "fjnu.edu.cn / xmut.edu.cn / nowcoder 校招与见习宿舍补贴线索（待补直链）"
        }
      ],
      "cities": [
        "厦门",
        "泉州"
      ]
    },
    {
      "id": "uscxm",
      "name": "联芯集成电路",
      "fullName": "联芯集成电路制造（厦门）有限公司",
      "city": "厦门",
      "districts": [
        "厦门市翔安区翔安西路（火炬高新区翔安产业区 12 英寸晶圆制造基地）"
      ],
      "track": "半导体/光电与精密制造",
      "companyType": "台资/外资全资 12 英寸晶圆代工大厂（UMC 联华电子子公司）",
      "coreProducts": [
        "12 英寸集成电路晶圆代工",
        "40nm / 28nm / 22nm 先进逻辑制程",
        "高压 BCD 电源管理与车规级芯片代工"
      ],
      "researchedAt": "2026-11-24",
      "lastTrackedAt": "2026-12-23",
      "recruitStatus2027": "open-campus",
      "trackingNote": "2026-12-23 巡检：官网简历投递与薪酬福利子页（dlyResume.asp / compensations.asp）HTTP 200 正常，主通道维持直投 Jobs@uscxm.com 面向 2027 届设备/制造课长/工艺岗；面向 2028 届的 2027 年 4 周暑期项目暨提前批尚未启动，预计 2027 年 4–5 月开放。",
      "trackingLogs": [
        {
          "date": "2026-12-23",
          "status": "open-campus",
          "summary": "实测联芯官网（uscxm.com/Chinese/Careers/dlyResume.asp 与 compensations.asp）及华中大往期暑期参考页均 HTTP 200（官网挂接的 xmrc.com.cn 职缺外链本次 SSL 握手超时）。确认当前仍为 2027 届校招直投 Jobs@uscxm.com 周期（本科招设备工程师、制造课长），面向 2028 届的 4 周暑期实习项目暂未开启，2027 年 4 月底起重点复查「联芯英才」公众号与 Jobs@uscxm.com 格式公告。"
        }
      ],
      "internshipProfile": {
        "internType": "官方「暑期实习生项目暨校招提前批」+ 资深工程师 1 对 1 带教",
        "summer2MonthOk": "支持暑期专项实习（官方暑期实习暨提前批通常为 7 月下旬–8 月下旬约 4 周；如需拉满 2 个月可在面试时协商日常实习衔接）",
        "durationReq": "官方暑期实习项目为期约 4 周（7 月下旬–8 月下旬，要求全程参与）；常规日常长期实习通常要求 3–6 个月",
        "weeklyDays": "每周全职出勤 5 天（暑期项目全程集中到岗）",
        "openWindowRef": "参考 2025/2026：每年 5 月前后启动暑期实习暨校招提前批（邮箱 Jobs@uscxm.com），10 月全面开启正式秋季校招",
        "conversionPolicy": "转正通道极明确：资深工程师 1 对 1 带教，暑期项目表现优异者可直接获发「秋招直通卡」（优先录用/提前锁定正式 Offer）",
        "stipendNote": "官方暑期简章注明提供「丰厚实习津贴」（具体本科实习日薪未见公开统一数值，待核实；参考厦门校招本科生综合月薪约 7.5K–12K/月含津贴，配空调独卫公寓、餐补与免费班车）",
        "summerFit": "short-4w",
        "windowGroup": "may-early",
        "evidenceStatus": "historical-verified"
      },
      "fitForXmut": {
        "level": "重点关注（翔安 12 寸晶圆基地；4 周暑期项目配秋招直通卡，设备本科暑期直投待当期核实）",
        "reason": "翔安本地 12 寸晶圆代工大厂，5 月前后的官方暑期项目时间约 4 周并可衔接秋招直通卡；但 2025 年公开暑期项目公告主要列出工艺整合/工艺/良率方向，设备工程（EE）与厂务本科暑期是否单开名额需在当期公告确认，建议同时做好耐受洁净室与倒班的预期评估。"
      },
      "internshipAndRecruit": {
        "channels": [
          "官方指定投递邮箱：Jobs@uscxm.com（邮件标题严格按「暑期实习+学校+科系+年级+姓名」格式）",
          "“联芯英才”官方微信公众号（获取每年 5 月暑期实习与 10 月秋招公告）",
          "厦门大学、福州大学、集美大学及厦门理工等省内高校就业网与招聘会"
        ],
        "program": "暑期实习生项目（沉浸式晶圆制造体验 + 1 对 1 导师带教 + 秋招直通卡）",
        "timelineNote": "建议 2027 年 4 月底–5 月紧盯「联芯英才」公众号，按官方格式第一时间发邮件至 Jobs@uscxm.com 抢占暑期实习提前批；如果希望拉长至 2 个月，面试时主动询问能否衔接前后日常实习。",
        "benefits": [
          "暑期实习结业优异直拿「秋招直通卡」提前锁 Offer",
          "配套员工公寓（冷暖空调、24h 热水、干湿分离卫浴、健身房）与用餐补贴",
          "厦门岛内外免费员工班车；转正享六险一金、13 薪/营运奖金及厦门落户人才补贴"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "需重点关注：12 寸晶圆厂 7×24 小时运转，正式设备工程师（EE）入职初期大概率需经历倒班（如做二休二/四班两运转）或轮流 On-call；厂务部分系统涉值班排班；暑期实习生以白天跟导师学习为主",
        "travelLevel": "实习与工作均在厦门翔安 12 寸晶圆厂内，基本不出差",
        "certNote": "洁净室工作需穿全套无尘服；厂务（Facilities）极度强调 EHS 与高压配电安全红线，面试时安全意识必须拉满。"
      },
      "matchedRoles": [
        {
          "roleId": "fab-equip",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "参照 2025/2026 设备工程师（EE）校招及 4 周暑期项目公告折算（2025 暑期公告列工艺整合/工艺/良率，设备本科暑期单独 JD 待核实）",
          "officialTitles": [
            "设备工程师实习生（EE · 暑期提前批）",
            "12 寸晶圆制造设备工程实习生（薄膜 / 刻蚀 / 光刻 / 扩散段）"
          ],
          "internTasks": "在资深设备工程师 1 对 1 带领下穿无尘服进入 12 寸洁净室，沉浸式学习晶圆制造全流程与精密机台构造，协助开展机台日常点检、PM 保养跟学、Alarm 报警记录梳理与 OEE 稼动率数据统计。",
          "responsibilities": [
            "跟学 12 寸晶圆前道制程精密机台的日常点检、预防性保养（PM）与安全操作规范",
            "协助整理机台报警代码（Troubleshooting）日志、备件清单及工程改进资料",
            "参与暑期项目课题汇报，冲击秋招设备工程师直通 Offer"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【实习底线】扎实的电路、电子技术与自动控制工科基础"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【实习底线】能看懂精密机电设备的电气控制与传感器信号回路"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】动手意愿强、极度抗压，明确接受无尘服环境与未来产线倒班节奏"
            },
            {
              "name": "设备点检保养（PM）与 OEE 改善",
              "category": "产线设备运维",
              "level": "must",
              "detail": "【实习底线】理解设备点检 PM、标准作业程序（SOP）及晶圆厂安全红线"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】台资背景晶圆厂，能读懂英文设备界面、英文 SOP 与部分英文测评"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【实习加分】在校有 PLC 编程或电气控制实战项目经历在 EE 面试很加分"
            },
            {
              "name": "机械识图与气动液压基础",
              "category": "产线设备运维",
              "level": "plus",
              "detail": "【实习加分】懂机械拆装、真空泵或气动控制原理上手更快"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【实习加分】能条理清晰完成暑期项目总结 PPT 与结业答辩"
            }
          ],
          "interviewFocus": [
            "几乎必问：对进洁净室穿无尘服、长时间站立及转正后倒班/On-call 强度的接受度（最怕干半年离职）",
            "英文考察：台企基因使部分岗位含性格测试（M10 等）+ 英文测试或简短英文自我介绍",
            "情景题：当遇到完全没见过的新机台报警时怎么办？（安全第一 → 查 SOP → 请教导师，严禁盲目动设备）"
          ],
          "shiftWork": "暑期实习以跟白班导师为主；转正后一线 EE 前期大概率涉及倒班（做二休二/四班两运转）或轮流 On-call",
          "travelLevel": "极少出差"
        },
        {
          "roleId": "equip-elec",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "暑期实习公告偏向晶圆制造/设备大类 · 厂务电力细则参照 2025/2026 联芯校招厂务（Facilities）初级岗折算",
          "officialTitles": [
            "厂务电力 / 电气工程师（Facilities · 参照校招折算）",
            "晶圆厂动力配电系统运维工程岗"
          ],
          "internTasks": "协助厂务电力团队监控 12 寸晶圆厂极高可靠度要求的供配电系统（变电站、高低压配电柜、UPS 与应急发电系统），学习电力运行参数巡检、EHS 电气安全管控及突发电力波动应急预案。",
          "responsibilities": [
            "协助监控晶圆厂高低压供配电网络、变压器、UPS 及洁净室动力电源运行状态",
            "跟学厂务电力系统巡检、预防性试验与倒闸安全作业流程",
            "协助整理厂务电力台账、节能改善数据及扩建图纸核对"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【校招折算底线】电气工程及其自动化核心对口：扎实的电路与电力系统基础"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】能读懂厂务高低压一次/二次配电系统图"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】熟悉高低压开关柜、断路器、UPS 与基础继保常识"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【校招折算底线】安全红线意识拉满，具备水电气突发异常冷静排查逻辑"
            },
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "plus",
              "detail": "【实习加分】掌握晶圆厂双电源切换、UPS 备电与继电保护整定基础极加分"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【实习加分】会用 AutoCAD 查阅或修订厂务配电施工图纸"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【实习加分】能阅读进口高低压设备英文技术说明书与监控界面"
            }
          ],
          "interviewFocus": [
            "厂务红线题：半导体厂一秒断电损失巨大，如何看待强电操作安全规范与应急响应？",
            "专业基础：电气专业课（供配电/电机/继保）掌握程度与校园动手项目",
            "考察稳定性与对厂务 24h 值班排班制度的理解"
          ],
          "shiftWork": "部分厂务系统偏行政班，但动力供电保障存在白夜班轮流值守或节假日值班（面试需确认）",
          "travelLevel": "极少出差"
        }
      ],
      "prosAndCons": {
        "pros": [
          "12 寸晶圆制造大厂 EE 与厂务方向专业对口度高，且晶圆厂制程与设备运维经历具备较强的行业复用性",
          "官方设有明确暑期实习生项目（5 月投递，7–8 月约 4 周），若评估通过可获「秋招直通卡」，是了解半导体大厂的重要窗口",
          "翔安基地配套独卫空调公寓、餐补与班车，校招转正薪酬在厦门制造类本科岗中具备竞争力（约 7.5K–12K/月）"
        ],
        "watchouts": [
          "官方暑期项目默认周期约 4 周（1 个月），若想按学校要求凑满 2 个月，需要在投递或面试时主动沟通衔接日常实习",
          "晶圆厂 7×24 运转且带台企管理基因，正式设备岗前期大概率需倒班（做二休二/四班两运转）并可能考性格测试与英文，抗压和耐受无尘服是硬门槛"
        ]
      },
      "sources": [
        {
          "label": "联芯集成电路官网「简历投递」与邮箱格式说明（uscxm.com/Chinese/Careers/dlyResume.asp，2026-12-23 实测 HTTP 200）",
          "date": "2026-12-23",
          "sourceKind": "official-portal",
          "url": "https://www.uscxm.com/Chinese/Careers/dlyResume.asp",
          "lead": null
        },
        {
          "label": "联芯集成电路官网「薪酬福利」与公寓班车说明（uscxm.com/Chinese/Careers/compensations.asp，2026-12-23 实测 HTTP 200）",
          "date": "2026-12-23",
          "sourceKind": "official-portal",
          "url": "https://www.uscxm.com/Chinese/Careers/compensations.asp",
          "lead": null
        },
        {
          "label": "华中科技大学就业网联芯 2025 年暑期实习项目暨提前批公告（job.hust.edu.cn，2026-12-23 复测 HTTP 200）",
          "date": "2026-12-23",
          "sourceKind": "intern-notice",
          "url": "https://job.hust.edu.cn/zpinfo3/2280264.htm",
          "lead": null
        },
        {
          "label": "高校就业网与招聘平台联芯 2027 届设备工程师（EE）/厂务岗位及暑期日薪讨论线索（fzu.edu.cn / xmu.edu.cn / jobui）",
          "date": "2026-12-23",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "fzu.edu.cn / xmu.edu.cn 2027 届设备岗校招参照与本科暑期实习日薪/名额待 2027-05 公告核实线索"
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "silan-xiamen",
      "name": "士兰集科 / 士兰明镓",
      "fullName": "厦门士兰集科微电子有限公司 / 厦门士兰明镓化合物半导体有限公司（士兰半导体制造事业总部·厦门制造中心）",
      "city": "厦门",
      "districts": [
        "厦门市海沧区兰英路 89 号 / 99 号（士兰微电子厦门制造中心：12 吋线士兰集科、化合物/SiC 线士兰明镓、8 吋 SiC 线士兰集宏）"
      ],
      "track": "半导体/光电与精密制造",
      "companyType": "A股上市 IDM 半导体大厂子公司（SH 600460 杭州士兰微电子 × 厦门半导体投资集团合资）",
      "coreProducts": [
        "12 英寸特色工艺功率器件与 MEMS 传感器晶圆制造（士兰集科）",
        "化合物半导体、高端 LED 与第三代半导体 SiC 芯片（士兰明镓）",
        "8 英寸 SiC 功率器件芯片生产线（士兰集宏）"
      ],
      "researchedAt": "2026-11-25",
      "lastTrackedAt": "2026-12-22",
      "recruitStatus2027": "open-campus",
      "trackingNote": "2026-12-22 巡检：2027 届校招在招（设备工程师厦门海沧、本科、电气/自动化、英语四级及以上；简章载设备工程师本科 80 人、测试设备工程师 8 人），官方校招网申系统可达；未见面向 2028 届的 2027 暑期独立 JD，long-or-senior / autumn-watch 维持。",
      "trackingLogs": [
        {
          "date": "2026-12-22",
          "status": "open-campus",
          "summary": "智联「2027届-设备工程师」在招（7 天前更新），哈工大就业网校招简章载设备工程师本科 80 人、测试设备工程师 8 人；来源 HEAD 检查厦大管理学院就业网与官方校招网申 silanslw.zhiye.com 均 200，厦大嘉庚生产实习生页 403（疑似反爬，待浏览器复查，未判失效）。"
        }
      ],
      "internshipProfile": {
        "internType": "秋招/春招正式校招为主 + 产线「生产实习生」及毕业前实习留用通道（暂未见独立大三 2 个月研发暑期统招网申）",
        "summer2MonthOk": "较少独立大三 2 个月研发暑期网申；士兰明镓在本地高校招收「生产实习生」（需穿无尘服且白夜两班倒），大三暑期工程岗须春季直联 HR 协商",
        "durationReq": "常规实习多倾向毕业前留用或 3 个月以上衔接转正；士兰明镓生产实习生按产线班次排期，未见面向大三的统一 8 周夏令营",
        "weeklyDays": "工程研发与校招岗平时全职 5 天（一线 EE 需轮值/倒班）；产线生产实习生公开简章明确 8:00–20:00 / 20:00–8:00 两班倒、月休 4–6 天",
        "openWindowRef": "参考 2025/2026：每年 9–10 月启动秋季校园招聘（厦大等高校线下宣讲，投递邮箱 fenglinlin@silanic.com.cn），12 月及春季面向省内院校开展生产实习生与春招补录",
        "conversionPolicy": "产线实习生提供实习证明，毕业取得学位且考核合格可按岗位需求转正留用；校招提供人才 IDP 培养体系与多轨晋升通道",
        "stipendNote": "招聘平台公开信息显示工程/制造类实习津贴参考约 3,000–6,000 元/月（大三短期暑期日薪未见官方统一披露，待核实）；校招本科设备工程师月薪公开列 9,500–10,499 元/月，配免费 2–3 人间宿舍（空调/独卫/热水器/宽带）与餐补",
        "summerFit": "long-or-senior",
        "windowGroup": "autumn-watch",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "中高匹配（海沧功率半导体与第三代半导体集群，本科设备岗容量大但须区分“生产实习生”与“设备工程师”）",
        "reason": "士兰厦门制造中心校招中，本科设备工程师（80 人）与测试设备工程师（8 人）明确招收电气工程及其自动化、自动化及测控专业，且对福建本地工科院校友好；但大三暑假目前缺乏独立 8 周研发实习项目，已公开的实习生公告偏 12 小时两班倒产线“生产实习生”，投递前必须看清岗位层级与倒班强度。"
      },
      "internshipAndRecruit": {
        "channels": [
          "士兰半导体制造事业总部官方网申平台（silanslw.zhiye.com）",
          "官方校园招聘指定邮箱：fenglinlin@silanic.com.cn（简章注明投递需附成绩单与英语四六级）",
          "厦门大学、厦大嘉庚学院等本地高校就业网及“士兰微招聘”微信公众号"
        ],
        "program": "人才 IDP 培养培训体系 + 专业技能提升培训 + 产线实习留用考核通道",
        "timelineNote": "建议 2027 年 3–5 月关注本地高校招聘网或联系厦门制造中心 HR（0592-3773999 转 85056）确认是否有白班工程类日常实习；若目标正式设备/测试设备岗，务必在 2027 年 9–10 月备齐成绩单与四六级冲刺秋招。",
        "benefits": [
          "提供免费 2–3 人间员工宿舍（空调、独立卫生间、热水器、免费宽带）",
          "海沧厂区自建自营餐厅与工作餐补、通讯补贴及佳节福利（约 2,000–3,000 元/年）",
          "五险一金、年度免费体检、厂区健身房/篮球场/羽毛球场及厦门海沧重点产业人才补贴（符合条件可享上浮政策）"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "需重点关注：士兰明镓「生产实习生」简章明确白班 8:00–20:00、夜班 20:00–8:00 两班倒且月休 4–6 天；正式设备工程师因晶圆厂 24 小时运转亦多需倒班或轮流值班；测试开发/厂务规划相对偏白班",
        "travelLevel": "实习与工作均集中在厦门海沧区兰英路制造基地，极少出差",
        "certNote": "需穿戴全套无尘服进入洁净室；校招投递简章明确要求附上成绩单和英语四六级证书，厂务强电方向持电工证或熟悉高压安全规程更稳妥。"
      },
      "matchedRoles": [
        {
          "roleId": "fab-equip",
          "jdSourceType": "real-intern-jd",
          "jdSourceLabel": "真实实习简章为「士兰明镓生产实习生（产线高精设备操作，mee.xujc.com）」；工程级「设备工程师（80人）」参照 2026 届士兰集科校招简章折算",
          "officialTitles": [
            "生产实习生（士兰明镓 · 芯片制程与高精设备操作真实实习 JD）",
            "设备工程师（士兰集科 · 参照校招本科 80 人需求折算）"
          ],
          "internTasks": "生产实习生在海沧无尘车间承担芯片制造高精机台操作、生产异常记录与数据分析；设备工程师方向则负责 12 吋或 SiC 产线光刻/刻蚀/薄膜/外延机台的日常点检（PM）、故障排查、装机调试与 SOP 编写。",
          "responsibilities": [
            "协助开展半导体制造高精机台的日常运行监控、预防性点检（PM）与异常处理",
            "记录机台报警日志、生产异常数据及备件消耗，提升设备 Uptime 与 OEE",
            "配合工程师参与新机台装机验收、电气/气动回路调试及作业指导书（SOP）整理"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【实习/校招底线】具备扎实的电路分析、电子技术与自动控制工科基础"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】能看懂半导体精密机台控制柜图纸与传感器接线逻辑"
            },
            {
              "name": "设备点检保养（PM）与 OEE 改善",
              "category": "产线设备运维",
              "level": "must",
              "detail": "【实习底线】理解设备点检保养（PM）、异常处理流程与洁净室 SOP 红线"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】抗压踏实，明确适应穿无尘服、两班倒（12 小时制）或产线值班节奏"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【实习加分】熟悉 PLC 控制逻辑或工业自动化机电控制项目在设备岗面试加分"
            },
            {
              "name": "机械识图与气动液压基础",
              "category": "产线设备运维",
              "level": "plus",
              "detail": "【实习加分】了解机械传动、真空系统与气动阀门控制上手更快"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【校招明确项】简章要求投递附四六级，能读懂进口机台英文界面与手册"
            }
          ],
          "interviewFocus": [
            "硬核核对：是否接受无尘车间全套无尘服及 12 小时白夜两班倒/设备科轮班制度",
            "硬件与资料门槛：本科成绩单、四六级成绩（官方邮箱投递必附项）",
            "排故与动手：在校电工/机械实践经历及面对机台报警时的安全排查步骤"
          ],
          "shiftWork": "生产实习生明确两班倒（8:00–20:00 / 20:00–8:00，月休 4–6 天）；正式设备工程师通常涉及轮班或 On-call",
          "travelLevel": "极少出差"
        },
        {
          "roleId": "ee-test",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立大三暑期测试实习 JD · 参照 2026 届士兰集科校招「测试设备工程师（8人）/ 测试工艺工程师（11人）」折算",
          "officialTitles": [
            "测试设备工程师（参照校招本科岗折算）",
            "测试工艺工程师 / ATE 芯片测试工程师（参照校招折算）"
          ],
          "internTasks": "协助维护功率器件与 MEMS 芯片的 CP 中测及 FT 成品测试设备（ATE/探针台/分选机），参与测试负载板与治具硬件调试，操作示波器排查信号异常并统计良率数据。",
          "responsibilities": [
            "协助开展芯片测试机台、探针台与分选机的日常点检、硬件维护及治具调试",
            "配合工程师分析测试异常（Test Fail）与产线良率波动，协助定位器件或测试板问题",
            "整理芯片电性测试数据、规格书参考曲线及测试设备作业规范"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【校招折算底线】熟悉模拟/数字电路及功率器件（MOSFET/IGBT/SiC）基本电性"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "must",
              "detail": "【校招折算底线】熟练使用示波器、万用表等电测仪器调试测试硬件与治具信号"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【校招折算底线】细致严谨，能规范整理测试良率报表与硬件故障记录"
            },
            {
              "name": "C 语言与自动化脚本基础",
              "category": "软件与脚本",
              "level": "plus",
              "detail": "【实习加分】会用 C/C++ 或脚本工具处理 ATE 测试数据或编写简易测试程序极加分"
            },
            {
              "name": "功率分析仪与电子负载",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【实习加分】了解大功率器件测试中的电参数测量与开尔文四线制接线常识"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【实习加分】能看懂英文芯片 Datasheet 与进口测试机台技术手册"
            }
          ],
          "interviewFocus": [
            "专业基础：功率半导体器件开关特性、模电运放电路与测试夹具干扰排查",
            "工具能力：示波器实测经历与 C 语言/数据处理脚本基础",
            "考察对测试产线跟线验证及洁净室环境的配合度"
          ],
          "shiftWork": "测试工艺/开发偏白班跟产；测试设备维护视产线需求可能涉及轮班或值班",
          "travelLevel": "极少出差"
        },
        {
          "roleId": "equip-elec",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立大三暑期厂务实习 JD · 参照厦门制造中心厂务电气/动力系统运维需求折算",
          "officialTitles": [
            "厂务电气 / 动力系统维护工程师（参照校招及社招同类岗折算）",
            "洁净室供配电及自控设施运维岗"
          ],
          "internTasks": "协助厂务工程团队巡检 12 吋与 SiC 晶圆厂的高低压供配电室、UPS 不间断电源、动力设备及自控监测点，整理配电图纸、巡检台账与 EHS 安全记录。",
          "responsibilities": [
            "协助巡检晶圆制造厂房高低压供配电柜、变压器及 UPS 备用电源运行状态",
            "跟学厂务机电设备预防性维保与供配电突发异常应急处理规范",
            "协助整理厂务电气一次/二次系统图纸及能耗统计台账"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【校招折算底线】电气工程及其自动化核心对口：扎实的电路与电力系统基础"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】能读懂工业厂房高低压配电系统图与二次控制回路"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】掌握断路器、接触器、配电柜器件常识与强电安全规程"
            },
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "plus",
              "detail": "【实习加分】熟悉双电源自动切换（ATS）、UPS 与继电保护基础极加分"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【实习加分】会用 AutoCAD 查阅或修订厂务配电施工图纸"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【实习加分】具备高压安全红线意识与冷静的故障隔离思路"
            }
          ],
          "interviewFocus": [
            "强电基础：三相供配电、UPS 作用及高压停送电安全防护意识",
            "稳定性考察：对海沧厂区长期发展及厂务值班排班的接受度"
          ],
          "shiftWork": "工程技术偏白班，动力供电运行保障涉及轮流值班",
          "travelLevel": "极少出差"
        }
      ],
      "prosAndCons": {
        "pros": [
          "海沧本地集齐 12 吋功率/MEMS 线（士兰集科）、化合物线（士兰明镓）与 8 吋 SiC 线（士兰集宏），本科设备工程师校招需求体量大（单季 80+8 人），电气/自动化专业直接对口",
          "校招公开本科设备岗月薪 9.5K–10.5K 起，免费提供 2–3 人间独卫空调宿舍与自营餐厅餐补，还可叠加厦门/海沧重点产业人才补贴",
          "与厦大、厦大嘉庚学院等本地高校互动频繁，对省内理工本科生的简历与沟通门槛相对务实"
        ],
        "watchouts": [
          "目前未见面向大三的 8 周研发暑期夏令营；已发布的「生产实习生」属于 12 小时白夜两班倒、月休 4–6 天的产线操作跟班，含金量与作息预期需与设备工程师岗位严格区分",
          "官方校招简章明确要求投递附本科成绩单和英语四六级，大三期间成绩单和四六级过线不能掉以轻心"
        ]
      },
      "sources": [
        {
          "label": "厦门大学管理学院就业网：厦门士兰集科（含厦门制造中心）2026 届秋招简章与岗位薪资表（smcareer.xmu.edu.cn）",
          "date": "2026-11-25",
          "sourceKind": "campus-notice",
          "url": "https://smcareer.xmu.edu.cn/info/1008/26795.htm",
          "lead": null
        },
        {
          "label": "厦大嘉庚学院机电学院：厦门士兰明镓生产实习生招聘与两班倒排班公告（mee.xujc.com）",
          "date": "2026-11-25",
          "sourceKind": "intern-notice",
          "url": "https://mee.xujc.com/2025/1224/c2715a164227/page.htm",
          "lead": null
        },
        {
          "label": "士兰半导体制造事业总部官方校招网申系统（silanslw.zhiye.com）",
          "date": "2026-11-25",
          "sourceKind": "official-portal",
          "url": "https://silanslw.zhiye.com/campus/detail?jobAdId=642e8bfb-d101-4162-ad21-0063c3c5acea",
          "lead": null
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "jomoo",
      "name": "九牧集团（智能工厂）",
      "fullName": "九牧厨卫股份有限公司 / 九牧集团（泉州南安总部及 5G 智能灯塔工厂群）",
      "city": "泉州",
      "districts": [
        "泉州市南安市南安经济开发区九牧工业园 / 仑苍镇（5G 智能马桶黑灯工厂与高端数智灯塔工厂群）",
        "注：软件/硬件产品研发部分岗位设于厦门，制造类生产技术、电气设计与工厂设备岗位集中于泉州南安"
      ],
      "track": "高端装备与智能制造",
      "companyType": "全球卫浴与智能制造领军民企（5G 零碳灯塔工厂 / 绿色黑灯工厂标杆）",
      "coreProducts": [
        "智能马桶与全屋数智卫浴系统",
        "5G 智能灯塔工厂与黑灯工厂自动化产线（施釉/装配机器人工作站）",
        "智牧机器人与智能硬件电控平台"
      ],
      "researchedAt": "2026-11-25",
      "lastTrackedAt": "2026-12-22",
      "recruitStatus2027": "open-campus",
      "trackingNote": "2026-12-22 巡检：2027 届「百川生」校招在招，公开线索以销售/区域管培为主，未见南安电气设计/生产技术方向 2027 届新公告及面向 2028 届的 2027 暑期独立 JD；long-or-senior / autumn-watch 维持，2027 年 3–4 月春招季复查制造类岗位。",
      "trackingLogs": [
        {
          "date": "2026-12-22",
          "status": "open-campus",
          "summary": "2027 届百川生校招在招（公开线索以销售管培为主，培训地厦门总部）；来源 HEAD 检查 NCSS 电气设计百川生页 200，厦大嘉庚两页 403、东华大学 2027 届全球校招页超时，均待浏览器复查，未直接标失效。"
        }
      ],
      "internshipProfile": {
        "internType": "「百川计划（百川生）」校园招聘为主 + 局部合作院校订单班/产教融合顶岗实习（较少独立大三 8 周暑期夏令营统招）",
        "summer2MonthOk": "较少独立大三 2 个月暑期统招网申；主要通过 3 月春招、9 月秋招（百川生）及高校实习基地切入，大三暑期须春季联系南安工厂 HR 或走校友内推协商",
        "durationReq": "未见统一 8 周大三暑期项目公告；常规工厂自动化/技术类实习一般希望持续 2–3 个月以上或直接衔接毕业定岗",
        "weeklyDays": "全职标准工时（每周 5 天，南安智能工厂现场技改与设备调试需配合车间生产节拍）",
        "openWindowRef": "参考 2025/2026：3 月春季补录及 9 月全面开启全球校园招聘（「百川计划」含制造类·生产技术电气方向与电气设计百川生），Moka 校招门户长期承接投递",
        "conversionPolicy": "「百川生」入职后由产业赋能教育中心开展集训与轮岗培养；合作院校实习或日常实习表现优异者可在毕业前后通过内部考核转正签约",
        "stipendNote": "国家大学生就业服务平台（NCSS）公开「电气设计百川生」本科校招参考月薪 6,500–7,500 元/月（大三短期暑期实习日薪未见官方统一披露，待核实）；入职南安工厂区域本科生提供标双员工公寓及南安-泉州-厦门周末免费班车",
        "summerFit": "long-or-senior",
        "windowGroup": "autumn-watch",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "中高匹配（泉州南安 5G 智能工厂标杆，PLC 与工厂电气设计极度对口，但更偏校招与春季直联）",
        "reason": "九牧在泉州南安拥有多座 5G 自动化灯塔工厂，且在 NCSS 明确招募「电气设计百川生」与「生产技术（电气/自动化）」本科生，实操覆盖西门子 PLC、EPLAN/CAD、变频伺服与工业机器人产线运维；因较少单开大三 2 个月暑期网申，建议泉州生源或关注 PLC 方向的同学在 2027 年 3 月春招季主动对接 HR 或通过本地校友内推争取暑期进厂机会。"
      },
      "internshipAndRecruit": {
        "channels": [
          "九牧集团官方 Moka 校园招聘系统（app.mokahr.com/campus-recruitment/jomoo）",
          "“九牧招聘”官方微信公众号及国家大学生就业服务平台（ncss.cn）",
          "厦大嘉庚学院、东华大学等高校宣讲会及 Boss 直聘/智联（搜“九牧厨卫 南安 电气/设备”）"
        ],
        "program": "“百川计划”人才培养体系 + 产业赋能教育中心专业/管理双通道培训",
        "timelineNote": "2027 年 3–4 月留意九牧春季校园招聘公告与福建本地高校宣讲，带电路/PLC 课设作品尝试协商南安基地暑期跟岗；2027 年 9 月秋招黄金期可直接冲刺「电气设计百川生」或「生产技术（电气/自动化）」校招岗。",
        "benefits": [
          "入职南安工厂区域提供本科生标准双人间员工公寓（配空调、独立卫浴、热水器，拎包入住）",
          "每周末提供往返南安、泉州、厦门三地的免费接驳班车，兼顾泉厦双城通勤",
          "福利食堂、节日礼金、员工互助医疗/意外险、文体协会及泉州/南安高校人才安居补贴"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "工厂自动化/电气设计岗以常白班为主，但产线出现紧急电气故障、产线技改或设备联调时需深入车间现场配合加班或应急响应",
        "travelLevel": "工作集中在泉州南安各智能制造园区（研发电子类部分在厦门），极少跨省出差",
        "certNote": "重车间现场实操与电气安全规范；若能在校补齐 AutoCAD/EPLAN 制图与西门子 PLC 基础（官方 JD 明确优先项），竞争优势明显。"
      },
      "matchedRoles": [
        {
          "roleId": "plc-debug",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立大三暑期 PLC 实习 JD · 参照 2025/2026 九牧校招「生产技术（电气/自动化）」及南安智造产线自动化工程师要求折算",
          "officialTitles": [
            "生产技术（电气 / 自动化方向 · 参照校招折算）",
            "PLC 编程与非标自动化设备调试工程师（南安灯塔工厂）"
          ],
          "internTasks": "协助灯塔工厂自动化工程师开展非标产线与机器人工作站的 PLC 控制逻辑编写（西门子 S7-1200/1500 等）、HMI 界面维护、伺服变频参数核对及厂内产线技改联调。",
          "responsibilities": [
            "协助参与智能卫浴自动化产线及非标设备的 PLC 程序编写、备份与信号联调",
            "配合调试伺服电机、变频器、传感器及工业总线通信（Modbus / Profinet 等）",
            "跟进车间产线升级改造现场调试，快速记录并协同解决自动化控制异常"
          ],
          "skills": [
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【校招折算底线】官方岗位明确优先与核心要求：掌握西门子/三菱 PLC 基础与程序逻辑"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】能读懂非标自动化设备电柜图纸与传感器/执行器接线图"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【校招折算底线】具备现场设备电气异常排查能力，能适应智造车间现场节奏"
            },
            {
              "name": "变频器与电机调试",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【实习加分】熟悉伺服驱动、变频器参数整定及电机控制原理在灯塔工厂产线很实用"
            },
            {
              "name": "HMI 触摸屏与组态软件",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【实习加分】会做基础 HMI 人机界面组态与报警页面方便参与产线调试"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【实习加分】了解 Modbus/Profinet 等工业现场总线与仪表通信调试"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【实习加分】规范整理程序备份、调试台账与技改验收文档"
            }
          ],
          "interviewFocus": [
            "工控实操题：PLC 自锁/互锁/报警逻辑、传感器 NPN/PNP 接线及常见通讯故障排查思路",
            "项目与抗压：是否做过课程设计/实训项目，以及对深入南安智能工厂车间的意愿"
          ],
          "shiftWork": "自动化与技改岗偏白班为主，产线大修或设备联调阶段需配合现场加班",
          "travelLevel": "极少出差（集中在南安各园区）"
        },
        {
          "roleId": "equip-elec",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立大三暑期电气设计实习 JD · 参照国家大学生就业服务平台「九牧电气设计百川生」真实校招 JD 折算",
          "officialTitles": [
            "电气设计百川生（NCSS 真实校招 JD，6.5–7.5K/月，南安）",
            "生产技术（电气工程方向 · 参照校招折算）"
          ],
          "internTasks": "前期深入工厂参与电气设备及控制系统巡检维护，协助完成局部电气改造图纸整理（AutoCAD/EPLAN）、元器件选型核对、设备电气台账编制及现场电气异常协同支持。",
          "responsibilities": [
            "前期参与南安工厂电气设备、控制系统的日常巡检、维护与故障排查基础工作",
            "协助开展电气改造、产线升级项目的电气图纸整理、BOM 清单核对与现场实施",
            "跨部门对接生产与设备团队，记录设备运行数据并编制标准化电气技术文档"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【校招 JD 底线】本科电气工程/自动化专业对口，对电气参数与电路原理敏感"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招 JD 底线】能读懂并整理工厂自动化设备及配电控制回路原理图"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招 JD 底线】熟悉传感器、变频器、断路器、接触器等常见低压电器规格"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招明确优先项】熟练使用 AutoCAD（或 EPLAN）绘制与修订电气图纸"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【校招明确优先项】JD 明确写出「掌握 CAD、PLC 基础者优先」"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【校招 JD 要求】协助完成电气台账、程序备份与技术文档编制"
            }
          ],
          "interviewFocus": [
            "真实 JD 高频点：CAD 画图熟练度、PLC 基础认知及低压电工安全规范",
            "沟通与下沉意愿：NCSS JD 明确强调跨部门对接生产/设备团队与吃苦耐劳踏实成长"
          ],
          "shiftWork": "以白班现场及工程办公为主，技改上线期间配合车间排期",
          "travelLevel": "极少出差"
        },
        {
          "roleId": "fab-equip",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立大三暑期设备运维实习 JD · 参照九牧灯塔工厂设施运维及智能产线设备管理要求折算",
          "officialTitles": [
            "自动化产线设备运维工程师（南安灯塔工厂 · 参照校/社招折算）",
            "生产设备管理与点检技术岗"
          ],
          "internTasks": "协助跟进智能工厂机械臂、施釉/装配自动化工作站及动力辅助设施的日常点检、预防性保养（PM）、运行数据统计与故障台账归档。",
          "responsibilities": [
            "协助执行灯塔工厂自动化设备及动力管网的日常巡检、预防性维保（PM）",
            "协助整理设备故障停机日志、备品备件记录及 OEE 运行分析数据",
            "配合设备工程师落实传感器、气动/液压元件及执行机构的小故障排查"
          ],
          "skills": [
            {
              "name": "设备点检保养（PM）与 OEE 改善",
              "category": "产线设备运维",
              "level": "must",
              "detail": "【校招折算底线】理解设备点检保养制度、设备台账及故障停机数据分析"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】能看懂产线设备强弱电供电与安全互锁回路"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【校招折算底线】具备快速排查现场传感器、继电器及执行器异常的条理性"
            },
            {
              "name": "机械识图与气动液压基础",
              "category": "产线设备运维",
              "level": "plus",
              "detail": "【实习加分】熟悉气动电磁阀、气缸及机械传动结构维护更易上手黑灯工厂机台"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【实习加分】熟悉厂区车间配电箱开关、保护器与安全接地规范"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【实习加分】规范编写设备点检 SOP 与故障复盘记录"
            }
          ],
          "interviewFocus": [
            "设备运维思维：如何平衡产线不停机生产与预防性保养（PM）",
            "对工业机器人/黑灯工厂自动化设备的兴趣及长期扎根泉州南安制造园区的稳定性"
          ],
          "shiftWork": "工程管理偏白班，部分连续生产工段或黑灯产线值守需配合排班/值班",
          "travelLevel": "极少出差"
        }
      ],
      "prosAndCons": {
        "pros": [
          "泉州南安本地数智制造标杆（5G 智能灯塔工厂/黑灯工厂），「电气设计百川生」与「生产技术（电气）」直接考察 CAD + PLC，与设备电气/PLC 调试职业探索高度同频",
          "南安工厂区入职本科生配标双公寓，且周末提供南安—泉州—厦门三地免费班车，厦门就读/泉州安居衔接成本低",
          "产业赋能教育中心培养体系成熟，从产线电气巡检→PLC 调试→产线技改路径清晰"
        ],
        "watchouts": [
          "公开渠道以 3 月春招、9 月秋招「百川生」及合作院校订单班为主，缺乏面向大三的 8 周暑期夏令营统一网申，想在大三暑假进厂须春季主动对接 HR 或通过本地校友内推",
          "校招起薪（NCSS 电气设计百川生 6.5–7.5K/月）在民营大厂中属稳健型，且工厂自动化岗需要下车间盯现场联调"
        ]
      },
      "sources": [
        {
          "label": "国家大学生就业服务平台（NCSS）：九牧厨卫「电气设计百川生」南安校招岗位职责与薪资要求（ncss.cn）",
          "date": "2026-11-25",
          "sourceKind": "campus-notice",
          "url": "https://www.ncss.cn/student/jobs/9GJTZH8W5mrCr4J7qu83Uo/detail.html",
          "lead": null
        },
        {
          "label": "厦大嘉庚学院就业网：九牧集团 2026 校招岗位、南安公寓与厦泉南安周末班车说明（career.xujc.com）",
          "date": "2026-11-25",
          "sourceKind": "campus-notice",
          "url": "https://career.xujc.com/2025/0905/c3959a161608/page.htm",
          "lead": null
        },
        {
          "label": "厦大嘉庚学院就业网：九牧集团春招制造类「生产技术（电子/电气/机械/工艺）」岗位目录（career.xujc.com）",
          "date": "2026-11-25",
          "sourceKind": "campus-notice",
          "url": "https://career.xujc.com/2025/0314/c3959a158688/page.htm",
          "lead": null
        },
        {
          "label": "东华大学就业网：九牧集团 2027 届全球校园招聘公告及 Moka 网申入口（ejob.dhu.edu.cn）",
          "date": "2026-11-25",
          "sourceKind": "campus-notice",
          "url": "https://ejob.dhu.edu.cn/pros_wjdc/s/cms/DongHua/single/2026/09/29/26092916002192136603",
          "lead": null
        }
      ],
      "cities": [
        "泉州"
      ]
    },
    {
      "id": "ttm-quanzhou",
      "name": "铁拓机械",
      "fullName": "福建省铁拓机械股份有限公司",
      "city": "泉州",
      "districts": [
        "泉州市洛江区河市镇洛江区智能装备产业园 1 号（北交所上市总部与研发制造基地）"
      ],
      "track": "高端装备与智能制造",
      "companyType": "北交所上市民企（BJ 873706 / 920706 · 国家级制造业单项冠军 / 专精特新“小巨人”）",
      "coreProducts": [
        "沥青混合料搅拌设备",
        "沥青厂拌热再生与环保智能装备",
        "成套筑养路装备电气控制系统（PLC/HMI/冗余控制架构）"
      ],
      "researchedAt": "2026-11-26",
      "lastTrackedAt": "2026-12-22",
      "recruitStatus2027": "watch",
      "trackingNote": "2026-12-22 巡检：在招电气工程师为社招岗（泉州洛江、本科、3–5 年经验，含电气原理图/PLC+HMI 编程/装配调试），未见校招或 2027 暑期实习公告；negotiable / rolling 维持，2027 年 3–4 月直联协商，官网 JD 线索保持 unverified-lead。",
      "trackingLogs": [
        {
          "date": "2026-12-22",
          "status": "watch",
          "summary": "智联在招电气工程师 2 人（12 天前更新，3–5 年经验）属社招；来源 HEAD 检查泉州师范学院就业网 200，仰恩大学两页 403 待浏览器复查。无 2027 暑期公告。"
        }
      ],
      "internshipProfile": {
        "internType": "高校实践教学基地顶岗实习 + 常年官网/招聘平台直投（未见大规模独立大三 8 周暑期夏令营统一网申，需春季邮件或校企直联协商）",
        "summer2MonthOk": "未见统一大三 8 周暑期项目公告；依托本地高校实践教学基地与研发三部/车间常规招录，大三暑期能否 8 周进厂须 2027 年 3–4 月发送简历至 tietuo@fjttm.com 或致电 HR 协商",
        "durationReq": "未见统一 8 周硬性公告；机械/电气工程类顶岗与日常实习一般希望持续 2–3 个月以上以便完整跟学电柜装配与厂内联调周期",
        "weeklyDays": "全职标准工时（研发技术类参考为周末双休，车间生产装配与出厂调试期间需配合项目进度；具体实习出勤天数待投递确认）",
        "openWindowRef": "参考 2025/2026：官网招聘栏目与 51job/大泉州人才网常年接收简历，11 月积极参与泉州「送岗引才进校园」及本地高校访企拓岗对接，春季 3–4 月适合主动沟通暑期跟岗",
        "conversionPolicy": "设有新员工成长（培训）计划与在岗导师带教机制；实习及顶岗表现优异者经考核后具备转正留用通道",
        "stipendNote": "实习生具体日薪/补贴标准未见官网统一披露（待核实）；泉州同类装备制造企业本科研发/电气校招月薪参考约 4,500–8,000 元（一薪一议），配套职工食堂、宿舍/住房支持、五险一金及图书室/健身房等文体设施",
        "summerFit": "negotiable",
        "windowGroup": "rolling",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "高匹配（泉州洛江同城对照南方路机的硬核 PLC/电控样本，对福建应用型工科生务实友好）",
        "reason": "与南方路机同处泉州洛江智能装备区、同为上市筑养路装备龙头，且均以西门子等主流 PLC 与 HMI 人机界面为核心电控架构。研发三部电气工程师职责直接覆盖原理图绘制、PLC/HMI 编程与车间运行调试，非常契合补齐工控实操的电气本科生；建议 2027 年春季与南方路机打包直联试探泉州暑期实习。"
      },
      "internshipAndRecruit": {
        "channels": [
          "铁拓机械官网“人力资源 - 职位招聘 / 简历投递”专栏（fjttm.com）",
          "官方招聘投递邮箱直投：tietuo@fjttm.com（咨询电话：0595-22688000）",
          "前程无忧（51job）、大泉州人才网及泉州本地高校“送岗引才”双选会"
        ],
        "program": "新员工成长（培训）计划 + 高校实践教学基地联合培养 + 在岗导师带教",
        "timelineNote": "切勿等待独立暑期网申链接：建议 2027 年 3–4 月带原理图/PLC 课设作品发邮件至 tietuo@fjttm.com 咨询研发三部或工艺调试实习名额；秋季 10–11 月关注泉州高校“送岗引才”双选会及本地校友推荐。",
        "benefits": [
          "内部设有职工食堂，提供工作餐与住宿/宿舍支持（具体实习住宿政策按到岗核实）",
          "研发/职能岗位常规周末双休、五险一金、带薪假期与全勤/加班补贴",
          "厂区配套图书室、篮球场、健身房等设施，留泉州可叠加泉州制造业工科生安居政策"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "无流水线两班倒；研发电气设计岗以常白班周末双休为主，厂内整机调试与装配指导阶段需按项目节点深入车间配合",
        "travelLevel": "电气设计实习以泉州洛江基地及厂内车间联调为主；售后工程师/调试方向涉及国内外工地现场出差",
        "certNote": "不强制实习前持证，但研发三部要求能用 AutoCAD 与 SolidWorks/Inventor 看图绘图，并遵守成套装备低压/动力配电安全规范。"
      },
      "matchedRoles": [
        {
          "roleId": "equip-elec",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立暑期实习 JD · 参照铁拓机械官网研发三部「电气工程师」招聘职责与要求折算",
          "officialTitles": [
            "电气工程师（研发三部 · 参照官网 JD 折算）",
            "成套装备电控设计与装配指导岗"
          ],
          "internTasks": "协助研发三部工程师绘制沥青搅拌与再生装备的电气原理图、接线图与控制面板图，整理配电柜元器件选型清单，并跟学用 CAD/SolidWorks 核对电控箱安装结构与车间装配核线。",
          "responsibilities": [
            "协助开展成套设备电气控制系统方案的整理、优化与技术规范编制",
            "协助绘制与校对产品电气原理图、端子接线图及操作控制面板图",
            "配合指导车间电气生产装配与通电前检查，整理设计变更与技术文档"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【官网 JD 折算底线】能读懂成套装备主回路、动力配电与控制面板接线原理图"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【官网 JD 明确要求】官方任职要求第一条点名熟练使用 AutoCAD 绘制电气图纸"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【官网 JD 折算底线】熟悉搅拌站控制柜常见断路器、接触器、热继电器及保护器件"
            },
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【校招折算底线】全日制本科电气自动化/控制工程专业核心电路与控制基础"
            },
            {
              "name": "SolidWorks 机械识图基础",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【官网 JD 明确加分/要求】研发三部 JD 明确提及 Inventor/SolidWorks 等三维软件配合电控柜布局"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【实习加分】了解西门子等主流 PLC 基础有助于与研发三部程序编写无缝协同"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【官网 JD 要求】协助编制电气控制系统规范与出厂技术说明文档"
            }
          ],
          "interviewFocus": [
            "制图与识图基本功：AutoCAD 画电气原理图熟练度，以及对 SolidWorks/三维电柜布局图的基本认知",
            "踏实度与泉州留任意愿：是否了解工程机械成套车间环境，有无电机控制/电气课设经历"
          ],
          "shiftWork": "常白班周末双休（车间装配联调节点按项目协调）",
          "travelLevel": "实习期以泉州洛江基地研发与厂内装配为主"
        },
        {
          "roleId": "plc-debug",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立暑期实习 JD · 参照官网「电气工程师」PLC/HMI 编写职责及仰恩访企座谈需求折算",
          "officialTitles": [
            "PLC 与 HMI 控制工程师（参照官网电气工程师职责拆解）",
            "成套装备自动化联调实习生"
          ],
          "internTasks": "协助工程师完成沥青搅拌与再生设备的 PLC 控制逻辑（如配料、燃烧联锁与冗余机箱信号）及 HMI 人机界面编写备份，参与厂内设备通电运行调试并记录联调异常。",
          "responsibilities": [
            "协助编写与调试设备 PLC 控制程序及 HMI 触摸屏人机交互界面",
            "配合研发与装配团队完成厂内成套装备运行调试、信号点检及联锁验证",
            "协助分析现场与客户反馈的电控运行问题并跟进参数优化记录"
          ],
          "skills": [
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【官网 JD 折算底线】研发三部职责明确包含 PLC 程序编写与运行调试"
            },
            {
              "name": "HMI 触摸屏与组态软件",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【官网 JD 折算底线】官网明确列出负责「PLC 程序及 HMI 程序编写」"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】能对照图纸快速核对控制柜 I/O 点表与外部传感器接线"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【仰恩访企实证】座谈明确提出对电气控制、设备调试与运维检修排故能力的要求"
            },
            {
              "name": "变频器与电机调试",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【实习加分】熟悉搅拌/输送皮带三相异步电机与变频调速参数设置"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【实习加分】了解工业现场称重仪表、温控器与 PLC 之间的串口/总线通信"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【实习加分】熟悉控制柜继电器、传感器与电源模块接线规格"
            }
          ],
          "interviewFocus": [
            "对比南方路机看 PLC/HMI 落地：重点考察启停互锁、报警复位、HMI 变量绑定等基础工控思维",
            "设备调试耐心：能否接受在厂内大型机械装配区对着电控柜查线测信号"
          ],
          "shiftWork": "无流水线倒班（整机出厂联调阶段配合调试节点）",
          "travelLevel": "实习期厂内联调为主（转正后配合售后疑难处理偶有出差）"
        },
        {
          "roleId": "tech-support",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立暑期实习 JD · 参照铁拓机械官网客服部「售后工程师」JD 折算",
          "officialTitles": [
            "售后工程师（客服部 · 参照官网 JD 折算）",
            "设备安装调试与现场技术支持岗"
          ],
          "internTasks": "在泉州基地跟学成套筑养路设备出厂调试与常见电控故障排查，协助售后团队整理用户保养培训资料、服务工单日志及远程技术答疑支持。",
          "responsibilities": [
            "跟学新装设备的安装调试流程及客户操作与日常安全保养培训要点",
            "协助提供基础技术答疑与设备电气维修保养文档整理",
            "按规范协助汇总与提交服务工作汇报、设备服务日志及常见故障案例"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】能独立读懂成套设备控制图纸定位故障分支"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网 JD 折算底线】售后需在一线快速诊断设备电气/运行异常并给出安全排查办法"
            },
            {
              "name": "客户沟通与现场抗压",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网 JD 折算底线】负责现场用户培训与技术答疑，需沟通稳健且抗压"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网 JD 明确要求】按时向服务经理及工程部提交服务工作汇报、服务日志"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【实习加分】会通过 PLC 在线监控与 HMI 报警记录定位控制逻辑卡点"
            },
            {
              "name": "变频器与电机调试",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【实习加分】了解现场电机过载保护与变频器报障复位流程"
            },
            {
              "name": "机械识图与气动液压基础",
              "category": "产线设备运维",
              "level": "plus",
              "detail": "【实习加分】售后岗位属机电综合服务，懂气路阀件与机械传动更易上手"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【官网 JD 拓展项】官网售后岗位涵盖海外“一带一路”市场支持，基础英文看图读手册加分"
            }
          ],
          "interviewFocus": [
            "出差意愿核查：官网明确工作地点覆盖国内及国外，转正走售后必须能接受高频项目现场出差",
            "服务日志习惯与机电综合排查思路（断电安全排查、万用表测量与客户沟通分寸）"
          ],
          "shiftWork": "无流水线倒班（跟项目现场工期与调试节奏弹性作息）",
          "travelLevel": "实习期基地学习为主；转正后国内及海外项目高频出差"
        }
      ],
      "prosAndCons": {
        "pros": [
          "与南方路机同城（泉州洛江）形成「泉州高端装备 PLC/电控双子星」，均是北交所/主板上市实体，实习看重实操不唯 985/211 门槛",
          "研发三部明确覆盖原理图绘制 + PLC + HMI 全链路，官网对 AutoCAD 与 SolidWorks/Inventor 的要求具体可提前练",
          "无流水线两班倒，科研/研发技术岗普遍周末双休且配有厂区食堂与住宿支持"
        ],
        "watchouts": [
          "未设统一的大三 8 周暑期夏令营网申窗口，需 2027 年春季通过官网邮箱（tietuo@fjttm.com）或泉州本地高校渠道主动直联询问",
          "售后工程师方向转正后国内及海外出差频率高，大三投递时建议先明确瞄准「研发三部电气/PLC」还是「客服部售后」"
        ]
      },
      "sources": [
        {
          "label": "仰恩大学新闻网：电气工程与自动化学院走访铁拓机械开展调研座谈（含电气控制/调试/运维需求与实习机制，news.yeu.edu.cn）",
          "date": "2026-11-26",
          "sourceKind": "campus-notice",
          "url": "https://news.yeu.edu.cn/2026/1123/c705a59661/page.htm",
          "lead": null
        },
        {
          "label": "仰恩大学官网：工程技术学院与福建铁拓机械股份有限公司共建实践教学基地（www.yeu.edu.cn）",
          "date": "2026-11-26",
          "sourceKind": "campus-notice",
          "url": "https://www.yeu.edu.cn/2022/0706/c781a23256/page.htm",
          "lead": null
        },
        {
          "label": "泉州师范学院就业网：泉州市“送岗引才进校园”暨 2026 届招聘会企业名录（jy.qztc.edu.cn）",
          "date": "2026-11-26",
          "sourceKind": "campus-notice",
          "url": "https://jy.qztc.edu.cn/news/view?aid=449892&tag=xwkd",
          "lead": null
        },
        {
          "label": "铁拓机械官网（fjttm.com）研发三部电气工程师、售后工程师 JD 及 tietuo@fjttm.com 投递线索",
          "date": "2026-11-26",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "fjttm.com 官网职位招聘栏目与 51job/大泉州人才网电气/售后工程师描述（因官网 TLS 握手受限未置直链）"
        }
      ],
      "cities": [
        "泉州"
      ]
    },
    {
      "id": "intretech",
      "name": "盈趣科技",
      "fullName": "厦门盈趣科技股份有限公司（含智能制造/自动化子公司厦门攸信等）",
      "city": "厦门",
      "districts": [
        "厦门市海沧区东孚西路 100 号（盈趣科技创新产业园总部）",
        "注：自动化产线、工业软件与测试系统研发部分由海沧/厦门旗下子公司厦门攸信信息技术等承接"
      ],
      "track": "高端装备与智能制造",
      "companyType": "A股上市民企（SZ 002925 · 国家级智能制造标杆 / UDM 模式智能控制与消费电子大厂）",
      "coreProducts": [
        "智能控制部件与创新消费电子产品",
        "汽车电子与健康环境智能硬件",
        "自主研发 ITTS 自动化测试系统与 UDM 智能制造产线装备"
      ],
      "researchedAt": "2026-11-26",
      "lastTrackedAt": "2026-12-22",
      "recruitStatus2027": "watch",
      "trackingNote": "2026-12-22 巡检：官方招聘门户 talent.intretech.com 可达，未见 2027 届校招专批或面向 2028 届的 2027 暑期独立 JD，在招以社招与 PM 管培生校招为主；need-3m / rolling 维持，2027 年 3–4 月经厦理工校企通道直联，日常实习线索保持 unverified-lead。",
      "trackingLogs": [
        {
          "date": "2026-12-22",
          "status": "watch",
          "summary": "官方门户、官网双百计划页、厦理工 2027 届双选会页 HEAD 均 200；公开搜索未见暑期专批，在招以资深电控/自动化设备装配电工等社招与 PM 管培生为主。"
        }
      ],
      "internshipProfile": {
        "internType": "常态化日常实习（助理/研发/测试类）+ 厦门理工深度产教融合实践基地与“双百计划”校招（暂未见统一独立「大三 8 周暑期夏令营」品牌批）",
        "summer2MonthOk": "有日常实习渠道，但公开招聘普遍偏好每周出勤 4–5 天、连续实习 3–6 个月以上；大三仅做 8 周暑期须借助海沧技术岗 HR 直聊或厦门理工实践教学基地通道提前协商",
        "durationReq": "第三方平台日常实习要求多为连续 3–6 个月以上；8 周短周期灵活性低于科华/宏发，建议春季提前沟通确认",
        "weeklyDays": "日常实习一般要求每周至少出勤 4–5 天（暑期可全职出勤更具竞争力）",
        "openWindowRef": "参考 2025/2026：3–5 月春招及日常实习释放较集中、9–11 月秋招频繁进校（2026 年 11 月已参加厦门理工光电学院 2027 届秋招双选会），talent.intretech.com 常年开放",
        "conversionPolicy": "实行一对一导师（Buddy）带教与专业/管理双通道培养；实习及校企实训表现优异者毕业季具备优先转正留用机会",
        "stipendNote": "公开平台职能及辅助类日常实习日薪参考约 150–200 元/天（研发/测试/自动化类按学历与出勤面议，待核实）；海沧园区提供免费工作餐、运动馆/咖啡厅配套，符合条件人员协调宿舍并享六险一金与 20–50 万免息购房借款（转正后骨干）",
        "summerFit": "need-3m",
        "windowGroup": "rolling",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "高匹配（厦门理工“实践教学基地”+“双百计划”深度合作名企，测试与自动化极具主场优势）",
        "reason": "盈趣科技海沧产业园与厦门理工学院共建实践教学基地、研究生联合培养基地并曾推出面向理工校友的“双百计划”，且 2026 年 11 月刚进校厦门理工 2027 届双选会。公司自研 ITTS 自动化测试系统与自动化产线装备极其贴合“产品测试”与“自动化调试”方向；唯一需注意是日常实习偏重 3–6 个月连贯周期，建议 2027 年春尽早对接理工校友或校企通道谈妥暑期排期。"
      },
      "internshipAndRecruit": {
        "channels": [
          "盈趣科技官方招聘网站（https://talent.intretech.com/）",
          "“盈趣科技招聘”官方微信公众号及厦门理工学院校内专场/双选会",
          "Boss 直聘 / 前程无忧 / 猎聘搜“厦门盈趣科技”及子公司“厦门攸信信息技术”"
        ],
        "program": "一对一导师带教（Buddy 制）+ 厦门理工实践教学基地联合培养 + 双通道发展",
        "timelineNote": "2027 年 3–4 月重点关注 talent.intretech.com 与校内专场/Boss 直聊（可同时搜厦门攸信），主动亮出厦门理工背景并说明暑期可全勤时间，争取把 3 个月偏好谈成「暑期 8 周+秋季/线上延展」。",
        "benefits": [
          "海沧创新产业园提供免费工作餐（或餐补），园内配有空中花园、运动馆、跑步道与咖啡厅",
          "面向符合条件员工协调宿舍、提供六险一金与协助办理厦门落户及人才住房",
          "转正核心骨干享有 20–50 万元无息购房借款、项目奖金与股权激励"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "研发测试与自动化工程岗以常白班为主（无传统晶圆厂两班倒），产线测试设备上线或客户急单交付期会有阶段性加班",
        "travelLevel": "以厦门海沧创新产业园研发中心及本地车间联调为主，少长期外派（部分海外智造基地支持外派或出差属自愿/岗位特定）",
        "certNote": "不强制电工证；但测试岗重视示波器/万用表/安规实操，自动化岗重视 C#/Python 上位机或 PLC 联调代码能力。"
      },
      "matchedRoles": [
        {
          "roleId": "ee-test",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见统一暑期实习专批 JD · 参照盈趣科技硬件测试/产品验证（EVT/DVT）及 ITTS 测试系统岗位折算",
          "officialTitles": [
            "硬件测试工程师 / 测试实习生（参照校/社招折算）",
            "产品验证与可靠性测试助理工程师（海沧）"
          ],
          "internTasks": "协助海沧技术中心或产品验证团队对智能控制部件、消费电子或汽车电子样机执行 EVT/DVT 功能性能测试、电源与板级电气指标采集、安规/环境可靠性试验跟进及测试报告编写。",
          "responsibilities": [
            "协助编写与执行硬件产品功能、电气性能、温升及可靠性测试用例",
            "操作示波器、万用表、电源与电子负载采集波形数据，辅助复现并定位硬件缺陷",
            "配合 ITTS 自动化测试平台记录试产与量产异常数据，整理标准化验证报告"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【校招折算底线】能分析电子硬件供电、运放采样与控制板基础电路原理"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "must",
              "detail": "【公开 JD 明确要求】熟练使用示波器、万用表、信号发生器等常规电子测试仪器"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】能看懂硬件单板原理图与测试夹具接线接口定义"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【公开 JD 明确要求】规范编写测试大纲、测试用例、测试报告及 Bug 复现说明"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【校招折算底线】具备定位板级或产线试制不良现象的逻辑追踪能力"
            },
            {
              "name": "安规与 EMC 测试基础",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【公开 JD 职责加分】配合产品进行安规、环境可靠性及国内外标准认证测试"
            },
            {
              "name": "C 语言与自动化脚本基础",
              "category": "软件与脚本",
              "level": "plus",
              "detail": "【实习加分】会写基础自动化测试脚本可更好衔接盈趣 ITTS 测试数据平台"
            },
            {
              "name": "测试上位机基础（LabVIEW / C#）",
              "category": "软件与脚本",
              "level": "plus",
              "detail": "【实习加分】了解上位机与仪器通信（VISA/串口）在海沧测试部非常吃香"
            },
            {
              "name": "质量工具与 8D/RCA 分析",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【实习加分】配合 DQE/研发团队推动测试问题闭环解决"
            }
          ],
          "interviewFocus": [
            "硬核实操盘问：示波器测纹波/时序的真实经验、万用表排查短路/虚焊思路，以及硬件测试流程（EVT/DVT/PVT）理解",
            "厦门理工校友共振点：是否有课程设计、实验室或竞赛实测记录，以及暑期可稳定出勤时长"
          ],
          "shiftWork": "常白班为主（试产爬坡验证节点可能阶段性加班）",
          "travelLevel": "极少出差（集中在海沧产业园）"
        },
        {
          "roleId": "plc-debug",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见统一暑期实习专批 JD · 参照盈趣科技及子公司厦门攸信「自动化项目助理/电控调试」要求折算",
          "officialTitles": [
            "自动化项目助理工程师 / 电控调试（含子公司厦门攸信 · 参照折算）",
            "自动化测试系统开发与产线设备调试岗"
          ],
          "internTasks": "协助自动化团队搭建产线自动化测试工装、ITTS 测试设备或非标装配线电控系统，配合调试 PLC 逻辑、C#/Python 测试上位机接口、传感器与运动控制信号并优化测试节拍。",
          "responsibilities": [
            "协助开展非标自动化测试工装及产线设备的电控接线、PLC 程序调试与 IO 点检",
            "协助开发或维护自动化测试上位机脚本（C#/Python）与仪器数据采集接口",
            "配合设备在海沧车间现场试运行、良率数据采集及技术故障排查"
          ],
          "skills": [
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【公开 JD 要求】熟悉 PLC 控制逻辑与非标自动化设备联调"
            },
            {
              "name": "测试上位机基础（LabVIEW / C#）",
              "category": "软件与脚本",
              "level": "must",
              "detail": "【公开 JD 明确要求】ITTS 与自动化测试系统高频考察 C#/上位机及数据采集基础"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】能读懂非标测试治具与产线控制柜电控接线图"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【校招折算底线】能定位传感器、气缸电磁阀或测试通信中断等产线联调异常"
            },
            {
              "name": "C 语言与自动化脚本基础",
              "category": "软件与脚本",
              "level": "plus",
              "detail": "【公开 JD 加分】熟悉 C/C++/Python 等任一编程用于测试逻辑编写加分"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【公开 JD 加分】熟悉工业现场总线与仪器串口通信协议更易切入 ITTS 集成"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【实习加分】会画简单工装电控原理图便于独立承担小型改造"
            },
            {
              "name": "HMI 触摸屏与组态软件",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【实习加分】能搭建工装调试人机交互与报警诊断界面"
            }
          ],
          "interviewFocus": [
            "「软件/上位机 + 工控」交叉特征：盈趣自动化非常看重既懂 PLC/电控又会一点 C#/Python 调测试仪器的复合同学",
            "项目沟通与节奏感：怎么配合机械、软件同事把一套测试治具按期调试上线"
          ],
          "shiftWork": "常白班为主（产线设备导入及交付联调期间配合加班）",
          "travelLevel": "以厦门海沧园区及周边基地为主，出差较少"
        },
        {
          "roleId": "equip-elec",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见统一暑期实习专批 JD · 参照盈趣科技「硬件助理工程师 / 自动化电气助理」岗位折算",
          "officialTitles": [
            "硬件助理工程师 / 电子助理工程师（参照校/社招折算）",
            "自动化设备电气工程师（海沧智造）"
          ],
          "internTasks": "协助工程师完成智能控制部件或自动化测试设备电控系统的原理图校对、元器件规格与 BOM 整理、PCBA 样板焊接辅助测试及设备电气安全核查。",
          "responsibilities": [
            "协助完成设备或智能硬件产品电气原理图、物料 BOM 清单整理与器件选型查核",
            "协助开展样机电源与接口电路基础调试、工装线束核对及文档归档",
            "配合工艺与测试部门跟踪试产阶段的电气装配或元器件兼容性问题"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】能读懂控制系统电气图或电子硬件功能模块原理图"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】熟悉工业继电器、开关电源、接插件及常见阻容感功率器件参数"
            },
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【校招折算底线】扎实的电路与模拟/数字电子技术基本功"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】会用 AutoCAD 绘制设备接线图与面板布置图"
            },
            {
              "name": "Altium Designer 硬件/PCB 基础",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【硬件助理方向加分】了解 AD 原理图与 PCB 基础有助切入盈趣智能控制板硬件研发"
            },
            {
              "name": "SolidWorks 机械识图基础",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【自动化设备方向加分】能核对测试治具与设备电箱结构空间配合"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【实习加分】会动手上电排查电源轨电压、纹波与信号通断"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【实习加分】严谨记录硬件变更与物料替代评估报告"
            }
          ],
          "interviewFocus": [
            "区分大方向：面试时会区分偏「自动化产线电控（CAD/PLC）」还是偏「智能硬件单板（模数电/PCB）」",
            "对电子器件选型、基本电源电路及焊接/测板动手经历的真实细节"
          ],
          "shiftWork": "常白班为主",
          "travelLevel": "极少出差"
        }
      ],
      "prosAndCons": {
        "pros": [
          "厦门理工学院“实践教学基地 + 双百计划”铁杆校企伙伴，本地工科生认同度极高、校友网络浓厚（2026 年 11 月仍持续进校双选）",
          "同时兼具「电子产品硬件测试（ITTS/EVT-DVT）」与「非标自动化电控（PLC+C#上位机）」两条高成长路径，园区免费工作餐与运动设施一流",
          "对厦门海沧就近通勤友好，日常实习参考日薪 150–200 元/天且无半导体厂 12 小时两班倒"
        ],
        "watchouts": [
          "未设统一的大三 8 周暑期夏令营专批，公开日常实习倾向每周 4–5 天、连续 3–6 个月以上，大三仅能实习 8 周须提前沟通协调",
          "自动化测试系统（ITTS）岗偏重「电气/PLC + 编程（C#/Python）」，纯弱电不碰代码或纯强电不碰仪器都会在筛选时吃亏"
        ]
      },
      "sources": [
        {
          "label": "盈趣科技官方招聘门户（talent.intretech.com）",
          "date": "2026-11-26",
          "sourceKind": "official-portal",
          "url": "https://talent.intretech.com/",
          "lead": null
        },
        {
          "label": "盈趣科技官网资讯：在厦门理工学院推出“双百计划”暨授牌实践教学基地与研究生联合培养基地（www.intretech.com.cn）",
          "date": "2026-11-26",
          "sourceKind": "official-portal",
          "url": "https://www.intretech.com.cn/Ne_d_gci_19_id_149.html",
          "lead": null
        },
        {
          "label": "厦门理工学院官网：光电与通信工程学院 2027 届毕业生秋季双选会（含盈趣科技参会及岗位类型，www.xmut.edu.cn）",
          "date": "2026-11-26",
          "sourceKind": "campus-notice",
          "url": "https://www.xmut.edu.cn/info/1043/17406.htm",
          "lead": null
        },
        {
          "label": "Boss 直聘 / 智联招聘 / 东方财富研报：盈趣科技日常实习生 150–200 元/天、3–6 个月出勤及 ITTS 测试系统描述线索",
          "date": "2026-11-26",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "zhipin.com / zhaopin.com / dfcfw.com 日常实习出勤周期、日薪及硬件测试/自动化电控/ITTS 系统参考线索（待校内双选或直聊核实）"
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "xiamen-ampace",
      "name": "厦门新能安（Ampace）",
      "fullName": "厦门新能安科技有限公司（宁德时代 CATL 与宁德新能源 ATL 合资企业）",
      "city": "厦门",
      "districts": [
        "厦门市同安区洪塘路 600 号（全球总部、测试验证中心及主要研发制造基地）",
        "注：新能安另在广东东莞松山湖设有研发及制造主体，投递时务必勾选厦门同安基地"
      ],
      "track": "电力电子/储能与配电",
      "companyType": "锂电储能与高新动力头部合资企业（CATL × ATL 合资 · 国家级高新技术企业）",
      "coreProducts": [
        "工商业与家庭储能系统（昆仑系列长循环电芯与储能集成方案）",
        "数据中心 UPS/BBU 备电系统与工业级移动电源",
        "高新动力与短途出行锂电池系统（无人机、电动工具、电摩、BMS 与电力电子电源）"
      ],
      "researchedAt": "2026-11-27",
      "lastTrackedAt": "2026-12-24",
      "recruitStatus2027": "open-campus",
      "trackingNote": "2026-12-24 巡检：实测官网校招接口（school.html / recruitType=1）有 41 岗 27 届秋招在招（含本科厂房电气/厂房运维/制程质量/储能交付/AIDC 售前）；官网实习专区（interns.html / recruitType=12）当前在招 0 岗，面向 2028 届的 2027 暑期专项尚未启动。",
      "trackingLogs": [
        {
          "date": "2026-12-24",
          "status": "open-campus",
          "summary": "直查 Dayee 招聘接口：27 届校招（recruitType=1）41 岗持续在招（本科含厂房电气工程师、厂房运维工程师、制程质量工程师、储能交付工程师、AIDC 解决方案售前技术工程师；电源/硬件/系统测试等岗多标硕士及以上）；实习生专区（recruitType=12）当前返回 0 个在招职位，日常招聘（recruitType=2）404 岗仅 1 条非工科传播实习生。need-3m / rolling 维持，2027 年 3–5 月重点复查 interns.html 放岗。"
        }
      ],
      "internshipProfile": {
        "internType": "官网常态化「实习生招聘」入口 + 「“芯”跃计划」/校招转正蓄水池（历史上曾于 6 月前后发布过专项实习生招募令，但未见稳定的独立「大三 8 周暑期夏令营」简章）",
        "summer2MonthOk": "存在日常及暑期前后实习招募入口，但公开岗位普遍偏好每周出勤 3–4 天以上、连续实习 3 个月以上（核心研发/测试岗常与转正评估绑定）；大三仅能到岗 8 周须春季提前直联同安 HR 或通过内推协商",
        "durationReq": "日常及转正导向实习通常要求连续 3 个月以上（部分项目希望 3–6 个月）；能保障暑期全勤+秋季适度衔接者明显占优",
        "weeklyDays": "日常实习一般要求每周出勤 3–4 天以上（暑期可按全职 5 天到岗更受测试/产线部门欢迎）",
        "openWindowRef": "参考 2024–2026：官网 ampace.hotjob.cn 常年挂有实习生入口，曾于 5–6 月集中释放实习招募令；8–9 月正式启动面向大四的全球校招与同安「芯跃计划」（2026 年 9 月已进驻厦大、嘉庚学院等校宣讲）",
        "conversionPolicy": "实行双导师制 + 训战结合（芯跃计划/王牌训练营）；日常及项目实习表现优异并经考核通过，具备衔接秋招提前批或正式 Offer 的转正通道",
        "stipendNote": "第三方平台常规岗位参考日薪约 100–200 元/天（技术测试/研发类实习按学历与出勤面议，待核实）；同级同安基地本科「芯跃计划」校招月薪参考 7,000–9,000 元/月（研发类年包 16–25 W），明确配套免费公寓式单人宿舍、自助食堂与免费穿梭班车",
        "summerFit": "need-3m",
        "windowGroup": "rolling",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "高匹配（同安本地锂电储能巨头，测试、设备与「芯跃计划」储备干部非常契合应用型电气本科生）",
        "reason": "厦门新能安总部就在同安区洪塘路 600 号，且与海辰储能形成同安储能双强对照。与纯研发研发类（部分偏硕士）相比，新能安专门面向本科层面在厦招募「“芯”跃计划」储备干部（设备技术、测试技术、工艺技术、认证体系），并在电源&电子研发/智能制造条线明确招收电气工程及其自动化、电力电子与测控本科生；关键限制是实习周期偏好 3 个月+，建议 2027 年 3–5 月提早对接沟通。"
      },
      "internshipAndRecruit": {
        "channels": [
          "新能安官方招聘门户（https://ampace.hotjob.cn/ 及官网 https://www.ampace.com/join-us）",
          "“Ampace新能安招聘”微信公众号（含校园招聘、实习生招聘与 24h 智能客服）",
          "厦门高校秋季宣讲会（如厦大、厦大嘉庚学院等）及 Boss 直聘/猎聘直聊同安 HR"
        ],
        "program": "双导师制 + 两年成长关注 + 芯跃计划 / Power Up 计划 / 班组建设实战培养",
        "timelineNote": "2027 年 3–5 月重点盯紧 ampace.hotjob.cn 的「实习生招聘」栏目及 Boss 直聘同安测试/设备岗，主动说明电气专业背景与 8 周全勤+秋季衔接意愿；若大三未能成行，2026/2027 年 8–9 月即同步启动次年「芯跃计划」及校招提前批。",
        "benefits": [
          "同安园区提供免费公寓式单人宿舍（条件优越）、夫妻房与员工住房补贴",
          "园区配有自助食堂、免费穿梭班车、篮球馆/羽毛球馆/足球场/健身房/阅览室等高规格生活设施",
          "转正后享五险一金、额外商业保险、项目奖/专利奖/年终奖，并可叠加厦门市新引进本科人才 1 万元生活补贴"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "分岗位：实验室测试与研发电气岗以常白班为主（项目节点或环境可靠性试验期间需配合排班）；智能制造「设备技术/工艺」岗在产线爬坡或停机维护时存在车间现场作业及阶段性倒班可能",
        "travelLevel": "实习期以厦门同安基地为主，基本不出差（客户项目/储能交付岗转正后涉及客户端支持出差）",
        "certNote": "不强制电工证；但涉锂电高压电池包测试与储能系统联调，实验室极度看重电气安全规范（绝缘耐压、防短路与热失控防护意识）。"
      },
      "matchedRoles": [
        {
          "roleId": "ee-test",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见 2026/2027 独立 8 周暑期实习简章 · 参照新能安「“芯”跃计划—测试技术」及「测试工程师/硬件与系统测试/测试能力开发」校社招折算",
          "officialTitles": [
            "“芯”跃计划—测试技术储备干部 / 测试工程师（同安 · 参照折算）",
            "硬件测试 / 系统测试 / 测试能力开发技术员（智能化实验室）"
          ],
          "internTasks": "协助同安测试验证中心或电源&电子研发测试团队搭建储能、微型车或高功率电池包/BMS 测试平台，配合完成充放电性能、高低温环境可靠性、硬件波形与安规认证（AS9100 等）测试，记录试验数据并跟踪测试夹具维护。",
          "responsibilities": [
            "协助开展电芯、电池包、BMS 或逆变/电源系统的电气性能、安全及可靠性测试用例执行",
            "使用示波器、万用表、充放电设备与高低温箱采集试验数据，输出规范测试报告并跟进不良问题闭环",
            "配合实验室开展测试设备日常点检、计量校准、MSA 分析及测试工装夹具优化"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【校招/社招折算底线】扎实的电工电子基础，能分析 BMS 采样与电源供电基本电路"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "must",
              "detail": "【公开 JD 折算底线】熟练操作示波器、万用表等常规仪器抓测驱动、纹波与异常保护波形"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【公开 JD 要求】编制测试标准文档、记录实验原始数据并输出结论清晰的测试报告"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【公开 JD 要求】具备测试异常排查、工装故障定位及闭环改进思维"
            },
            {
              "name": "电池充放电与环境可靠性测试设备",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【行业对口加分】了解锂电充放电测试柜、高低温箱及可靠性试验安全操作红线"
            },
            {
              "name": "安规与 EMC 测试基础",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【认证体系方向加分】了解绝缘耐压、AS9100/储能安全认证与 EMC 测试基础优先"
            },
            {
              "name": "质量工具与 8D/RCA 分析",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【实验室/质量加分】了解 MSA（测量系统分析）或 8D 问题闭环方法更契合测试技术岗"
            },
            {
              "name": "C 语言与自动化脚本基础",
              "category": "软件与脚本",
              "level": "plus",
              "detail": "【测试能力开发加分】会 Python/C 处理海量充放电曲线或配合自动化测试平台非常加分"
            }
          ],
          "interviewFocus": [
            "区分赛道：本科生更易命中「“芯”跃计划—测试技术」与「测试能力开发（实验室设备运维/夹具）」；核心电源/BMS 研发测试对模电与电力电子深度要求更高",
            "实操细节：高校实验中怎么测电源纹波或电池充放电特性？遇到测试数据漂移怎么排查工装和仪器问题？"
          ],
          "shiftWork": "实验室常白班为主（可靠性测试验证周期长时可能轮班巡检或加班）",
          "travelLevel": "极少出差（立足厦门同安实验室）"
        },
        {
          "roleId": "fab-equip",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立暑期实习专批 JD · 参照新能安「“芯”跃计划—设备技术」与「智能设备工程师/厂房运维」校招折算",
          "officialTitles": [
            "“芯”跃计划—设备技术储备干部（同安智能制造 · 参照折算）",
            "智能设备工程师 / 机械设备改善工程师 / 厂房运维工程师"
          ],
          "internTasks": "协助同安智能制造工厂或测试中心跟进锂电自动化产线/测试设备安装调试、进厂验收（FAT/SAT）、日常点检保养（PM）、资产台账更新及停机报警原因统计，参与产线 OEE 提升改善。",
          "responsibilities": [
            "协助跟进自动化产线或实验室测试设备的安装、基础调试、验收记录与台账管理",
            "参与设备日常点检保养（PM）、备品备件统计与常见电气/传感器故障排查跟做",
            "协助统计设备稼动率与 OEE 异常数据，参与编制设备安全操作规程（SOP）"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【公开 JD 折算底线】能读懂自动化产线与设备电控柜一次/二次电气原理图"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【公开 JD 要求】能配合排查设备急停、传感器误触发或电气动作超时等现场问题"
            },
            {
              "name": "设备点检保养（PM）与 OEE 改善",
              "category": "产线设备运维",
              "level": "must",
              "detail": "【“芯”跃计划/设备岗底线】理解设备点检维护流程、预防性保养与 OEE 效率改进概念"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【厂房/设备加分】熟悉车间常用断路器、继电器、开关电源与伺服/变频外围器件"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【智能设备加分】具备西门子/三菱等 PLC 基础，能看懂程序报警点更受制造部青睐"
            },
            {
              "name": "机械识图与气动液压基础",
              "category": "产线设备运维",
              "level": "plus",
              "detail": "【智能制造加分】锂电产线大量使用气动夹具与机械手，懂气路与机械配合很实用"
            }
          ],
          "interviewFocus": [
            "车间适应度与抗压意愿：锂电智能制造节奏极快，面试官必问对产线现场跟班、排查硬故障的态度",
            "对设备运维指标（OEE、MTBF/MTTR）及基础电气/气动安全规范的了解"
          ],
          "shiftWork": "制造产线运转强度高，转正后「设备技术/厂房运维」可能涉及白夜班轮值或车间跟产加班",
          "travelLevel": "极少出差（集中在同安基地）"
        },
        {
          "roleId": "equip-elec",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立暑期实习专批 JD · 参照新能安智能制造「电气设计工程师」、支持类「厂房电气工程师」及电源线束岗折算",
          "officialTitles": [
            "电气设计工程师（智能制造 · 参照校招折算）",
            "厂房电气工程师 / 电气线束工程师 / 储能电气研发"
          ],
          "internTasks": "协助智能制造装备团队或储能/厂房电气部门绘制非标设备电控原理图与接线图、整理高低压元器件选型与 BOM 清单、核对控制柜或电池系统线束接口并协助样机通电检查。",
          "responsibilities": [
            "协助使用 AutoCAD/EPLAN 绘制自动化设备控制柜电气原理图、布局图及线束接线表",
            "协助开展低压开关、继电器、电源及传感器等电气元器件选型资料整理与 BOM 校核",
            "配合完成设备或储能系统电控柜装配跟进、绝缘通断查线及技术文档归档"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【公开 JD 折算底线】熟练识读设备电控原理图或储能/厂房配电系统图"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【公开 JD 要求】掌握低压配电元件选型、控制柜布线与电气安全设计规范"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【公开 JD 明确要求】熟练使用 AutoCAD（或 EPLAN）绘制规范电气图纸与接线图"
            },
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【校招折算底线】具备扎实电路、电力电子及电机拖动基础知识"
            },
            {
              "name": "储能系统架构（BMS / PCS / EMS）",
              "category": "基础理论",
              "level": "plus",
              "detail": "【储能电气方向加分】理解电池簇高压盒（BDU）、BMS 与 PCS 接口架构"
            },
            {
              "name": "电力电子拓扑（整流/斩波/逆变）",
              "category": "基础理论",
              "level": "plus",
              "detail": "【电源研发方向加分】若投递逆变电源/AIDC UPS 方向，需扎实掌握 DC/DC 与逆变拓扑"
            },
            {
              "name": "EPLAN 电气设计软件",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【实习加分】会用 EPLAN 自动生成端子排表与 BOM 清单效率更高"
            }
          ],
          "interviewFocus": [
            "区分两条分支：「智能制造电气设计/厂房电气」偏强电控制柜与 CAD/PLC；「电源/储能电气研发」偏高压 DC/DC、BMS 线束与电力电子",
            "电气制图规范性（选型电流裕量、线径计算、急停安全回路设计意识）"
          ],
          "shiftWork": "研发及电气设计岗以常白班为主（设备交付调试节点需现场配合加班）",
          "travelLevel": "极少出差"
        },
        {
          "roleId": "plc-debug",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立暑期实习专批 JD · 参照新能安智能制造「电气设计/上位机软件开发工程师」及自动化调试方向折算",
          "officialTitles": [
            "电气设计（PLC 控制方向） / 上位机软件开发工程师（参照折算）",
            "产线自动化调试工程师（智能制造体系）"
          ],
          "internTasks": "协助智能制造团队编写或测试锂电自动化设备与测试产线局部 PLC 控制逻辑、核对 I/O 点表与机器人/视觉信号交互、联调串口/Modbus 仪表通信及整理调试异常记录。",
          "responsibilities": [
            "协助核对自动化设备传感器、气缸、伺服电机的 I/O 点表，并调试局部 PLC 控制程序",
            "配合完成测试工装上位机（C#/Python）与 PLC、充放电设备之间的通信接口联调",
            "协助开展新导入设备通电联调、节拍测试及电气控制逻辑文档编写"
          ],
          "skills": [
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【公开 JD 要求】熟悉西门子/三菱等主流 PLC 编程逻辑与产线设备控制联调"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】能对照控制柜图纸排查 PLC 输入输出信号接线与继电器联锁"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【校招折算底线】具备联调信号丢帧、传感器误动作与运动超限的排查能力"
            },
            {
              "name": "测试上位机基础（LabVIEW / C#）",
              "category": "软件与脚本",
              "level": "plus",
              "detail": "【智能制造明确加分】新能安智能制造条线单列上位机开发岗，懂 C#/.NET 或 LabVIEW 极吃香"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【联调加分】熟悉 Modbus/RS485 或电池测试常用的 CAN 通信协议"
            },
            {
              "name": "变频器与电机调试",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【实习加分】会设置变频器或步进/伺服基础参数便于跟线调试"
            },
            {
              "name": "HMI 触摸屏与组态软件",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【实习加分】能协助修改 HMI 设备调试画面与报警诊断页"
            }
          ],
          "interviewFocus": [
            "典型项目逻辑考察：如何编写一个安全互锁/双工位防碰撞流程？遇到通信超时怎么用工具定位？",
            "工控+软件复合度：如果同时会写基础 C#/Python 上位机和看懂 PLC 梯形图，面试竞争力会明显提升"
          ],
          "shiftWork": "以常白班为主（产线新设备上线联调期会有阶段性加班）",
          "travelLevel": "极少出差"
        }
      ],
      "prosAndCons": {
        "pros": [
          "CATL × ATL 合资的同安储能与小动力独角兽，技术底座扎实且校招体系成熟；同安园区提供免费公寓式单人宿舍、自助食堂、班车与高配文体馆",
          "专门设有本科友好通道「“芯”跃计划」（覆盖测试技术、设备技术、工艺、认证体系，月薪参考 7,000–9,000 元），是厦门电气本科生冲刺锂电储能大厂的重要窗口",
          "岗位同时覆盖「测试验证」「产线设备」「电控 PLC」「储能电气」，与海辰储能构成同安区极佳的双样本互参"
        ],
        "watchouts": [
          "公开渠道未见稳定的大三 8 周暑期夏令营专批，日常/项目实习普遍倾向每周 3–4 天以上且连续 3 个月+，大三仅做 8 周须提前直联同安 HR 或靠秋季校招补强",
          "部分电源&电子核心研发岗位学历门槛偏高（硕博占比较高），本科生投递时务必优先对准「测试技术」「设备技术」「电气设计/测试能力开发」等实践型岗位",
          "涉锂电测试安全规范极严、产线设备及智能制造条线节奏较快，面试前需确认具体隶属部门（实验室 vs 制造车间）与排班机制"
        ]
      },
      "sources": [
        {
          "label": "新能安官网「加入我们」招聘入口（www.ampace.com/join-us）",
          "date": "2026-11-27",
          "sourceKind": "official-portal",
          "url": "https://www.ampace.com/join-us",
          "lead": null
        },
        {
          "label": "新能安官方校园与实习招聘网申平台（ampace.hotjob.cn）",
          "date": "2026-12-24",
          "sourceKind": "official-portal",
          "url": "https://ampace.hotjob.cn/",
          "lead": null
        },
        {
          "label": "新能安官网 2027 届校园招聘实时岗位页（ampace.hotjob.cn/SU6619d98e1eb8053acd618afb/pb/school.html，2026-12-24 实测 41 岗在招）",
          "date": "2026-12-24",
          "sourceKind": "campus-notice",
          "url": "https://ampace.hotjob.cn/SU6619d98e1eb8053acd618afb/pb/school.html",
          "lead": null
        },
        {
          "label": "新能安官网实习生招聘专页（ampace.hotjob.cn/SU6619d98e1eb8053acd618afb/pb/interns.html，2026-12-24 实测当前 0 岗）",
          "date": "2026-12-24",
          "sourceKind": "intern-notice",
          "url": "https://ampace.hotjob.cn/SU6619d98e1eb8053acd618afb/pb/interns.html",
          "lead": null
        },
        {
          "label": "厦门大学管理学院职业发展中心：厦门新能安科技有限公司 2027 校园招聘简章（smcareer.xmu.edu.cn，含全品类岗位及同安福利）",
          "date": "2026-11-27",
          "sourceKind": "campus-notice",
          "url": "https://smcareer.xmu.edu.cn/info/1008/30595.htm",
          "lead": null
        },
        {
          "label": "厦门大学嘉庚学院实习与就业服务中心：新能安 2027 届校园招聘简章（career.xujc.com，含同安洪塘路600号、芯跃计划及 7000–9000 元/月薪资）",
          "date": "2026-11-27",
          "sourceKind": "campus-notice",
          "url": "https://career.xujc.com/2026/0915/c3960a172797/page.htm",
          "lead": null
        },
        {
          "label": "南昌航空大学信息工程学院就业网：新能安 2025 届实习生招募令发布记录（xxxy.ncpu.edu.cn）",
          "date": "2026-11-27",
          "sourceKind": "intern-notice",
          "url": "https://xxxy.ncpu.edu.cn/zhaoshengjiuye/jiuyechuangye/html.php?c-5912.html",
          "lead": null
        },
        {
          "label": "Boss 直聘 / 猎聘 / 智联招聘 / 职友集：厦门新能安日常实习出勤 3–4 天/周、3 个月以上、100–200 元/天参考日薪及测试能力开发/智能设备岗职责线索",
          "date": "2026-11-27",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "zhipin.com / liepin.com / zhaopin.com / jobui.com 关于厦门同安基地日常实习时长、日薪区间与测试能力开发技术员/智能设备工程师岗位线索（待春季直投核实）"
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "kinglong",
      "name": "金龙客车",
      "fullName": "厦门金龙联合汽车工业有限公司（大金龙 · 省属国有大型商用车企）",
      "city": "厦门",
      "districts": [
        "厦门市集美区金龙路 9 号（大金龙总部及主要研发制造基地，紧邻厦门理工学院集美校区）",
        "注：同城另有关联企业厦门金龙旅行车有限公司（金旅客车），网申系统与主体独立，投递时注意区分"
      ],
      "track": "高端装备与智能制造",
      "companyType": "省属国有大型骨干车企（国企 · 国家技术创新示范企业 / 国务院科改标杆）",
      "coreProducts": [
        "大中型新能源客车、公交车及轻型商用车/新能源重卡",
        "自主新能源“三电”系统（电池一体化、扁线电机、多合一控制器）与整车电控",
        "L4 级自动驾驶新能源巴士与智慧交通解决方案"
      ],
      "researchedAt": "2026-11-27",
      "lastTrackedAt": "2026-12-25",
      "recruitStatus2027": "open-campus",
      "trackingNote": "2026-12-25 首次巡检：实测官网加入金龙（col15/index）、kinglong.hotjob.cn（getSLD 指向大易校招官网）及厦大嘉庚 2027 校招简章（2026-10-27）均 HTTP 200；2027 届校招仍挂靠技术研发/售后/工艺/质量通道，未见面向 2028 届的独立 2027 暑期 8 周网申，2027 年 3 月复查校内实践基地与春招。",
      "trackingLogs": [
        {
          "date": "2026-12-25",
          "status": "open-campus",
          "summary": "完成首轮动态巡检，全库 34 企首次巡检清零。实测 king-long.com.cn/col15/index、kinglong.hotjob.cn（内部解析至 SU6aba2c13b6fae46f676c5cca/pb/index.html）及 career.xujc.com/2026/1027/c3959a173653/page.htm 均 HTTP 200；当前仍以 2027 届校园招聘（含电气自动化本科技术研发与售后支持）为主，未开 2028 届 8 周暑期专项，建议 2027-03 上旬通过院系实训通道及官方门户复查。"
        }
      ],
      "internshipProfile": {
        "internType": "高校联合培养/工程实践教育中心教学实习 + 校招入职「半年车间轮岗与部门实习」机制（暂未见独立公开的「大三 8 周暑期夏令营」统一网申简章）",
        "summer2MonthOk": "暂未查到面向社会自由网申的独立 8 周暑期实习简章；大三暑期切入主要依赖厦门本地高校（如厦门理工、嘉庚学院等）共建实践教育中心/专业实习通道或提前联络集美基地 HR 咨询",
        "durationReq": "校招新员工统一实行「半年内各车间轮岗、部门实习，半年后定岗」培养期；高校教学/生产实习一般按院系实训排期（约数周至数月不等，非公开统一 8 周网申）",
        "weeklyDays": "国企制造基地全职标准工时（研发与职能部门常白班；车间轮岗与下线电调阶段需跟随生产及试车节奏；具体短期实习出勤待校企对接确认）",
        "openWindowRef": "参考 2025/2026：校招主窗口集中于秋季 9–11 月及春季 3–4 月（2026 年 10 月下旬刚发布 2027 届校园招聘简章并开放 kinglong.hotjob.cn），大三学生宜于春季 3–5 月关注院系实习推荐与春招补录动态",
        "conversionPolicy": "校招体系实行「轮岗制 + 导师制 + 培训制 + 竞聘制」；高校联合培养及工程实践基地实习生在毕业校招阶段具备本地认知与优先面试优势",
        "stipendNote": "未查到官方公开的短期暑期实习日薪标准（待核实）；官方校招简章明确全员配「免费精装集体宿舍、免费工作餐、免费通勤班车、六险一金与企业年金」，并协助办理厦门落户",
        "summerFit": "long-or-senior",
        "windowGroup": "autumn-watch",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "中高匹配（集美“家门口”省属国企，距厦门理工仅数公里，专业对口整车电气、三电测试与售后技术支持）",
        "reason": "金龙客车（大金龙）总部就在厦门市集美区金龙路 9 号，与厦门理工学院同处集美，且 2027 校招简章中「技术研发工程师」「国内/海外售后服务工程师」「工艺工程师」「质量工程师」全部明确列出「电气工程及其自动化、自动化」本科专业。国企作息稳定、吃住行全包，非常适合作为大四校招保底与整车三电方向的参照样本；短板在于大三暑期独立网申少，须通过学校专业实习或提前接洽争取。"
      },
      "internshipAndRecruit": {
        "channels": [
          "金龙客车官方招聘门户（https://kinglong.hotjob.cn/）及官网“加入金龙”专栏（https://www.king-long.com.cn/col15/index）",
          "厦门理工学院等本地高校“实习与就业服务中心”双选会及院系工程实践教学基地通道",
          "前程无忧 / 猎聘 / 智联招聘搜“厦门金龙联合汽车工业有限公司”"
        ],
        "program": "半年车间轮岗与部门实习 + 导师带训 + 金龙学苑内训 + 内部竞聘",
        "timelineNote": "由于大金龙较少举办面向外校/自由投递的独立 8 周暑期夏令营，建议 2027 年 3–5 月先向厦门理工车辆/电气学院打听是否有金龙生产实习或认知实训名额；主力发力点可放在 2027 年 9–10 月秋招（关注三电/整车电气/国内售后服务岗）。",
        "benefits": [
          "集美厂区提供免费精装集体宿舍、免费工作餐与免费通勤班车（衣食住行全兜底）",
          "省属国企标准六险一金 + 企业年金 + 高温补贴 + 带薪年休假",
          "协助办理厦门落户，支持叠加厦门“留厦”本科人才补贴及集美区安居政策"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "研发、整车电气与质量岗位常白班为主；校招入职前半年包含车间轮岗实习，工艺与下线电调阶段需进总装/调试车间配合生产节奏",
        "travelLevel": "分岗位极明确：研发与工艺岗立足集美基地较少出差；「国内售后服务工程师」工作地点标注“全国范围”，需频繁驻外或出差排故；「海外售后服务工程师」需具备外语沟通与海外差旅准备",
        "certNote": "不强制提前持电工证；但新能源客车高压电池包与驱动系统属 400V–800V 高压平台，涉及高压安全防护意识（国标高压互锁 HVIL 与绝缘监测概念）。"
      },
      "matchedRoles": [
        {
          "roleId": "ee-test",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立暑期实习专批 JD · 参照金龙客车 2027 校招「技术研发（三电测试方向）/ 质量与电调工艺工程师」折算",
          "officialTitles": [
            "技术研发工程师（新能源三电测试与验证方向 · 参照校招折算）",
            "工艺工程师（电调工艺/下线检测） / 质量工程师（集美）"
          ],
          "internTasks": "协助新能源技术研究院或总装电调/质量团队参与客车三电系统（电池、电机、电控）台架测试及整车下线前电气功能检测，使用示波器与 CAN 分析仪抓测信号波形，编制检测指导书并配合 8D 质量问题整改。",
          "responsibilities": [
            "协助开展新能源客车动力电池、驱动电机与电控（VCU/BMS/MCU）的台架及下线电检测试",
            "使用万用表、示波器及车载诊断工具监测高低压电气信号与 CAN 通信报文，记录异常并辅助排故",
            "协助整理整车电气检验标准、工艺文件，并运用质量分析工具跟进试制不良闭环"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【校招折算底线】扎实的电路与电工电子基础，理解高低压供电回路与保护逻辑"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "must",
              "detail": "【车企电调/测试底线】能用万用表测绝缘/通断，并用示波器观察电机 PWM 或 CAN 波形"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】能看懂整车高低压电气原理图与线束接线定义"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【公开 JD 要求】编制工艺文件、检测指导书与质量验证报告"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【三电测试核心加分】整车 VCU/BMS/MCU 全靠 CAN（J1939/UDS）总线通信，懂 CAN 报文非常吃香"
            },
            {
              "name": "质量工具与 8D/RCA 分析",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【公开 JD 明确要求】质量工程师岗位点名考核质量管理体系与质量分析方法"
            },
            {
              "name": "电力电子拓扑（整流/斩波/逆变）",
              "category": "基础理论",
              "level": "plus",
              "detail": "【三电加分】理解车载电机控制器（逆变器）与高压 DC/DC 变换原理"
            },
            {
              "name": "安规与 EMC 测试基础",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【新能源加分】了解高压绝缘监测、耐压测试与车载电磁兼容基础概念"
            }
          ],
          "interviewFocus": [
            "新能源“三电”概念理解：动力电池、电机驱动（异步/永磁同步）与电控（VCU/BMS/MCU）如何协同工作？",
            "如何看待入职后先下车间轮岗半年的国企培养模式，以及对集美大金龙本地制造现场的适应度"
          ],
          "shiftWork": "研发测试岗常白班；电调工艺与车间轮岗阶段跟随产线正常作息",
          "travelLevel": "以集美厂区及周边路试为主，较少长期外派"
        },
        {
          "roleId": "equip-elec",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立暑期实习专批 JD · 参照金龙客车 2027 校招「技术研发工程师（整车电气/三电系统）」折算",
          "officialTitles": [
            "技术研发工程师（整车电气设计 / 新能源三电系统匹配 · 参照校招折算）"
          ],
          "internTasks": "协助整车电气或三电研发部门完成客车高低压电气原理图与线束图绘制（CAD）、高压配电盒（PDU/BDU）及继电器/保险丝选型校核、设计规范文档整理与样车装配跟进。",
          "responsibilities": [
            "协助开展新能源客车整车高低压电气原理图、线束布置图绘制及器件选型核算",
            "协助整理车辆设计标准规范、电气 BOM 清单及新车型电气技术可行性资料",
            "配合生产车间跟进样车电气装配，协调解决试制阶段的接线或空间干涉问题"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】能准确读懂整车电源分配、起动控制及三电高压互锁原理图"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【公开 JD 要求】简章明确要求“掌握相关设计软件”，需熟练用 CAD 画电气原理图"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】熟悉车载继电器、熔断器、接触器与导线线径选型逻辑"
            },
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【校招折算底线】扎实掌握电路分析、电机学与电力电子基本原理"
            },
            {
              "name": "储能系统架构（BMS / PCS / EMS）",
              "category": "基础理论",
              "level": "plus",
              "detail": "【迁移加分】懂锂电池包 BMS 采样与高压配电箱设计可平滑迁移至新能源客车三电"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【整车电控加分】了解车载 CAN 总线物理层终端电阻与网络拓扑"
            },
            {
              "name": "SolidWorks 机械识图基础",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【车企协同加分】能看懂整车三维布置图，核对线束走线与配电盒安装空间"
            }
          ],
          "interviewFocus": [
            "强电 vs 车载电气迁移：怎么把学校学的《电路》《电机学》与低压配电知识用到客车高低压电气上？",
            "对线缆载流量、熔断器选型保护及设计软件（CAD/仿真工具）的掌握程度"
          ],
          "shiftWork": "常白班为主（校招入职含半年车间轮岗）",
          "travelLevel": "极少出差（立足厦门集美基地）"
        },
        {
          "roleId": "tech-support",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立暑期实习专批 JD · 参照金龙客车 2027 校招「国内/海外售后服务工程师」折算",
          "officialTitles": [
            "国内售后服务工程师（全国范围 · 参照校招折算）",
            "海外售后服务工程师（厦门/驻外 · 参照校招折算）"
          ],
          "internTasks": "协助售后技术支持部门整理客车常见三电及整车电气故障排查案例库、编制维修服务指导手册、跟踪特约维修站技术咨询记录，并在集美厂内协助复现和整改批量电气质量问题。",
          "responsibilities": [
            "协助处理新能源客车三电系统及整车电气的远程技术咨询，整理标准化排故指导资料",
            "协助跟踪市场反馈的电气及批量质量问题，协调研发与工艺部门形成整改方案",
            "在导师带领下参与服务站技术培训材料准备及维修支持单据审核"
          ],
          "skills": [
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【公开 JD 职责底线】能从电源、熔断器、CAN 通信到控制器逐步定位整车电气故障"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】售后一线必须能快速对照全车电气图查线找故障点"
            },
            {
              "name": "客户沟通与现场抗压",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【售后岗底线】面对公交公司或海外客户运营车辆停驶压力，具备稳健沟通与现场推进力"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【公开 JD 要求】规范编写质量问题反馈报告（MQI）与批量整改跟踪记录"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【海外售后核心加分】大金龙出口全球 150 余国，海外技术支持看重英语或西/法/俄等外语沟通"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【一线排故加分】熟练用万用表/诊断仪现场排查短路、虚接与绝缘报警"
            },
            {
              "name": "质量工具与 8D/RCA 分析",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【公开 JD 职责加分】推动重大批量质量问题根因闭环与整改效果跟踪"
            }
          ],
          "interviewFocus": [
            "高频确认点：是否接受「国内售后服务」全国驻点出差，或「海外售后服务」的驻外差旅强度？",
            "实战情景题：公交车报高压绝缘故障或无法上电时，你先查哪几步、如何向现场维修工解释？"
          ],
          "shiftWork": "售后应急支持需配合客户车辆运营与服务站时间，存在外勤加班",
          "travelLevel": "高出差风险（国内岗标注工作地点“全国范围”；海外岗需适应海外出差或驻外）"
        }
      ],
      "prosAndCons": {
        "pros": [
          "总部就在厦门市集美区金龙路 9 号，与厦门理工学院同处集美，通勤与本地认知极为顺畅",
          "省属国有骨干车企，2027 校招研发/售后/工艺/质量多岗均明确招收「电气工程及其自动化」本科生，免费精装宿舍+工作餐+通勤班车+六险一金与企业年金保障扎实",
          "新能源客车「三电」与整车高低压电气体系完整，非常适合电气本科生将《电路》《电机学》《电力电子》迁移至车载场景"
        ],
        "watchouts": [
          "未设面向外校自由网申的独立「大三 8 周暑期夏令营」，主力机制为校招入职半年车间轮岗实习及高校教学实习基地，大三暑期切入需借校企/院系通道试探",
          "校招入职含半年车间轮岗实习（对怕进装配车间的同学需有心理预期）；此外国内/海外售后服务岗出差强度极高，投递前应与纯基地研发/工艺岗严格区分",
          "校招简章未公开统一实习日薪及具体本科起薪数字，需在宣讲或面试阶段进一步核实"
        ]
      },
      "sources": [
        {
          "label": "金龙客车官网「加入金龙」专栏（www.king-long.com.cn/col15/index，含 2027 校招与吃住行保障）",
          "date": "2026-11-27",
          "sourceKind": "official-portal",
          "url": "https://www.king-long.com.cn/col15/index",
          "lead": null
        },
        {
          "label": "金龙客车官方校园招聘网申系统（kinglong.hotjob.cn）",
          "date": "2026-11-27",
          "sourceKind": "official-portal",
          "url": "https://kinglong.hotjob.cn/",
          "lead": null
        },
        {
          "label": "厦门大学嘉庚学院实习与就业服务中心：厦门金龙联合汽车工业有限公司 2027 校园招聘简章（career.xujc.com，2026-10-27 发布）",
          "date": "2026-11-27",
          "sourceKind": "campus-notice",
          "url": "https://career.xujc.com/2026/1027/c3959a173653/page.htm",
          "lead": null
        },
        {
          "label": "招聘平台与高校实践教育中心线索：金龙客车三电/CAN总线/CAD/示波器要求及暂无独立 8 周暑期网申简章情况",
          "date": "2026-11-27",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "zhipin.com / liepin.com 及厦门高校工程实践教育中心线索（显示研发/电调关注 CAN 总线、MATLAB/Simulink、CAD 与示波器，且少见公开独立 8 周暑期实习简章，待校内就业网/宣讲核实）"
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "runner-xiamen",
      "name": "建霖家居（智能制造）",
      "fullName": "厦门建霖智慧家居股份有限公司（原厦门建霖健康家居股份有限公司 · 建霖集团 RUNNER）",
      "city": "厦门",
      "districts": [
        "厦门市集美区天凤路 69 号（集美北部工业区集团总部、企业研究院、智能电控中心及核心装配园区）",
        "厦门市集美区灌口镇（灌口一厂/三厂/六厂及表面处理智能制造基地）",
        "注：建霖集团另在福建漳州、浙江宁波象山设有基地；2027 校招曾将「自动化设计/PLC 电控设计」标注于漳州，而「机器人储干/QA」标于厦门，投递时须核对具体厂区"
      ],
      "track": "高端装备与智能制造",
      "companyType": "A股主板上市民企（SH 603408 · 国家高新技术企业 / 国家级企业技术中心 / 厦门智能制造样板工厂）",
      "coreProducts": [
        "健康厨卫与水质净化智能终端（智能花洒/恒温龙头、净水器、空气净化器、健康照护）",
        "智能电子控制模块（智能电控中心、PCBA 产线与传感控制部件）",
        "集团内部智能装备与产线自动化系统（阿匹斯智能制造、AMR 移动机器人与 MES 产线集成）"
      ],
      "researchedAt": "2026-11-28",
      "lastTrackedAt": "2026-12-25",
      "recruitStatus2027": "open-campus",
      "trackingNote": "2026-12-25 巡检：实测集团官网 runner-corp.com 与官方北森门户 runner.zhiye.com（含 /Campus）均 HTTP 200；检索另现的 jinlin.zhiye.com 实测跳转 /404 已排除。2028 届暑期专项与厦门电气日常实习均未见明确在招公告，2027 届「未来引擎」简章见录但当期网申截止态未逐页核验且存在地域错位（自动化 PLC 电控设计在漳州、厦门偏机器人储干/QA），建议 2027-02-20 前后复查。",
      "trackingLogs": [
        {
          "date": "2026-12-25",
          "status": "open-campus",
          "summary": "互补巡检 + URL 实测：确认 runner-corp.com 与 runner.zhiye.com HTTP 200 可达，核实 jinlin.zhiye.com 为 404 无效入口；未见 2028 届暑期实习及 2027 届春招补录，重点防厦门 vs 漳州岗位地点错位，下次复查建议 2027-02-20。"
        }
      ],
      "internshipProfile": {
        "internType": "以秋/春「“未来引擎”校园招聘」（2026/2027 届研发类·智造营运类）及零星日常/制造实习生招聘为主，暂未见公开统一的「大三 8 周暑期夏令营」专项简章",
        "summer2MonthOk": "暂未查到面向大三学生的独立 8 周暑期夏令营网申批；若要在 2027 年暑假进入集美/灌口园区实习，须在春季（3–5 月）通过 runner.zhiye.com、Boss 直聘或厦门理工宣讲现场直联 HR 协商短期研发/测试助理岗位",
        "durationReq": "未见公开统一 2 个月暑期项目要求；常规社招/日常实习与校招入职培养周期偏长期连贯（3 个月以上或大四毕业衔接为主）",
        "weeklyDays": "研发与职能部门实行标准双休常白班；智能制造车间设备与部分产线测试岗位随产线排期运行（具体短期实习出勤待直联确认）",
        "openWindowRef": "参考 2025/2026：每年 9–10 月启动「未来引擎」秋招并进驻厦门理工（集美明理园）等高校宣讲，3–4 月开展春招补录；官网 runner.zhiye.com 与企业招聘通道常年开放",
        "conversionPolicy": "依托「建霖学苑」及企业研究院实行双轨晋升与导师带教；如能争取到大三/大四前置实习并经考核合格，可在秋招季优先对接「未来引擎」研发或智造营运岗",
        "stipendNote": "未查到官方公开的独立暑期实习日薪标准（待核实）；2027 届「未来引擎」校招本科研发类/智造营运类官方公示参考月薪 6,000–8,000 元/月（硕士 10,000 元+/月），享 13 薪+年终奖、入职当月五险一金、餐补及厦漳前 3 个月生活补贴",
        "summerFit": "long-or-senior",
        "windowGroup": "autumn-watch",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "中高匹配（集美“家门口”上市智造龙头，距厦门理工极近，电气/自动化岗偏重产线设备与电控调试）",
        "reason": "建霖家居总部就在厦门市集美区天凤路 69 号（另有灌口厂区），与厦门理工学院同处集美，历年在集美明理园举办校招宣讲。「未来引擎」2027 校招明确招收电气类、自动化类、机器人专业本科生（研发类如机器人储干、QA、自动化 PLC 电控设计，以及智造营运类工程岗），6,000–8,000 元起薪配 13 薪与集美区人才补贴对本地本科友好；需留意的是公司以成熟应届校招为主，且自动化 PLC 电控岗位部分分流在漳州基地，大三暑期切入需要春季主动联系。"
      },
      "internshipAndRecruit": {
        "channels": [
          "建霖集团官方招聘网申平台（https://runner.zhiye.com/）及官网（https://www.runner-corp.com/）",
          "官方招聘邮箱（runnerhr@163.com）及“建霖集团招聘”微信公众号",
          "厦门理工学院就业网与集美校区宣讲会、Boss 直聘 / 猎聘 / 智联招聘搜“厦门建霖智慧家居（健康家居）”"
        ],
        "program": "“未来引擎”校招计划 + 建霖学苑技术/管理双轨培养 + 企业研究院/智能电控中心项目实践",
        "timelineNote": "2027 年 3–4 月可先在 runner.zhiye.com 与 Boss 直聘投递集美区的测试/QA/设备助理意向，并明确标注厦门理工本地居住可全勤 8 周；若暑期未设短周期名额，则在 2027 年 9 月直接冲刺集美主场的「未来引擎」秋招。",
        "benefits": [
          "入职当月即缴五险一金，薪酬含基本工资 + 绩效奖金 + 13 薪 + 年终奖",
          "提供工作餐补、年度体检、入职报到交通费报销（厦漳）及前 3 个月生活补贴",
          "可协助办理厦门落户并叠加申报厦门市新引进人才补贴及集美区企业青年人才生活补贴"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "研发类（智能电控、QA 测试、结构/工艺）为标准双休常白班；灌口/集美制造基地一线产线设备或制造测试岗位视生产排期可能涉及跟班或轮班加班",
        "travelLevel": "以厦门集美/灌口园区为主，极少长期外派（部分跨厂区支持需在厦门与漳州基地间短暂协同）",
        "certNote": "不强制电工证；但产线自动化电控与设备维护要求懂 220V/380V 控制柜接线安全与基础低压电气规范。"
      },
      "matchedRoles": [
        {
          "roleId": "equip-elec",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立暑期实习专批 JD · 参照建霖 2027 届「未来引擎—自动化设计/自动化 PLC 电控设计/智能电控」校招及社招岗位折算",
          "officialTitles": [
            "自动化 PLC 电控设计 / 自动化设计（校招未来引擎 · 漳州/厦门基地折算）",
            "设备电气工程师 / 智能电控助理工程师（集美智能制造体系）"
          ],
          "internTasks": "协助智能装备或智能电控团队绘制非标自动化专机、装配线控制柜电气原理图与接线表，核对低压断路器/继电器/传感器选型 BOM，并配合集美/灌口或漳州样机车间查线试电。",
          "responsibilities": [
            "协助使用 AutoCAD/EPLAN 绘制自动化设备电气原理图、配电柜布局图与端子接线表",
            "协助完成开关电源、伺服/变频器、气动电磁阀及传感器等常用工业元器件选型与 BOM 整理",
            "跟进非标自动化设备及智能产线改造项目的电气装配、通电检查与图纸归档"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【公开 JD 折算底线】能准确读懂非标自动化产线与控制柜一次/二次控制原理图"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招简章明确要求】2027 校招明确要求掌握 CAD 等设计软件，需能规范绘电气图"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【电控设计底线】熟悉控制柜断路器、中间继电器、接触器、开关电源及安全光栅选型"
            },
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【校招折算底线】扎实电路与电机拖动基础，兼顾智能电控产品基础供电与驱动认知"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【PLC 电控设计明确加分】建霖非标产线同时看重画图+PLC 联调一体化能力"
            },
            {
              "name": "SolidWorks 机械识图基础",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【机械协同加分】研发类校招机械/自动化混招，懂三维机械装配图便于协调安装空间"
            },
            {
              "name": "EPLAN 电气设计软件",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【效率加分】会用 EPLAN 生成线号与自动 BOM 清单更契合智造工程部门"
            }
          ],
          "interviewFocus": [
            "基地与赛道确认：投递前核对具体工作地（厦门集美天凤路/灌口 vs 漳州基地），以及偏「产线非标电控」还是「智能家居电控研发」",
            "基础实操题：一台装配工装的急停回路、光栅互锁与电机保护该如何接线和选型？"
          ],
          "shiftWork": "研发及非标电控设计岗常白班为主（双休，新产线现场导入节点可能有加班）",
          "travelLevel": "以厦门集美/灌口厂区为主（部分自动化设计岗涉及跨至漳州厂区协同）"
        },
        {
          "roleId": "plc-debug",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立暑期实习专批 JD · 参照建霖 2027 届「未来引擎—机器人储干（厦门）/自动化 PLC 电控设计」及智造岗位折算",
          "officialTitles": [
            "机器人储干（研发/本科 · 厦门基地 · 参照校招折算）",
            "自动化 PLC 电控调试工程师（集美/漳州智能制造产线）"
          ],
          "internTasks": "协助智造工程团队编写或测试装配、检测自动化专机局部 PLC 控制程序与 HMI 画面，核对传感器/气缸/AMR 物流机器人 I/O 交互信号，协助单机联调与节拍异常排查。",
          "responsibilities": [
            "协助开展产线自动化设备与机器人工作站的 PLC（西门子/三菱等）局部逻辑调试与 I/O 点表核对",
            "参与 HMI 触摸屏监控界面修改、变频/伺服电机基础参数配置及运动异常排查",
            "配合 MES 数字化改造项目记录设备运行信号数据并整理调试操作手册"
          ],
          "skills": [
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【公开岗位核心】熟悉西门子或三菱 PLC 梯形图逻辑、定时计数及安全互锁编程"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【现场调试底线】能顺着图纸查清传感器 PNP/NPN 接线、电磁阀与 PLC I/O 映射"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【公开 JD 要求】具备动手能力与现场排查工装卡阻、信号丢失问题的思维"
            },
            {
              "name": "HMI 触摸屏与组态软件",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【产线标配】能修改 HMI 按钮、IO 监控与报警诊断画面以便产线操作员使用"
            },
            {
              "name": "变频器与电机调试",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【联调加分】掌握传送带变频器与步进/伺服电机点动、回零及限位参数设置"
            },
            {
              "name": "机械识图与气动液压基础",
              "category": "产线设备运维",
              "level": "plus",
              "detail": "【智能装配加分】厨卫/净水装配专机大量采用气缸夹具，懂电磁阀与气路调试极实用"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【数字化加分】了解 Modbus/RS485 或以太网协议对接 MES 数据采集与机器人通信"
            }
          ],
          "interviewFocus": [
            "项目与动手经历：有没有参加过机器人、电赛或 PLC 控制课设？遇到气缸/传感器信号不同步怎么定位？",
            "对建霖 AMR 移动机器人、MES 与传统制造业数智化改造的了解意愿"
          ],
          "shiftWork": "以常白班为主（产线停机改造或新设备上线调试阶段需配合车间窗口时间）",
          "travelLevel": "以厦门集美/灌口基地为主（偶有协同漳州基地可能）"
        },
        {
          "roleId": "ee-test",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立暑期实习专批 JD · 参照建霖 2027 届「未来引擎—QA（厦门研发/本科）」及智能电子/CNAS 实验室测试岗位折算",
          "officialTitles": [
            "QA 工程师 / 品质策划（厦门研发·本科 · 参照校招折算）",
            "电子与电控产品测试助理工程师（国家 CNAS 实验室/智能电控中心）"
          ],
          "internTasks": "协助国家 CNAS 认可实验室或智能电控测试团队执行智能净水器、智能卫浴、空气净化器等产品的电源与电控性能测试、可靠性老化试验，操作示波器/万用表采集数据并输出试验报告。",
          "responsibilities": [
            "协助开展智能家居产品电控板及整机的电气性能、温升、可靠性及安规测试验证",
            "使用示波器、万用表、耐压测试仪等记录测试波形与不良现象，协助品质策划与根因跟进",
            "配合编写标准化测试用例（DOE 实验设计辅助）、测试报告与 8D 质量改进文档"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【校招折算底线】理解智能小家电与净水设备直流供电、继电器驱动及传感采样电路"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "must",
              "detail": "【测试实验室底线】能熟练用万用表、示波器测量电源纹波、负载切换及控制信号异常"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【硬件测试底线】对照电控原理图查找测试点位并协助定位元器件失效位置"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【CNAS 实验室/QA 底线】规范记录实验原始数据并输出结构化测试验证报告"
            },
            {
              "name": "安规与 EMC 测试基础",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【厨卫涉水涉电核心加分】涉水智能卫浴/净水器高度重视漏电防护、耐压绝缘与 EMC 标准"
            },
            {
              "name": "质量工具与 8D/RCA 分析",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【QA 岗明确加分】熟悉 8D、FMEA 或实验设计（DOE）思维极契合厦门 QA 岗"
            },
            {
              "name": "测试上位机基础（LabVIEW / C#）",
              "category": "软件与脚本",
              "level": "plus",
              "detail": "【自动化测试加分】会用简单脚本或上位机协助搭建产线电控板自动测试治具"
            }
          ],
          "interviewFocus": [
            "涉水家电电气安全意识：净水器、智能马桶/花洒类产品带水带电运行，你关注哪些绝缘、耐压或防潮测试点？",
            "校内实验或测试报告规范性：描述一次你通过测量波形/数据排查电路故障的过程"
          ],
          "shiftWork": "实验室与 QA 研发岗以常白班双休为主（长周期可靠性测试需跟进节点状态）",
          "travelLevel": "极少出差（立足厦门集美总部与 CNAS 实验室）"
        },
        {
          "roleId": "fab-equip",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立暑期实习专批 JD · 参照建霖 2027 届「未来引擎—智造营运类（本科）」及产线设备维护岗位折算",
          "officialTitles": [
            "智造营运类（PE / IE / 产线设备工程方向 · 参照校招折算）",
            "智能产线设备维护与自动化改善工程师（集美/灌口工厂）"
          ],
          "internTasks": "协助集美或灌口智能制造车间跟进注塑、表面处理及智能电子组装产线设备的日常点检保养（PM）、故障停机记录、作业指导书（SOP）整理与产线 OEE 效率分析。",
          "responsibilities": [
            "协助开展车间自动化组装线、检测专机及辅助动力设备的点检保养（PM）与台账更新",
            "跟进师父处理产线传感器报警、气路异常、变频器跳闸等常规停机故障并记录原因",
            "协助统计产线稼动率与 OEE 改善数据，参与精益改善与设备操作 SOP 文档编制"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【设备运维底线】能对照车间设备电控柜图纸快速定位开关、继电器及执行元件"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【公开 JD 要求】对产线突发停机能从供电、气源、传感器信号逐步定位根因"
            },
            {
              "name": "设备点检保养（PM）与 OEE 改善",
              "category": "产线设备运维",
              "level": "must",
              "detail": "【智造营运核心】理解设备预防性保养（PM）体系、备件台账与产线 OEE 改善方法"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【车间规范加分】协助整理设备点检表、故障履历表与标准化作业指导书（SOP）"
            },
            {
              "name": "机械识图与气动液压基础",
              "category": "产线设备运维",
              "level": "plus",
              "detail": "【制造车间加分】懂气缸、电磁阀、真空吸盘及机械传动结构能解决大半产线小故障"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【智能产线加分】能联机看懂 PLC 监控状态与报警点位在智能工厂非常实用"
            }
          ],
          "interviewFocus": [
            "对工厂现场制造环境的真实接受度：能否适应集美/灌口厂区产线节奏、下车间动手排查设备问题？",
            "如何用数据和 IE/PM 思维减少设备非计划停机时间？"
          ],
          "shiftWork": "制造营运及车间设备岗随生产排期运转，部分产线维护岗可能涉及倒班或节前跟产加班（面试需确认具体分厂）",
          "travelLevel": "极少出差（集中在集美天凤路及灌口工业区）"
        }
      ],
      "prosAndCons": {
        "pros": [
          "总部与核心园区就在厦门集美区（天凤路 69 号及灌口基地），与厦门理工学院同区，通勤与校招宣讲接触极便利",
          "A 股上市制造业龙头（2026 H1 营收 28.28 亿、同比+18.49%），智能电控中心、CNAS 实验室与智造产线齐全，对口电气设计的电控/PLC、测试与产线运维三大方向",
          "「未来引擎」校招本科研发/智造营运起薪参考 6,000–8,000 元/月（13 薪+年终奖），且明确涵盖厦门与集美区青年人才补贴红利"
        ],
        "watchouts": [
          "公开招聘以大四/应届「未来引擎」校招及成熟社招为主，暂未见面向大三的统一 8 周暑期夏令营专批，暑期实习需春季主动直联 HR 或借本地院校宣讲通道协商",
          "2027 校招部分纯「自动化设计 / 自动化 PLC 电控设计」岗位曾标注在漳州基地，而厦门本地研发岗偏「QA / 机器人储干 / 智能电控」，投递前需核准工作地点",
          "若进入灌口或集美车间一线设备/测试支持，需提前核实部门作息是否涉及产线跟班或倒班"
        ]
      },
      "sources": [
        {
          "label": "建霖集团官方网站（www.runner-corp.com，含企业生态、智能装备、集美总部与灌口厂区历程）",
          "date": "2026-11-28",
          "sourceKind": "official-portal",
          "url": "https://www.runner-corp.com/",
          "lead": null
        },
        {
          "label": "建霖集团官方网申平台（runner.zhiye.com，含校园招聘与社会招聘入口）",
          "date": "2026-11-28",
          "sourceKind": "official-portal",
          "url": "https://runner.zhiye.com/",
          "lead": null
        },
        {
          "label": "天津工业大学就业网：厦门建霖健康家居股份有限公司 27 届校招-研发类(本科)（job.tiangong.edu.cn，2026-09-02 发布，含 6000–8000 元及电气/自动化/机器人专业要求）",
          "date": "2026-11-28",
          "sourceKind": "campus-notice",
          "url": "https://job.tiangong.edu.cn/correcruit/content/id/55677.html",
          "lead": null
        },
        {
          "label": "天津工业大学就业网：厦门建霖健康家居股份有限公司 27 届校招-智造营运类(本科)（job.tiangong.edu.cn，2026-09-02 发布）",
          "date": "2026-11-28",
          "sourceKind": "campus-notice",
          "url": "https://job.tiangong.edu.cn/correcruit/content/id/55680.html",
          "lead": null
        },
        {
          "label": "福建人才联合网 / 应届生求职网 / Boss 直聘 / 猎聘：2027 届「未来引擎」厦门（QA/机器人储干）与漳州（自动化设计/PLC电控设计）岗位分配、集美明理园宣讲及 2026-12-25 巡检线索",
          "date": "2026-12-25",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "fjrclh.fzu.edu.cn（HTTP 422/非 HTTPS 链接含 8000–13000 元及厦漳岗位清单）、fzu.edu.cn/fjut.edu.cn/ncu.edu.cn 简章摘要、yingjiesheng.com/wondercv.com 厦理宣讲记录、zhipin.com/liepin.com/zhaopin.com 社招主页线索；另 2026-12-25 实测 jinlin.zhiye.com 跳转 /404（非有效官方入口，应以 runner.zhiye.com 为准），待 2027-02-20 复查大三暑期与厦门电控岗"
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "tpv-xiamen",
      "name": "冠捷显示科技（厦门）",
      "fullName": "冠捷显示科技（厦门）有限公司（TPV 冠捷科技集团大陆总部及全球液晶电视研发制造中心）",
      "city": "厦门",
      "districts": [
        "厦门市翔安区火炬高新区（翔安）产业区翔海路 1 号（冠捷显示科技厦门研发制造基地，紧邻天马/联芯翔安火炬片区）",
        "注：冠捷科技集团在福建福清另有全球生产制造中心（福建捷联电子），校招简章常将「厦门」与「福清」并列发布且部分岗位（如纯自动化设备/安规/EMC）侧重福清，投递时务必勾选厦门翔安基地"
      ],
      "track": "半导体/光电与精密制造",
      "companyType": "大型电子制造与显示终端龙头外资/港资背景企业（中国电子信息产业集团 CEC 控股 · 全球显示器市占第一）",
      "coreProducts": [
        "液晶电视、电竞与商用显示器（自有及授权品牌 AOC、AGON 爱攻、飞利浦 Philips 等）",
        "显示背光模组、电源板（TV/Monitor Power）与智能显示终端",
        "SMT 表面贴装、自动光学检测（AOI）及智能组装自动化产线"
      ],
      "researchedAt": "2026-11-28",
      "lastTrackedAt": "2026-12-25",
      "recruitStatus2027": "watch",
      "trackingNote": "2026-12-25 巡检：实测集团官网 tpv-tech.com、join.html 及招聘门户 hr.tpv-tech.com 均 HTTP 200 可达。未见面向 2028 届的 2027 暑期专项、2027 届补录及本科工程类日常直招（仅见外校高职 SMT/产线储干类实习线索），官方 2027 届厦门电气/测试具体岗名与截止状态未核验，务必区分工程师常白班与产线技能岗，建议 2027-02-25 复查。",
      "trackingLogs": [
        {
          "date": "2026-12-25",
          "status": "watch",
          "summary": "互补巡检 + URL 实测：确认 hr.tpv-tech.com 与 tpv-tech.com/join.html HTTP 200；未见 2028 届暑期实习与 2027 届补录公告，本科工程岗与高职产线 SMT 实习须严格区分，下次复查建议 2027-02-25。"
        }
      ],
      "internshipProfile": {
        "internType": "产教融合「高职/技师类长期岗位实习」（5,000–6,500 元/月同工同酬）+ 本科生以秋/春校招（含双选会及 3 个月一对一辅导期）为主，暂未见独立面向大三本科的「8 周暑期夏令营」简章",
        "summer2MonthOk": "公开渠道未见针对大三本科的独立 8 周暑期夏令营；翔安工厂大规模实习主要对接高校长期「岗位实习」（半年起，如 SMT/产线检测技术员），大三本科生若仅暑期实习 8 周须春季通过 hr.tpv-tech.com 或 Boss 直聘尝试沟通研发测试/自动化助理",
        "durationReq": "公开高校合作「岗位实习」多为 6 个月以上长期顶岗；本科校招入职后实行 3 个月「一对一辅导人」定向培养期",
        "weeklyDays": "研发、质量及本科工程岗实行标准五天八小时常白班（紧急拉线或试产节点需值班）；产线技术员/SMT/检测实习岗位按车间排班含白班与两班倒",
        "openWindowRef": "参考 2025/2026：秋季 9–11 月进驻厦门理工学院等高校双选会（2026-10-21 刚参加厦门理工 2027 届双选会），春季 3–6 月在福建及省外院校持续开展校招与岗位实习对接",
        "conversionPolicy": "实行专业线与管理线双轨制「练级攻略」及一对一导师制（3 个月定向培养）；岗位实习生与校招表现合格者具备转正留用通道（享同工同酬及六险一金/年终奖）",
        "stipendNote": "产线/岗位实习生公开校招简章参考综合月薪 5,000–6,500 元/月（底薪+绩效+全勤+岗位津贴+加班费，缴商业保险）；厦门本科校招工程/质量/测试岗参考月薪 6,000–10,000 元/月（厦门理工双选会公示区间），校内配员工大食堂、4–6 人间空调宿舍及班车",
        "summerFit": "long-or-senior",
        "windowGroup": "autumn-watch",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "中高匹配（翔安大厂矩阵重要成员，进驻厦门理工双选会，硬件/电源测试与产线自动化设备对口但需严防岗级与倒班分化）",
        "reason": "冠捷显示科技（厦门）位于翔安火炬高新区翔海路 1 号，与天马、联芯同处翔安产业圈，2026 年 10 月刚参加厦门理工 2027 届秋季双选会（开薪 6,000–10,000 元/月）。对于电气工程本科生，翔安基地最对口的是「研发/品保测试工程师（电源、可靠性、安规 EMC、功能测试）」与「产线自动化设备/机器人工程岗」；核心提醒是要明确区分「本科研发/工程岗（常白班五天八小时）」与「高职一线技术员/SMT 岗位实习（需两班倒）」，避免错投倒班一线技工岗。"
      },
      "internshipAndRecruit": {
        "channels": [
          "冠捷科技集团官方招聘网（https://hr.tpv-tech.com/）及官网「加入冠捷」（https://www.tpv-tech.com/join.html）",
          "厦门理工学院就业网双选会及“冠捷科技招聘”官方微信公众号",
          "国聘网（iguopin.com）、Boss 直聘 / 猎聘搜“冠捷显示科技（厦门）有限公司”"
        ],
        "program": "一对一辅导人制（3 个月定向培养）+ 专业/管理双轨制“练级攻略” + TPV 培训体系",
        "timelineNote": "建议将冠捷作为「大四秋/春招本科工程岗（测试/设备/质量）」及与天马/联芯同片区的翔安电子大厂对比样本；若 2027 年 3–5 月想试探大三 8 周暑期测试助理，建议直接通过 Boss 直聘或校友内推询问研发测试/品保部门是否接收暑期短实习。",
        "benefits": [
          "本科正式录用享六险一金（含商业保险）、带薪年假、年终奖金与免费健康体检",
          "翔安厂区配套完善：冠捷员工大食堂、员工宿舍（4–6 人间/配空调热水洗衣机）、班车接送及篮球/羽毛球/健身房",
          "中秋博饼、尾牙晚会、婚丧生日补助及协助办理厦门档案挂靠与落户"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "两极分化明显：本科研发测试、质量工程师与 MES/自动化工程岗为五天八小时常白班（新机种试产或设备急修需配合值班）；SMT 车间及一线产线测试技术员多为恒温车间两班倒",
        "travelLevel": "实习与研发制造工程岗立足厦门翔安翔海路基地，极少出差（仅部分海外/售后或跨福清基地协同有短差）",
        "certNote": "不强制电工证；但研发/电源测试岗位看重示波器、万用表与电子电路分析能力，部分外资客户对接及英文规格书阅读要求通过英语四级（CET-4）。"
      },
      "matchedRoles": [
        {
          "roleId": "ee-test",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见大三 8 周暑期专批 JD · 参照冠捷集团校园招聘「研发处—测试工程师（硬件/可靠性/性能 · 厦门）」及社招电源/测试岗折算",
          "officialTitles": [
            "测试工程师（硬件、可靠性、性能方向 · 厦门 · 参照校招折算）",
            "电源制品工程师 / 硬件测试助理工程师（翔安研发与品保）"
          ],
          "internTasks": "协助翔安显示器/液晶电视测试团队搭建电源板（PCBA）与整机测试平台，使用示波器、万用表和电子负载开展输入输出纹波、耐压安规、高低温老化及功能测试，复现不良现象并编写规范测试报告。",
          "responsibilities": [
            "协助制定显示器/电视硬件电路、电源模块及整机可靠性测试用例，执行功能与性能验证",
            "熟练使用示波器、万用表、电子负载及温箱采集信号波形，初步定位 PCBA 硬件缺陷与不良点",
            "协助维护产线 FCT/ICT 测试治具切换，输出规范测试报告并配合研发推进问题闭环"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【校招/社招折算底线】熟悉模拟/数字电路与开关电源基础，能协助硬件 Debug"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "must",
              "detail": "【公开 JD 明确底线】熟练操作示波器、信号发生器、万用表测量显示主板与电源板信号"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【公开 JD 要求】能看懂电源与显示驱动电路原理图，查找测试节点并排查故障"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【公开 JD 要求】编制规范测试用例、测试评估报告与不良问题追踪记录"
            },
            {
              "name": "安规与 EMC 测试基础",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【大厂测试核心加分】冠捷集团专设安规/EMC 方向，懂耐压、漏电流、EMI 整改流程非常吃香"
            },
            {
              "name": "电力电子拓扑（整流/斩波/逆变）",
              "category": "基础理论",
              "level": "plus",
              "detail": "【电源制品加分】显示器和电视内部含反激/LLC 开关电源与 LED 背光驱动，对口电力电子"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【外资/品牌客户加分】阅读海外品牌（Philips/AOC）英文规格书与标准，部分岗位要求 CET-4"
            },
            {
              "name": "功率分析仪与电子负载",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【电源测试加分】测试电视电源板待机功耗、整机转换效率与动态负载响应"
            }
          ],
          "interviewFocus": [
            "硬核实操考察：在开关电源板测试中如何用示波器准确测量纹波？如果电压跌落或不开机从哪几级开始排查？",
            "对消费电子/显示制造测试流程（EVT/DVT/PVT、高低温老化、安规耐压）的认知"
          ],
          "shiftWork": "研发测试与品保工程岗以五天八小时常白班为主（注意不要错投成车间两班倒的一线测试技术员）",
          "travelLevel": "极少出差（立足厦门翔安翔海路基地）"
        },
        {
          "roleId": "fab-equip",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见大三 8 周暑期专批 JD · 参照冠捷（厦门）2026 校招简章、厦门理工双选会及设备工程师/SMT 工艺岗位折算",
          "officialTitles": [
            "自动化设备工程师 / 设备技术储备干部（翔安产线 · 参照校/社招折算）",
            "SMT 工艺工程师 / 制程与质量工程师（厦门翔安）"
          ],
          "internTasks": "协助翔安制造基地跟进 SMT 贴片及液晶电视自动化组装产线设备的日常点检保养（TPM）、故障停机排查、OEE 稼动率数据统计与作业指导书（SOP）整理。",
          "responsibilities": [
            "协助开展翔安工厂自动化组装线、SMT 产线及检测设备的日常点检、一级保养与备件台账管理",
            "配合排查设备电气/气动故障及产线抛料、换线治具异常，提升设备 OEE 与产线良率",
            "协助编制设备安全操作规程（SOP）、点检清单及 FMEA 异常记录文档"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【公开 JD 要求】能读懂电子制造设备电控柜原理图与传感器接线图"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【产线设备底线】快速定位产线急停、气缸卡阻、供电故障或 AOI 误报警原因"
            },
            {
              "name": "设备点检保养（PM）与 OEE 改善",
              "category": "产线设备运维",
              "level": "must",
              "detail": "【公开 JD 明确要求】执行 TPM 设备保养计划，统计分析故障率与提升 OEE"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【设备工程加分】熟悉三菱/西门子/欧姆龙 PLC 基础以辅助产线自动化设备排故"
            },
            {
              "name": "机械识图与气动液压基础",
              "category": "产线设备运维",
              "level": "plus",
              "detail": "【公开 JD 要求】懂气动、液压原理与机械识图，应对产线自动锁附与上下料机构"
            },
            {
              "name": "质量工具与 8D/RCA 分析",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【制程/质量加分】厦门理工双选会明确招收质量工程师，懂 8D/FMEA 很加分"
            }
          ],
          "interviewFocus": [
            "岗位层级确认：本科生应瞄准「设备工程师 / 制程工艺 / 质量工程师」（常白班+值班），慎选两班倒一线技术员",
            "电子厂产线基本功：对 SMT 贴片流程、防静电（ESD）规范与设备预防性保养的理解"
          ],
          "shiftWork": "本科工程师岗长白班为主（含紧急故障值班）；高职/一线设备与 SMT 技术员岗多为恒温车间两班倒",
          "travelLevel": "极少出差（立足厦门翔安火炬产业区）"
        },
        {
          "roleId": "plc-debug",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立暑期实习专批 JD · 参照冠捷厦门「机器人二次开发硬件/系统工程师」及产线自动化升级岗位折算",
          "officialTitles": [
            "产线自动化升级 / 机器人二次开发应用工程师（厦门翔安 · 参照校/社招折算）",
            "MES 数位化工程师 / 自动化治具调试助理"
          ],
          "internTasks": "协助智能制造自动化团队开展显示器组装与打包产线「机器换人」改造，核对 PLC 与机械手 I/O 交互点表、修改 HMI 触摸屏界面、协助测试工装通信联调与节拍验证。",
          "responsibilities": [
            "协助开展非标自动化工装、机械手工作站及输送线体的 PLC 控制程序与触摸屏画面调试",
            "配合完成视觉/机器人控制器、测试治具与产线 MES 系统之间的信号与通信接口联调",
            "协助绘制自动化改造电气原理图与元器件选型清单，并跟进现场试产验证"
          ],
          "skills": [
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【公开 JD 要求】掌握三菱/西门子/欧姆龙等主流 PLC 逻辑编程与联机监控"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【公开 JD 要求】熟练识读自动化非标改造控制柜电气原理图与 I/O 分配"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【公开 JD 要求】会使用 AutoCAD（或 EPLAN）绘制改造项目电气图纸"
            },
            {
              "name": "HMI 触摸屏与组态软件",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【公开 JD 要求】会编写触摸屏调试界面与产线手动调试画面"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【联调加分】了解串口/Modbus 与工业以太网通信以便对接扫码枪、治具与 MES"
            },
            {
              "name": "测试上位机基础（LabVIEW / C#）",
              "category": "软件与脚本",
              "level": "plus",
              "detail": "【产线自动化加分】冠捷产线自动化测试与 MES 集成重视 C#/脚本基础"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【厦门机器人/自动化线索加分】部分公开线索明确要求 CET-4 以阅读进口设备/机器人手册"
            }
          ],
          "interviewFocus": [
            "产线改造实例：如果让你用 PLC + 传感器把人工搬运/检测工位改成自动上下料，怎么设计动作流程与防呆互锁？",
            "集团基地差异：集团大规模「自动化设备研发」偏重福清制造中心，厦门侧重本地产线自动化升级与机器人集成应用"
          ],
          "shiftWork": "工程与自动化研发支持岗常白班为主（产线停机改造窗口期需配合夜间或周末调试）",
          "travelLevel": "极少出差（立足翔安基地，偶有与福清基地技术交流）"
        },
        {
          "roleId": "tech-support",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立暑期实习专批 JD · 参照冠捷集团校招「售后服务处—维修技术支持/售后标准化（厦门）」及 CQE 岗折算",
          "officialTitles": [
            "维修技术支持工程师 / 售后技术支持标准化工程师（厦门 · 参照校招折算）",
            "客户质量管理（CQE）/ 产品分析工程师"
          ],
          "internTasks": "协助厦门售后技术支持与品保团队整理液晶电视/显示器电气故障案例库、编制维修指导标准化文档，并在实验室对客退不良电源板/主板进行电气检测复现与 8D 改善跟踪。",
          "responsibilities": [
            "协助编写与维护显示终端产品维修技术支持手册、常见电气故障排查指导文档",
            "参与客退不良品（电源/驱动/整机点不亮等）电气拆解测试、故障复现与根因统计",
            "协助对接国内外客户或维修站常规技术咨询记录，推动质量改善闭环"
          ],
          "skills": [
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【售后/CQE 底线】能从供电、背光、主板逻辑定位显示终端常见电气不良"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【技术支持底线】对照主板/电源板原理图指导维修站或配合实验室查故障"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【标准化岗位核心】编写售后维修标准手册、分析报告及客户端说明文档"
            },
            {
              "name": "客户沟通与现场抗压",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【CQE/支持底线】对接 B 端品牌客户或维修站点客诉时需条理清晰、抗压稳健"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【故障复现加分】实验室检测客退不良主板与电源需熟练使用万用表与示波器"
            },
            {
              "name": "质量工具与 8D/RCA 分析",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【CQE 核心加分】面向品牌客户输出规范 8D 改善报告（5Why 根因分析）"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【国际品牌支持加分】冠捷服务全球品牌客户，英文技术邮件与报告写作很加分"
            }
          ],
          "interviewFocus": [
            "分析逻辑与表达：面对一批显示终端开机黑屏或电源保护的客退品，怎么设计排查步骤并向非硬件背景的客户解释？",
            "英语读写能力及对标准化文档、8D 报告编写的耐心度"
          ],
          "shiftWork": "标准五天八小时常白班（重大客户质量问题紧急响应时偶有加班）",
          "travelLevel": "低至中等（以厦门基地为主，部分 CQE 岗位按客户需求偶有短期出差）"
        }
      ],
      "prosAndCons": {
        "pros": [
          "地处厦门翔安火炬高新区翔海路 1 号，与天马、联芯构成翔安光电/精密制造产业集群；在厦门理工学院 2027 届双选会现场亮相并给出本科 6,000–10,000 元/月薪资区间",
          "全球显示器市占第一的电子制造巨头，食堂、宿舍、班车及六险一金等生活保障体系十分成熟，对刚入门的本科生有 3 个月「一对一辅导人」定向培养",
          "测试工程师（硬件/电源/可靠性/安规）与产线自动化改造岗位与电气专业高度契合，工程实践体系规范（EVT/DVT、8D、TPM）"
        ],
        "watchouts": [
          "公开实习主力为面向高职/产教融合院校的长期「岗位实习」（半年以上、车间两班倒居多），未见专门针对大三本科的 8 周暑期夏令营统一网申",
          "岗位分化极大：投递时务必紧盯「本科研发测试 / 自动化工程师 / 质量工程师（五天八小时常白班）」，避免误入需两班倒的一线产线技术员或 SMT 操作岗位",
          "冠捷集团厦门基地主攻液晶电视研发与大型制造，部分核心研发测试、安规 EMC 与自动化设备专岗实际分布在福建福清制造中心，投递前务必确认工作地点"
        ]
      },
      "sources": [
        {
          "label": "冠捷科技集团官方招聘平台（hr.tpv-tech.com）",
          "date": "2026-11-28",
          "sourceKind": "official-portal",
          "url": "https://hr.tpv-tech.com/",
          "lead": null
        },
        {
          "label": "冠捷科技官网「加入冠捷」（www.tpv-tech.com/join.html）",
          "date": "2026-11-28",
          "sourceKind": "official-portal",
          "url": "https://www.tpv-tech.com/join.html",
          "lead": null
        },
        {
          "label": "厦门理工学院就业网：2027 届毕业生秋季综合性双选会企业一览表（job.xmut.edu.cn，2026-10-21，含第 102 号冠捷显示科技（厦门）有限公司 6000–10000 元岗位）",
          "date": "2026-11-28",
          "sourceKind": "campus-notice",
          "url": "https://job.xmut.edu.cn/info/1008/11891.htm",
          "lead": null
        },
        {
          "label": "厦门华天涉外职业技术学院：智能制造产业学院企业岗位实习走访动态（www.xmht.com，2026-11-18 发布，含冠捷显示科技（厦门）显示产品检测与智能制造岗位实习实录）",
          "date": "2026-11-28",
          "sourceKind": "intern-notice",
          "url": "https://www.xmht.com/more.asp?id=10017",
          "lead": null
        },
        {
          "label": "广西机电职业技术学院就业网：冠捷显示科技（厦门）有限公司 2026 校园招聘简章 PDF（job.gxcme.edu.cn，含 5000–6500 元同工同酬、恒温车间/两班倒、宿舍与大食堂配套）",
          "date": "2026-11-28",
          "sourceKind": "campus-notice",
          "url": "https://job.gxcme.edu.cn/uploads/%E5%86%A0%E6%8D%B7%E6%98%BE%E7%A4%BA%E7%A7%91%E6%8A%80%EF%BC%88%E5%8E%A6%E9%97%A8%EF%BC%89%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8-2026%E6%A0%A1%E5%9B%AD%E6%8B%9B%E8%81%98_09:31.pdf",
          "lead": null
        },
        {
          "label": "吉林大学就业网：冠捷科技集团校园招聘详版岗位表参照（jdjyw.jlu.edu.cn，含研发测试/硬件/SMT/自动化/售后厦门与福清分布、五天八小时、六险一金及福利，历史版仅供岗位矩阵参照）",
          "date": "2026-11-28",
          "sourceKind": "campus-notice",
          "url": "https://jdjyw.jlu.edu.cn/portal/jyzp/recruit/details?id=17f29c5261ef40319a829b5672ac9226",
          "lead": null
        },
        {
          "label": "Boss 直聘 / 猎聘 / 国聘网 / 第三方高校汇总：冠捷显示科技（厦门）自动化设备、硬件测试/电源制品、厦理站宣讲及 2026-12-25 巡检线索",
          "date": "2026-12-25",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "zhipin.com / liepin.com / iguopin.com / wondercv.com / xujc.com（翔海路 1 号自动化设备、测试仪器实操、机器人二次开发与厦理宣讲线索；2026-12-25 巡检未核验到 hr.tpv-tech.com 深层厦门电气具体在招岗与截止日期，待 2027-02-25 复查春季校招与暑期预热）"
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "sinochem-quanzhou",
      "name": "中化泉州石化",
      "fullName": "中化泉州石化有限公司（中国中化控股有限责任公司 / 中化能源下属大型炼化一体化央企）",
      "city": "泉州",
      "districts": [
        "泉州市惠安县东桥镇泉惠石化工业园区（湄洲湾南岸石化产业基地：1500 万吨/年炼油、100 万吨/年乙烯一体化厂区及自备热电与高低压总变电站）",
        "注：惠安石化基地距泉州市区约 40–50 公里（公司配往返泉州/惠安免费通勤班车）；投递时须严格区分「中化校招直签正式编制（生产运行岗/技术储备岗）」与「园区第三方检修/维保外包单位」"
      ],
      "track": "流程工业与能源央国企",
      "companyType": "国务院国资委监管央企核心实体（中国中化控股旗下 · 年原油加工能力 1500 万吨 / 员工近 2300 人）",
      "coreProducts": [
        "1500 万吨/年炼油一体化装置（汽油、柴油、航煤、聚丙烯、苯乙烯等能源化工产品）",
        "100 万吨/年乙烯裂解与高端化工新材料装置",
        "全厂高低压供配电网络、大型总变电站、自备热电站及全厂 DCS/ESD 安全仪表自动化系统"
      ],
      "researchedAt": "2026-11-29",
      "lastTrackedAt": "2026-12-25",
      "recruitStatus2027": "open-campus",
      "trackingNote": "2026-12-25 巡检：实测 sinochem.hotjob.cn（及 hotjob.cn/wt/Sinochem/web/index 跳转）HTTP 200；job.sinochem.com（HTTPS 自签证书失败/HTTP 403）与 qpcc.com.cn（证书链缺失）均不可直连验证。2027 届秋招已于 2026-11 启动（本科生产运行岗含电气/自动化/测控、新苗计划限硕士，当期是否截止未逐页核验）；未见 2028 届暑期实习与公开个人日常实习，定位 2028 届秋招核心目标（2027-03-01 复查补录、2027-09-15 紧盯秋招）。",
      "trackingLogs": [
        {
          "date": "2026-12-25",
          "status": "open-campus",
          "summary": "互补巡检 + URL 实测：确认 sinochem.hotjob.cn HTTP 200，核实 job.sinochem.com（自签/403）与 qpcc.com.cn（缺证书链）不可作 HTTPS 直链；2027 届秋招已于 2026-11 启动，未见 2028 届暑期与公开日常实习，严防混淆央企直签、外包检维修与高校教学实践基地。"
        }
      ],
      "internshipProfile": {
        "internType": "以秋/春央企校园招聘（「生产运行岗」本科 / 「技术储备岗—新苗计划」硕士）及正式录用后提前上岗实习为主；暂未见中化泉州石化针对大三本科生独立开放的「8 周暑期夏令营」简章",
        "summer2MonthOk": "暂未查到惠安炼化基地面向大三本科的公开 8 周暑期实习专批；中国中化校招指南明确“通常安排已录用毕业生尽早实习”，本科生主力通道为大四秋招（9–11 月）直签正式工，大三仅做 8 周仅能依托院系共建认识实习或春季尝试直联 HR 沟通",
        "durationReq": "无独立外部 2 个月暑期项目要求；核心培养为秋招签约后提前进厂衔接实习 + 入职后装置现场跟班培养",
        "weeklyDays": "炼化装置实行 7×24 小时连续生产，本科「生产运行岗」（电气运行与变电值守、仪表维护一线）按四班三倒（或对应连续倒班制）运转；技术管理与检维修科室多为五天八小时常白班",
        "openWindowRef": "参考 2025/2026：每年 9 月中下旬至 11 月全面启动秋季校招（2026-09/10 已面向 2027 届在常州大学、太原科大、福建农林大学等发布「生产运行岗」公告），次年 2–5 月视余缺开展春招；统一网申平台 sinochem.hotjob.cn 常年在线",
        "conversionPolicy": "校招「生产运行岗（本科）」与「技术储备岗（硕士）」一经录用即签订三方协议与央企直签正式劳动合同（非劳务派遣），享专业+技能双序列晋升通道；已录用毕业生可申请提前到岗实习融入",
        "stipendNote": "未见公开的大三独立暑期实习日薪标准（待核实）；公开招聘及校招参照显示：本科「生产运行岗」转正后参考综合年薪约 8–13 万元（公开参考月薪 8–11K 区间，含基本工资+绩效+倒班/夜班/高温津补贴+年底双薪），配七险二金（含企业年金与补充医疗）、用餐补贴、泉州/惠安免费班车及倒班生活区住宿保障",
        "summerFit": "long-or-senior",
        "windowGroup": "autumn-watch",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "中高匹配（泉州惠安央企正式编制旗舰样本，强电继保与仪控 DCS 高度对口，但须提前评估四班三倒与石化园区环境）",
        "reason": "对于预计 2028 年毕业的厦门理工电气本科生，中化泉州石化是厦泉两地极少数成规模直招本科「电气工程及其自动化」和「自动化/测控仪表」进央企正式编制的流程工业大厂（非劳务派遣，配七险二金+年底双薪+免费班车）。硬门槛与现实考量非常清晰：① 校招简章明确要求通过 CET-4（≥425 分）且无职业禁忌；② 本科主力岗为「生产运行岗」，明确要求接受长期生产倒班（多为四班三倒）；③ 暂未见面向大三的 8 周暑期夏令营，建议将其定位为「大四秋招（2027 年 9 月）核心冲刺央企」。"
      },
      "internshipAndRecruit": {
        "channels": [
          "中国中化统一招聘官网（https://sinochem.hotjob.cn/）及“中国中化招聘”微信公众号（筛选「中化能源」—「中化泉州石化有限公司」）",
          "“中化泉州石化”官方微信公众号及国聘网（iguopin.com）央企校招专场",
          "省内外工科院校就业网秋招宣讲（如福建农林大学、常州大学、太原科技大学等）"
        ],
        "program": "生产运行岗（本科直签培养）+ 技术储备岗“新苗计划”（硕士）+ 专业与技能双序列晋升通道",
        "timelineNote": "大三下（2027 年 4–6 月）可先在 sinochem.hotjob.cn 实习生专栏确认中化能源/泉州石化是否释放零星暑期岗位；真正的决定性窗口在 2027 年 9 月中下旬启动的 2028 届秋季校园招聘，务必在大三结束前确保 CET-4 ≥ 425 分。",
        "benefits": [
          "央企直签正式劳动合同 + 七险二金（含五险一金、企业年金及补充医疗保险）",
          "基本工资 + 绩效奖金 + 倒班/夜班/防暑降温等各项津补贴 + 年底双薪",
          "用餐补贴、往返泉州市区/惠安免费通勤班车、定期健康体检、带薪年假、结婚/生子贺礼及倒班宿舍配套"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "炼化装置 7×24 小时连续运行，本科「生产运行岗」（含总变电站电气值守、装置电气运行与现场仪表维护）要求接受长期生产倒班（行业及厂区常见为四班三倒）；部分技术管理及长白班检维修支持岗为五天八小时常白班",
        "travelLevel": "几乎不出差（常驻泉州市惠安县泉惠石化工业园区，通过免费班车往返泉州市区/惠安县城）",
        "certNote": "校招硬门槛：须通过大学英语四级 CET-4（≥425 分，或同等托福 70 / 雅思 6.0 / 托业 785），且通过职业禁忌专项体检（无色觉障碍及危化品作业禁忌）；入职后涉高低压倒闸及仪控操作需按规考取高/低压电工及特种作业操作证。"
      },
      "matchedRoles": [
        {
          "roleId": "fab-equip",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见大三独立暑期专批 JD · 参照中化泉州石化 2026/2027 届「生产运行岗（电气工程及其自动化 · 本科）」校招简章折算",
          "officialTitles": [
            "生产运行岗（电气运行与变电站维护方向 · 2026/2027 校招本科直签）",
            "炼化动力与高低压配电运维助理工程师"
          ],
          "internTasks": "在惠安炼化厂区总变电站及各装置配电室跟班见习，学习高低压开关柜一次/二次接线巡检、变压器与高压电机预防性点检（PM）、继电保护定值核对及倒闸安全规程记录。",
          "responsibilities": [
            "协助开展全厂 110kV/35kV/10kV 变电站、高低压配电室及大功率电机的日常巡检、点检与运行台账记录",
            "在持证导师带领下学习继电保护装置、微机综保及防爆电气设备故障排查与异常分析",
            "协助执行定期电气试验数据整理、设备缺陷跟踪闭环及安全标准化作业（SOP）归档"
          ],
          "skills": [
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "must",
              "detail": "【石化强电核心底线】大型炼化总变电站与装置配电高度依赖高低压开关柜、防跳二次回路与继电保护动作逻辑"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【运行维护底线】能准确识读配电系统一次主接线图、二次控制回路与电机启停联锁图"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【7×24 连续生产底线】面对晃电、跳闸或电机过载报警能按安全规程分段排查定位"
            },
            {
              "name": "设备点检保养（PM）与 OEE 改善",
              "category": "产线设备运维",
              "level": "must",
              "detail": "【流程工业底线】规范执行变电所与旋转电机定时巡检、红外测温及预防性维护计划"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【校招简章明确硬门槛】2026/2027 校招明确要求 CET-4 ≥ 425 分（或同等官方外语证明）"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【车间运维加分】熟悉塑壳断路器、接触器、热继电器及防爆电气器件参数与替换规格"
            },
            {
              "name": "变频器与电机调试",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【动力设备加分】了解大型离心压缩机/泵类变频调速、软起动与电机保护参数整定"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【央企规范加分】规范编写交接班日志、电气预防性试验报告及缺陷分析总结"
            }
          ],
          "interviewFocus": [
            "硬条件与意愿核实：英语四级是否通过？是否真正理解并接受惠安石化园区「四班三倒」连续生产与职业禁忌体检要求？",
            "强电专业课考察：过流保护、速断保护的区别是什么？高压断路器与隔离开关的操作顺序为什么不能错？"
          ],
          "shiftWork": "需长期倒班（炼化装置及变电站运行岗通常实行四班三倒，配对应倒班/夜班津贴）",
          "travelLevel": "几乎不出差（常驻泉州市惠安县泉惠石化工业园区）"
        },
        {
          "roleId": "plc-debug",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见大三独立暑期专批 JD · 参照中化泉州石化 2026/2027 届「生产运行岗（自动化/测控仪表类 · 本科）」校招简章折算",
          "officialTitles": [
            "生产运行岗（仪表与自动化控制方向 · 2026/2027 校招本科直签）",
            "DCS / ESD 仪控系统运维助理工程师"
          ],
          "internTasks": "协助炼化装置仪控班组学习集散控制系统（DCS）、紧急停车系统（ESD/SIS）及现场压力/温度/流量/调节阀控制回路的日常巡检、报警日志核对与联锁逻辑台账整理。",
          "responsibilities": [
            "协助开展石化装置 DCS/ESD 控制站、机柜间卡件与现场一次检测仪表（温度/压力/液位/流量）日常点检",
            "参与控制回路 PID 参数观察、调节阀定位器校准辅助及简单 PLC 辅助单元逻辑核对",
            "协助整理仪表联锁台账、报警处置记录与仪控预防性维护（PM）表单"
          ],
          "skills": [
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【自控折算底线】掌握顺控、联锁逻辑与数字/模拟量信号处理，便于向化工 DCS/ESD 迁移"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【机柜间接线底线】能看懂仪控机柜供电分配、安全栅及电磁阀联锁控制回路图"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【安全仪表底线】遇到 4–20mA 信号波动、调节阀卡涩或联锁误动作能逐段排查（现场变送器→安全栅→卡件）"
            },
            {
              "name": "HMI 触摸屏与组态软件",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【DCS/监控通用底线】理解工控组态画面、趋势曲线、报警分级与联锁旁路逻辑概念"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【校招简章明确硬门槛】CET-4 ≥ 425 分硬性要求，同时便于阅读进口仪表与 DCS 英文手册"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【仪控通信加分】理解现场总线、Modbus 与串口通信在大型炼化系统子站集成中的作用"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【回路校准加分】熟练用万用表测量 24VDC 回路电压与 4–20mA 标准电流信号"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【央企安全管理加分】规范记录联锁校验表单与仪表检修变更台账"
            }
          ],
          "interviewFocus": [
            "自控基础考察：PID 控制中比例、积分、微分各自的作用是什么？4–20mA 信号相比 0–5V 电压传输在工业现场有什么优势？",
            "安全规范意识：在石化防爆区维护仪表或检查机柜时需要注意哪些本质安全与防爆要求？"
          ],
          "shiftWork": "生产装置仪控维护/值守岗需配合倒班或值班（具体班制视分配部门而定，长白班检维修科室除外）",
          "travelLevel": "几乎不出差（常驻惠安泉惠石化工业园区）"
        },
        {
          "roleId": "equip-elec",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见大三独立暑期专批 JD · 参照中化泉州石化「技术储备岗（电气类/自动化控制类 · 硕士新苗计划）」及厂区供配电技改岗位折算",
          "officialTitles": [
            "技术储备岗（电气类/自动化控制类 · 参照硕士新苗计划折算）",
            "全厂供配电与电气技改技术员（长白班技术管理参照）"
          ],
          "internTasks": "协助厂区电气技术管理或技改团队梳理装置高低压配电系统单线图与 AutoCAD 竣工资料、核对电机与变频器台账参数、辅助完成继保定值核查与节能改造数据统计。",
          "responsibilities": [
            "协助维护和更新厂区高低压供电系统图、装置电气一次/二次图纸及设备技术档案",
            "配合工程师开展老旧开关柜、变压器、电机及变频调速系统的技改选型调研与 BOM 核对",
            "参与全厂用电负荷监测、防晃电优化及电气安全隐患排查闭环文档编写"
          ],
          "skills": [
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "must",
              "detail": "【供配电设计底线】熟悉厂区变电站主接线、继电保护配合及双电源备自投（BZT）原理"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【技术管理底线】能读懂大型工矿企业全厂供配电单线图与电机控制原理图"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【技改选型底线】能按电机功率、防爆等级与短路容量核算开关与电缆选型"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【工程资料底线】熟练用 AutoCAD 修改并归档厂区变配电及装置电气图纸"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【校招硬门槛】CET-4 ≥ 425 分，且涉及进口大型机组配套电气资料阅读"
            },
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "plus",
              "detail": "【理论加分】扎实的三相交流电路、对称分量与功率因数补偿理论基础"
            },
            {
              "name": "变频器与电机调试",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【节能技改加分】炼化企业机泵变频节能改造多，懂高压/低压变频器原理很实用"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【技术管理加分】能起草技改方案对比表、技术协议与月度能耗分析报告"
            }
          ],
          "interviewFocus": [
            "学历定位提醒：纯长白班「技术储备岗—新苗计划」官方简章多定位于硕士研究生，本科生入职多先走「生产运行岗」并在一线锻炼后再向技术管理转岗",
            "强电工程题：化工装置最怕“晃电”停机，电气上通常有哪些防晃电措施？"
          ],
          "shiftWork": "技术管理与技改类岗位多为五天八小时常白班（注：本科生校招起步主渠道为需倒班的生产运行岗）",
          "travelLevel": "极少出差（常驻泉州市惠安县泉惠石化工业园区）"
        }
      ],
      "prosAndCons": {
        "pros": [
          "国务院国资委监管央企核心实体（中国中化旗下，年炼油 1500 万吨），校招直签正式编制（非劳务派遣），配七险二金、年底双薪、餐补及泉州/惠安免费班车",
          "对「电气工程及其自动化」与「自动化」本科生非常友好且招聘稳定，在泉州地区属于强电变配电、继电保护与 DCS/ESD 仪控稀缺的高平台流程工业样本",
          "不唯名校论，在常规二本/应用型工科院校（如常州大学、太原科大、福建农林、蚌埠学院等）均常态化发布本科校招通道"
        ],
        "watchouts": [
          "公开渠道未见面向大三的独立 8 周暑期夏令营；本科主力进入途径是大四秋招（每年 9 月中旬启动），且长白班「技术储备岗—新苗计划」主要面向硕士",
          "本科「生产运行岗」明确要求接受长期生产倒班（多为四班三倒），工作地点位于惠安县泉惠石化工业园区，需提前评估倒班作息与化工园区环境耐受度",
          "英语 CET-4 ≥ 425 分（或同等官方外语成绩）和无职业禁忌体检为硬性淘汰线；网申时须认准 sinochem.hotjob.cn 中化直签入口，切勿混淆园区第三方外包检修公司"
        ]
      },
      "sources": [
        {
          "label": "中国中化官方统一招聘平台（sinochem.hotjob.cn，含中化泉州石化校招与实习专栏入口）",
          "date": "2026-11-29",
          "sourceKind": "official-portal",
          "url": "https://sinochem.hotjob.cn/",
          "lead": null
        },
        {
          "label": "中国中化官网：校园招聘指南（www.sinochem.com，明确非英语专业 CET-4 要求及“通常安排已录用毕业生尽早实习”政策）",
          "date": "2026-11-29",
          "sourceKind": "official-portal",
          "url": "https://www.sinochem.com/zhjt/jrzh/zpjd/xyzpzn/A044010005002Gone1.html",
          "lead": null
        },
        {
          "label": "蚌埠学院就业网：中化泉州石化有限公司 2026 届校园招聘简章（environment.bbc.edu.cn，2025-10-14 发布，含生产运行岗/技术储备岗专业、CET-4、倒班要求及七险二金/年底双薪/免费班车）",
          "date": "2026-11-29",
          "sourceKind": "campus-notice",
          "url": "https://environment.bbc.edu.cn/_t553/2025/1014/c3979a120245/pagem.htm",
          "lead": null
        },
        {
          "label": "常州大学石油化工学院：【就业】就业信息 2027005：中化泉州石化 2027 年校园招聘（che.cczu.edu.cn，2026-10-08 发布）",
          "date": "2026-11-29",
          "sourceKind": "campus-notice",
          "url": "https://che.cczu.edu.cn/2026/1008/c2984a422939/page.htm",
          "lead": null
        },
        {
          "label": "太原科技大学就业指导中心：【央企直招】中化泉州石化有限公司 2027 年校园招聘（job.tyust.edu.cn，2026-10 发布）",
          "date": "2026-11-29",
          "sourceKind": "campus-notice",
          "url": "https://job.tyust.edu.cn/detail/online?id=3283850&menu_id=13470",
          "lead": null
        },
        {
          "label": "中化泉州石化官网、中化旧域名与第三方平台 2026-11 秋招宣讲/薪酬/倒班线索（qpcc.com.cn / job.sinochem.com / iguopin.com / yingjiesheng.com / sohu.com）",
          "date": "2026-12-25",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "2026-12-25 实测：www.qpcc.com.cn 仍缺失证书链（UNABLE_TO_VERIFY_LEAF_SIGNATURE，摘要见招贤纳士邮箱 qzsh_school@163.com），job.sinochem.com HTTPS 自签名失败且 HTTP 返回 403；iguopin.com / yingjiesheng.com / fenbi.com / jiuyeb.cn / sohu.com 载有 2026-11-26 线上宣讲、本科生产运行岗 8–11K/月及四班三倒线索（外包维保与清源创新实验室等高校基地不等同公开个人暑期实习，待 2027-03-01 复查补录及 2027-09-15 秋招）"
        }
      ],
      "cities": [
        "泉州"
      ]
    },
    {
      "id": "xiamen-tungsten",
      "name": "厦门钨业 / 厦钨新能",
      "fullName": "厦门钨业股份有限公司（SH 600549）及控股子公司厦门厦钨新能源材料股份有限公司（厦钨新能 · SH 688778）、厦门金鹭特种合金、厦门虹鹭钨钼",
      "city": "厦门",
      "districts": [
        "厦钨新能（新能源正极材料核心实体）：厦门市海沧区柯井社 300 号之一及海沧海璟基地（锂电正极材料研发与智能制造厂区）",
        "厦门金鹭（厦钨最大控股实体）：集美北部工业区天阳路 52–60 号（近厦门理工）/ 同安工业集中区集成路 1601–1629 号 / 海沧东孚西路 69 号及海景南路 28 号 / 湖里兴隆路 69 号",
        "厦门虹鹭（集美实体）：厦门市集美北部工业区连胜路 339 号 ｜ 集团总部办公：思明区展鸿路 81 号特房波特曼财富中心 A 座 21 层",
        "注：厦钨集团及厦钨新能另在三明、宁德、龙岩、四川成都/雅安、江西九江/赣州、贵州福泉及海外设厂；不同子公司共用不同网申门户（xtc-xny.zhiye.com 与 gesac.zhiye.com 分立），投递时务必核清实体与厦门本地基地"
      ],
      "track": "电力电子/储能与配电",
      "companyType": "福建省属国有控股上市产业集团（厦门钨业 SH 600549 + 科创板厦钨新能 SH 688778 · 国家级高新技术企业）",
      "coreProducts": [
        "锂离子电池正极材料（厦钨新能：钴酸锂、高镍三元材料、磷酸铁锂、钠电与前驱体自动化产线）",
        "钨钼硬质合金、精密数控刀具与细丝材（厦门金鹭、厦门虹鹭智能制造车间与烧结/加工装备）",
        "稀土磁性材料与工业现场 PLC/DCS/SCADA、变频调速、机器视觉及 IIoT/MES 数字化产线"
      ],
      "researchedAt": "2026-11-29",
      "lastTrackedAt": "2026-12-25",
      "recruitStatus2027": "open-campus",
      "trackingNote": "2026-12-25 巡检：实测厦门钨业 2027 校招官网 campus.51job.com/cxtc2027/、集团官网 cxtc.com、厦钨新能北森门户 xtc-xny.zhiye.com（及移动端跳转 xtc-xny1.zhiye.com）与厦门金鹭 gesac.zhiye.com 均 HTTP 200（注：www.xtc-xny.com 实测证书过期 CERT_HAS_EXPIRED）。2027 届全球校招已启动（厦钨新能海沧基地本科电气/自动化与设备工程师最对口，母公司装备研发多限硕士），2028 届暑期专项与日常实习未见，建议 2027-03 初及 2027-04 中旬重点复查。",
      "trackingLogs": [
        {
          "date": "2026-12-25",
          "status": "open-campus",
          "summary": "互补巡检 + URL 实测：新增实测 HTTP 200 的 campus.51job.com/cxtc2027/，确认 xtc-xny.zhiye.com 与 gesac.zhiye.com 可达（www.xtc-xny.com 证书过期）；2027 届全球校招已启，2028 届暑期未见，严格区分厦钨新能海沧核心基地与宁德/三明异地及未核实的翔安布局。"
        }
      ],
      "internshipProfile": {
        "internType": "以秋/春「全球校园招聘」（厦钨股份、厦钨新能、厦门金鹭分实体独立网申）+ 零星日常实习生（职能/数字化助理）及本地高校实习实践基地合作为主；2025/2026 公开渠道暂未见统一招收大三电气本科生的「8 周暑期夏令营」简章",
        "summer2MonthOk": "公开渠道暂未见面向全国大三电气本科生的统一 8 周暑期夏令营；但集团在厦门设有多家基地且与厦门大学、华侨大学、厦门理工学院等共建实习实践基地，大三暑假想争取短期电气/设备实习须在春季（3–5 月）借助学院实践基地名额或直接通过 xtc-xny.zhiye.com / gesac.zhiye.com / Boss 直聘联系海沧/集美 HR 协商",
        "durationReq": "公开日常实习（如集团战略数字化/人资实习生）普遍要求每周出勤 3–4 天、持续 2–3 个月以上；工程类应届培养多直接对接大四校招",
        "weeklyDays": "研发与职能技术支持岗实行标准 5 天 7.5–8 小时工作制（厦门金鹭校招简章明确标注 5 天 7.5 小时工作制）；新能源正极材料及冶金烧结车间现场设备运维与工艺支持岗随产线运行或改造节点可能涉及跟班或倒班",
        "openWindowRef": "参考 2025/2026：集团校招启动极早——每年 8 月底至 9 月初即正式开启「全球校园招聘」（2026-08-25 厦钨、2026-09-03 厦钨新能相继发布 2027 届简章），9–10 月密集赴高校宣讲，次年 3–5 月开展春招与夏季实习补充",
        "conversionPolicy": "实行管理与专业双通道晋升 + 双导师带教机制；校企实践基地及日常实习生若考核优秀，可在 8–9 月全球校招中优先进入储备干部或工程技术岗选拔",
        "stipendNote": "未见公开统一的工程类大三暑期实习官方日薪标准（第三方平台常规日常实习参考 100–200 元/天，待核实）；公开校招/社招资料显示：厦钨新能本科技术及职能岗月薪约 7,000–12,000 元（含绩效+13 薪/年终奖），配七险二金、免费上下班厂车、单身公寓（金鹭标注可做饭带阳台拎包入住）及平均约 13 天超长春节带薪假",
        "summerFit": "long-or-senior",
        "windowGroup": "autumn-watch",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "高匹配（厦门本地“国资上市+集美/海沧多基地”大厂集群，且与厦门理工存在校企实践合作，PLC/变频器/工业自动化极其对口）",
        "reason": "厦门钨业系是厦门本地极少数横跨「新能源电池材料（厦钨新能·海沧）」与「高端精密硬质合金装备（厦门金鹭/虹鹭·集美/同安/海沧）」的省属国有控股上市产业集团，其中厦门金鹭集美厂（天阳路）和厦门虹鹭（连胜路）就在厦门理工学院同区附近，且学校与厦钨建有校企实践基地。岗位方面，研发类多要求硕士，但「电气自动化工程师 / 设备工程师 / 生产运营储备干部」对本科电气工程及其自动化非常友好，福利有七险二金、5 天 7.5 小时（金鹭）与厂车公寓；需注意分清不同实体与厦门/省外基地。"
      },
      "internshipAndRecruit": {
        "channels": [
          "厦门钨业集团官网（https://www.cxtc.com/）及“厦钨股份招聘”微信公众号",
          "厦钨新能官方招聘门户（https://xtc-xny.zhiye.com/）及“厦钨新能招聘”微信公众号（海沧锂电正极材料基地）",
          "厦门金鹭官方招聘门户（https://gesac.zhiye.com/）及“加入金鹭”微信公众号（集美/同安/海沧/湖里硬质合金基地）",
          "厦门理工学院就业网与校企合作实习基地通道、国聘网（iguopin.com）及 Boss 直聘/猎聘"
        ],
        "program": "全球校园招聘（储备干部/工程技术类）+ 双导师制与管理/专业双通道 + 本科生实习实践基地合作",
        "timelineNote": "2027 年 3–5 月建议双线并行：一方面向所在学院辅导员咨询厦门理工与厦钨/金鹭/厦钨新能的校企实习基地名额，另一方面在 Boss 直聘与官网联系海沧/集美基地沟通暑期 8 周助理机会；无论暑期成行与否，2027 年 8 月底–9 月初务必第一时间投递秋招首批。",
        "benefits": [
          "省属国资控股上市背景，标配七险二金（五险一金+补充商业险+企业年金）、13 薪/年终奖及防暑降温费",
          "厦门本地上下班免费厂车、免费/优惠食堂、三甲医院定期免费体检",
          "极具吸引力的生活保障（以厦门金鹭公开简章为例）：5 天 7.5 小时工作制、平均约 13 天超长带薪春节假、拎包入住可做饭带阳台单身公寓及骨干人才保障房申请资格"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "分化于实体与岗位：厦门金鹭研发与工程技术岗明确为 5 天 7.5 小时常白班；厦钨新能新能源材料及烧结窑炉车间部分产线设备维护、生产运营储备干部在跟产锻炼或产线异常时需配合跟班或倒班（含夜班/倒班津贴）",
        "travelLevel": "立足厦门海沧/集美/同安本地基地则出差少（注：若分配至集团工程改造或异地/海外扩产支援组，可能涉及赴三明/宁德/成都/雅安或海外基地短期出差，投递前需核对工作地）",
        "certNote": "不强制提前持电工证；但产线电气与设备工程师高度看重停电挂牌上锁（LOTO）安全规范、防爆与窑炉高温配电常识以及主流 PLC/CAD/EPLAN 实操能力。"
      },
      "matchedRoles": [
        {
          "roleId": "plc-debug",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见大三独立暑期专批 JD · 参照厦钨新能/厦门钨业「电气自动化工程师 / 智能化控制」校招及海沧基地公开岗位折算",
          "officialTitles": [
            "电气自动化工程师（厦钨新能海沧基地 · 参照校/社招折算）",
            "自动化控制 / PLC 与工业数字化助理工程师（PLC/DCS/SCADA 方向）"
          ],
          "internTasks": "协助海沧锂电正极材料或集美硬质合金产线自动化团队维护 PLC、变频器与 SCADA/HMI 监控系统，核对传感器与工业机器人 I/O 点表，协助 OPC UA/Modbus 数据采集对接 MES 测试与程序优化。",
          "responsibilities": [
            "协助开展锂电材料产线或精密加工专机 PLC（西门子/三菱/欧姆龙等）、DCS/SCADA 及工业机器人控制逻辑调试与优化",
            "配合完成变频器、伺服驱动与物料输送/烧结窑炉控制系统的通信接口（Profinet/Modbus/OPC UA）联调",
            "协助排查现场传感器与控制回路故障，参与产线数字化改造与 IIoT 数据采集落地"
          ],
          "skills": [
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【公开岗位核心底线】精通西门子/三菱等主流 PLC 逻辑编程、联机监控与产线程序优化"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【自动化调试底线】能顺着产线电控柜图纸快速核对强弱电接线、安全回路与 PLC 点位"
            },
            {
              "name": "变频器与电机调试",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【公开 JD 明确要求】掌握变频器、伺服驱动及电机控制参数整定与启停调试"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "must",
              "detail": "【智能工厂重点】公开岗位明确涉及 Profinet/Modbus 与 OPC UA/MQTT 对接 MES 系统"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【图档修改加分】技改调试中能独立使用 AutoCAD 或 EPLAN 更新修改局部接线图"
            },
            {
              "name": "HMI 触摸屏与组态软件",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【人机监控加分】会修改产线触摸屏与 SCADA 监控界面报警与手动调试页"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【车间联调加分】具备快速定位现场传感器失效、通信掉线或变频器过流报障能力"
            },
            {
              "name": "C 语言与自动化脚本基础",
              "category": "软件与脚本",
              "level": "plus",
              "detail": "【数字化升级加分】厦钨新能重视工业互联网/AI 预测性维护数据清洗，懂代码基础更出彩"
            }
          ],
          "interviewFocus": [
            "项目实操考察：在课设或竞赛中用过哪家 PLC？变频器与 PLC 之间通常用硬接线还是 Modbus/Profinet 通信控制，各自优缺点是什么？",
            "实体与岗位确认：沟通具体隶属「厦钨新能（海沧正极材料）」还是「厦门金鹭/虹鹭（集美/同安硬质合金）」，以及产线自动化改造 vs 日常运维比重"
          ],
          "shiftWork": "自动化工程开发岗以常白班为主（新产线安装联调及窑炉/机台停机改造窗口需配合现场跟进）",
          "travelLevel": "立足海沧/集美厂区则出差少（若参与宁德/三明/成都/海外新基地筹建，可能涉及阶段性出差）"
        },
        {
          "roleId": "fab-equip",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见大三独立暑期专批 JD · 参照厦门钨业/厦钨新能/金鹭「设备工程师 / 装备工程师 / 生产运营储备干部（本科）」校招简章折算",
          "officialTitles": [
            "设备工程师 / 装备工程师（本科新能源产线运维与技改 · 参照校/社招折算）",
            "生产运营储备干部（电气/机电设备与现场管理方向 · 本科）"
          ],
          "internTasks": "协助海沧新能源材料或集美/同安硬质合金车间执行烧结窑炉、粉体混料、压制与精密加工设备的日常点检保养（TPM）、电气故障排查、OEE 稼动率数据整理与 LOTO 安全规范核查。",
          "responsibilities": [
            "协助推进生产设备（烧结炉、粉碎/混料线、自动化包装及加工机床）的 TPM 点检保养与备品备件台账管理",
            "跟进师父处理产线电气跳闸、温控异常、气动执行机构卡阻等停机故障，跟踪提升产线 OEE",
            "协助编写设备电气维护作业指导书（SOP）、停电挂牌上锁（LOTO）规范与故障复盘记录"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【设备运维底线】能读懂车间专机与温控/动力配电柜电气原理图并定位异常点"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【产线保产底线】具备二分法排查电机过载、传感器误触发与加热控温异常的逻辑"
            },
            {
              "name": "设备点检保养（PM）与 OEE 改善",
              "category": "产线设备运维",
              "level": "must",
              "detail": "【公开 JD 明确要求】负责 TPM 设备点检维护、降低设备故障率并提升产线 OEE"
            },
            {
              "name": "机械识图与气动液压基础",
              "category": "产线设备运维",
              "level": "must",
              "detail": "【机电协同底线】粉体输送、自动压制与包装线大量涉及气动阀、机械传动与三维装配识图"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【高级排故加分】能联机查看 PLC 监控状态与报警地址大幅缩短停机排查时间"
            },
            {
              "name": "变频器与电机调试",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【产线驱动加分】懂产线风机、水泵及传送带变频调速器参数替换与报警复位"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【标准化加分】编写设备操作规程、PM 点检清单与验收归档资料"
            },
            {
              "name": "质量工具与 8D/RCA 分析",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【重复停机复盘加分】用 5Why/鱼骨图根治产线高频电气故障，契合精益制造要求"
            }
          ],
          "interviewFocus": [
            "车间适应度评估：对新能源材料粉体车间或金属加工生产线的环境、点检节奏及下车间动手的真实接受度",
            "安全红线意识：检修产线电气设备前为什么要严格执行停电挂牌上锁（LOTO）流程？"
          ],
          "shiftWork": "工程技术岗多常白班；「生产运营储备干部」及部分产线一线设备维护岗在车间培养期或跟产阶段可能涉及跟班/倒班",
          "travelLevel": "极少出差（常驻海沧/集美/同安对应工厂基地）"
        },
        {
          "roleId": "equip-elec",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见大三独立暑期专批 JD · 参照厦钨新能/厦门钨业「电气工程师（产线电气设计与非标技改）」及工厂供配电岗位折算",
          "officialTitles": [
            "电气工程师（产线电气设计与非标自动化改造 · 参照校/社招折算）",
            "厂务供配电与电气技改助理工程师（海沧/集美基地）"
          ],
          "internTasks": "协助基地电气工程团队使用 AutoCAD/EPLAN 绘制产线非标改造控制柜电气原理图与端子接线表，核对断路器、接触器、变频器与开关电源 BOM 选型清单，并配合施工方及车间查线试电。",
          "responsibilities": [
            "协助完成产线电气自动化改造或非标专机控制系统的电气原理图、布局图、端子表及 BOM 清单绘制",
            "协助开展工厂变配电负荷统计、电机与防爆电气元器件选型核对及国标安全规范自查",
            "配合跟进现场桥架电缆敷设检查、控制柜上电测试及竣工电气图纸归档"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【电气设计底线】熟练读懂动力配电回路、窑炉温控柜与自动化控制柜原理图"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【公开 JD 明确要求】熟练使用 AutoCAD 或 EPLAN 绘制电气原理图、控制柜接线图与 BOM"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【公开 JD 要求】熟悉断路器、接触器、热继电器、安全继电器及大功率加热调功器选型"
            },
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【理论底线】扎实的三相交流配电、功率因数与工业控制基础"
            },
            {
              "name": "EPLAN 电气设计软件",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【岗位点名加分】部分厦钨电气工程师 JD 直接点名优先会用 EPLAN 出线号与端子排表"
            },
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "plus",
              "detail": "【厂区供配电加分】材料冶炼与正极烧结用电负荷大，懂中低压变配电一次/二次回路很加分"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【项目验收加分】协助编制设备技术协议、验收标准与竣工电气资料"
            }
          ],
          "interviewFocus": [
            "绘图与选型实操：AutoCAD 与 EPLAN 工程应用有什么核心差异？一台大功率加热炉/输送电机怎么选断路器和导线？",
            "研发/设计门槛确认：高层次「装备研发工程师」常倾向硕士学历，本科生宜重点瞄准「产线电气工程师 / 设备工程 / 生产运营储干」"
          ],
          "shiftWork": "工程设计与厂务技术岗以五天八小时常白班为主（金鹭公开标注 5 天 7.5 小时，项目停产技改窗口期需现场跟进）",
          "travelLevel": "低（主要在厦门海沧/集美/同安基地内部协同，极少长期出差）"
        }
      ],
      "prosAndCons": {
        "pros": [
          "福建省属国有控股上市产业集团（厦门钨业 + 科创板厦钨新能），在厦门海沧、集美、同安拥有庞大且密集的本地研发制造矩阵，其中金鹭集美厂与虹鹭就在厦门理工附近且存在校企实习基地合作",
          "福利与工作制在本地制造业极具竞争力：标配七险二金、13 薪/年终奖、免费厂车、单身公寓，厦门金鹭校招更明确列出 5 天 7.5 小时工作制与平均约 13 天超长带薪春节假",
          "「电气自动化 / 设备 / 生产运营储干」面向本科生常年开放，对 PLC、变频器、AutoCAD/EPLAN 与产线工业通信（OPC UA/Modbus）技能极其友好"
        ],
        "watchouts": [
          "2025/2026 公开渠道暂未见统一招收大三电气本科生的 8 周暑期夏令营；「装备研发/前沿算法」等纯研发岗多倾向硕士，本科生应聚焦电气工程、设备运维与生产运营储干",
          "集团实体众多且网申入口分立（厦门钨业股份、厦钨新能 xtc-xny.zhiye.com、厦门金鹭 gesac.zhiye.com），同时存在大量三明、宁德、成都、雅安、九江等外地基地，投递时务必认准厦门海沧/集美/同安本地岗位",
          "新能源正极材料（海沧）与硬质合金车间部分生产运营/设备一线岗在跟产或培养期可能涉及车间环境或倒班，面试时须核清工作制与具体厂区"
        ]
      },
      "sources": [
        {
          "label": "厦门钨业 2027 届校园招聘官方专题站（campus.51job.com/cxtc2027/，2026-12-25 实测 HTTP 200）",
          "date": "2026-12-25",
          "sourceKind": "official-portal",
          "url": "https://campus.51job.com/cxtc2027/",
          "lead": null
        },
        {
          "label": "厦门钨业股份有限公司官方网站（www.cxtc.com）",
          "date": "2026-11-29",
          "sourceKind": "official-portal",
          "url": "https://www.cxtc.com/",
          "lead": null
        },
        {
          "label": "厦钨新能（厦门厦钨新能源材料股份有限公司）官方招聘门户（xtc-xny.zhiye.com）",
          "date": "2026-11-29",
          "sourceKind": "official-portal",
          "url": "https://xtc-xny.zhiye.com/",
          "lead": null
        },
        {
          "label": "厦门金鹭特种合金有限公司（厦钨控股核心实体）官方招聘门户（gesac.zhiye.com）",
          "date": "2026-11-29",
          "sourceKind": "official-portal",
          "url": "https://gesac.zhiye.com/",
          "lead": null
        },
        {
          "label": "四川大学电子信息学院：厦门钨业集团—厦门金鹭 2026 届校园招聘简章（eie.scu.edu.cn，2025-10-14 发布，含 5 天 7.5 小时、七险二金、13 天春节假、单身公寓及湖里/集美/同安/海沧四基地详址）",
          "date": "2026-11-29",
          "sourceKind": "campus-notice",
          "url": "https://eie.scu.edu.cn/info/1057/14347.htm",
          "lead": null
        },
        {
          "label": "西安电子科技大学就业信息网：厦门钨业 2026 届校招公告（job.xidian.edu.cn，2025-09-01 发布）",
          "date": "2026-11-29",
          "sourceKind": "campus-notice",
          "url": "https://job.xidian.edu.cn/campus/view/id/752830",
          "lead": null
        },
        {
          "label": "国家大学生就业服务平台（NCSS）：厦门钨业相关工程岗位详情页（job.ncss.cn）",
          "date": "2026-11-29",
          "sourceKind": "campus-notice",
          "url": "https://job.ncss.cn/student/jobs/2BrjNj1vLPgYunAx6Jkkri/detail.html",
          "lead": null
        },
        {
          "label": "福建理工大学机械学院：厦门虹鹭钨钼工业有限公司（jxxy.fjut.edu.cn，含集美北部工业区连胜路 339 号基地与招聘背景参照）",
          "date": "2026-11-29",
          "sourceKind": "campus-notice",
          "url": "https://jxxy.fjut.edu.cn/2022/1013/c4959a204286/page.htm",
          "lead": null
        },
        {
          "label": "厦钨新能官网证书异常及兰州大学/高校就业网/第三方平台 2027 届全球校招与基地线索（2026-12-25 巡检）",
          "date": "2026-12-25",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "2026-12-25 实测 www.xtc-xny.com 报 CERT_HAS_EXPIRED 证书过期，未作 HTTPS 直链；lzu.edu.cn/jlu.edu.cn/tju.edu.cn/xidian.edu.cn/gaoxiaojob.com 摘要见 2027 届全球校招（2026-08/09 启动）；翔安/同翔是否有独立投产并单招电气校招生的实体厂区、历史邮箱 rd.hr@cxtc.com 有效性及 2027 届补录/日常实习口径均未核验（待 2027-03 初复查）"
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "quangong-qz",
      "name": "福建泉工股份",
      "fullName": "福建泉工股份有限公司（QGM · 控股德国策尼特 ZENITH 及福建泉工模具）",
      "city": "泉州",
      "districts": [
        "泉州市台商投资区（惠安县）张坂镇前见村海灵大道 777 号（占地 200 亩总部及核心智能装备研发制造基地）",
        "泉州市南安市丰州桃源工业区（福建泉工模具分公司）"
      ],
      "track": "高端装备与智能制造",
      "companyType": "工信部第一批制造业单项冠军示范企业 / 国家级博士后科研工作站 / 国家绿色工厂（始创于 1979 年，控股德国策尼特）",
      "coreProducts": [
        "全自动生态混凝土砌块/仿石砖成型机及成套智能生产线（ZN/T 系列、德国策尼特 ZENITH 系列）",
        "配料搅拌系统与固废资源化综合利用成套环保装备",
        "成套制砖装备电控系统（EPLAN/Pro Panel 电柜集成、西门子 S7-1200/1500 TIA Portal PLC 控制与智能装备云服务平台）"
      ],
      "researchedAt": "2026-12-14",
      "lastTrackedAt": "2026-12-24",
      "recruitStatus2027": "watch",
      "trackingNote": "2026-12-24 巡检：官网人才中心（talent.html）HTTP 200，页面 15 个职位仍维持 2023-03 常年挂牌批次（含经验不限「售后管培生」6–8K/月、3 年以上「电气工程师」10–15K/月），未见面向 2028 届的 2027 暑期专项公告；negotiable / rolling 维持，2027 年 3–4 月带作品直联协商。",
      "trackingLogs": [
        {
          "date": "2026-12-24",
          "status": "watch",
          "summary": "核查 qzmachine.com/about/talent.html、about.html 与 contact.html 均 HTTP 200；人才中心 15 个在招条目均为“有效日期：不限”常年展示岗（发布日期 2023-03-17/20），未见 2027 暑期实习专项公告。大泉州人才网 qzrc.com 与华侨大学/泉州师院官网根域可达，第三方具体招聘检索线索仍保留 unverified-lead。"
        }
      ],
      "internshipProfile": {
        "internType": "官网常年直招（含面向应届生的售后管培生/生产管培生）+ 高校教学实践基地与工业研学合作（暂未见统一大三 8 周暑期夏令营网申，需春季致电 HR 或邮件直联协商）",
        "summer2MonthOk": "公开渠道未见面向 2028 届大三本科生的统一 8 周暑期专批公告；建议 2027 年 3–4 月携带 EPLAN/AutoCAD 原理图或西门子博途（TIA Portal）课设作品，通过官网 HR 电话（19959869512 / 18105956872）或大泉州人才网/Boss 直聘主动协商台商区基地厂内电控/调试 8 周跟岗",
        "durationReq": "未见统一 8 周硬性公告；官网「售后管培生」明确在厂内接受约 3 个月机械安装与电气调试系统培训考核后再赴现场，大三仅做 8 周通常更适合争取厂内原理图整理、电柜核线或厂内调试跟岗",
        "weeklyDays": "研发与职能技术岗参考为标准 8 小时双休制；厂内整机出厂联调、装配及售后现场服务需配合项目节点排班/调休（具体实习出勤天数待与 HR 确认）",
        "openWindowRef": "参考 2025/2026：官网人才中心、大泉州人才网与 Boss 直聘常年接收简历，春秋季通过「国聘行动」及华侨大学/仰恩大学等本地院校双选会开展校招，3–4 月最适合提前直联协商暑期跟岗",
        "conversionPolicy": "官方建有「生态砌块材料与工程技能人员培训基地」、企业“传帮带”导师制及「3 个月厂内培训考核」管培机制，实习或顶岗考核通过具备转正留用通道",
        "stipendNote": "大三暑期独立日薪未见官网统一披露（待核实）；官网人才中心明文标注：经验不限「售后管培生」6,000–8,000 元/月（海外外派另享出差补贴）、「生产管培生」3,000–6,000 元/月、「电工」4,000–6,000 元/月，3 年以上「电气工程师」10,000–15,000 元/月；配套免费宿舍（空调/热水器/网络/独立卫浴）、职工食堂及五险一金",
        "summerFit": "negotiable",
        "windowGroup": "rolling",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "高匹配（泉州台商区成套智能装备单项冠军，EPLAN + 西门子 TIA Portal 要求透明具体，与南方路机/铁拓机械形成泉州工控三强对照）",
        "reason": "泉工股份与南方路机、铁拓机械同为泉州本土成套重型智能装备领军企业，且在官网人才中心直接把电气工程师技术栈写得非常透明：EPLAN / Pro Panel 电柜三维布局、西门子 S7-1200/1500（TIA Portal 博途）PLC 与 HMI 编程、工业网络集成及 IEC/GB 电气标准；同时对经验不限的「售后管培生」明确设有 3 个月厂内安装调试带教机制（6–8K/月）。虽然暂未设大三 8 周暑期统招营，但对想在泉州扎实练就 EPLAN 制图与西门子 PLC 联调基本功的应用型工科生非常友好，建议 2027 年春与南方路机、铁拓打包主动联系 HR 争取厂内跟岗。"
      },
      "internshipAndRecruit": {
        "channels": [
          "福建泉工股份有限公司官网“人才中心”（https://www.qzmachine.com/about/talent.html）",
          "官方招聘专线直联：19959869512 / 18105956872 / 18105956909（总机：+86-595-86796695）",
          "大泉州人才网（qzrc.com）、Boss 直聘、猎聘及华侨大学/仰恩大学等省内高校双选会/国聘行动"
        ],
        "program": "企业“传帮带”导师制 + 生态砌块材料与工程技能人员培训基地 + 管培生「3 个月厂内安装调试培训考核」机制",
        "timelineNote": "切勿死等统一暑期网申链接：建议 2027 年 3–4 月整理好一份 EPLAN/AutoCAD 电机控制柜原理图及西门子博途（TIA Portal）基础仿真案例，直接致电官网招聘专线或在 Boss 直聘/大泉州人才网沟通台商区海灵大道基地「研发电气助理 / 厂内调试跟岗」8 周暑期机会；大四则可关注春秋季省内高校双选会及「售后管培生」通道。",
        "benefits": [
          "提供免费员工宿舍（配空调、热水器、网络、独立卫浴和阳台）及厂区职工食堂",
          "缴纳五险一金并补充人身意外险，研发/职能部门常规标准 8 小时双休制",
          "厂内设篮球场、乒乓球室、台球室与技术培训学院，享有年终奖及特殊工种/职称津贴，留泉州可衔接地方工科生安居政策"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "无电子厂流水线 12 小时两班倒；研发电气工程师常规实行标准 8 小时双休制，车间电控装配、出厂联调及售后管培生出差期需配合设备交付与现场调试节点调休",
        "travelLevel": "研发电气设计与厂内电柜联调实习以泉州台商区（惠安张坂）基地为主；若走「售后管培生」或海外服务路线，官网明确要求在 3 个月厂内考核后能适应国内及海外高频出差",
        "certNote": "实习阶段不强制提前持电工证；但研发电气岗极看重 EPLAN/Pro Panel 制图规范、西门子 S7-1200/1500（TIA Portal）实操以及 IEC/GB 低压配电与控制柜安全标准（转正后或涉特殊工种上岗证补贴）。"
      },
      "matchedRoles": [
        {
          "roleId": "equip-elec",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立大三暑期实习 JD · 参照泉工股份官网「电气工程师」标准化/定制化电气设计与 EPLAN/Pro Panel 要求折算",
          "officialTitles": [
            "电气工程师（参照官网人才中心 JD 折算 · 研发/电控设计方向）",
            "成套装备电控设计与 BOM 助理实习生"
          ],
          "internTasks": "协助研发电气团队按 IEC/GB 标准整理标准化制砖生产线电气原理图与端子接线表，跟学用 EPLAN / Pro Panel 核对控制柜元件布局与 BOM 清单，并下电控车间核查布线与通电前自检。",
          "responsibilities": [
            "协助根据客户定制需求或标准机型完成成套装备电气控制原理图、接线图及 BOM 清单整理",
            "跟学使用 EPLAN 与 Pro Panel 进行电控柜三维布局、Smart Wiring 布线表导出与图档归档",
            "配合电控车间与品管员开展控制柜元器件核对、柜内接线检查及出厂技术文档编写"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【官网 JD 折算底线】能读懂成套装备主回路动力配电、液压泵站启停及安全互锁控制原理图"
            },
            {
              "name": "EPLAN 电气设计软件",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【官网 JD 明确点名】官网人才中心明确要求熟练操作 EPLAN、Pro Panel（接线图、BOM、Smart Wiring 等）"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【官网 JD 折算底线】熟悉 IEC/GB 电气制图规范，能完成标准化控制柜图纸绘制与修订"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【官网 JD 折算底线】熟悉成型机控制柜常用断路器、接触器、热继电器、安全继电器及开关电源选型"
            },
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【工科本科底线】扎实的强弱电隔离、三相功率配电及自动化控制原理基础"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【官网 JD 明确衔接】熟悉西门子 S7-1200/1500（TIA Portal）能大幅提升与控制程序设计的协同效率"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【官网 JD 明确要求】能规范编写电控设计说明、BOM 变更单与出厂技术文档"
            },
            {
              "name": "SolidWorks 机械识图基础",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【协同加分】能读懂机械/液压三维装配图以便协调传感器、限位开关及电控柜安装位置"
            }
          ],
          "interviewFocus": [
            "软件实操底细：是否真正用过 EPLAN 出过线号/端子表/BOM，对比 AutoCAD 纯二维画图有什么工程优势？",
            "标准与安全规范：是否了解 IEC/GB 控制柜基本电气规范，能否独立核对一套三相电机正反转及急停控制回路？"
          ],
          "shiftWork": "标准 8 小时双休制（新机台研发联调或出厂前检验节点需配合车间进度）",
          "travelLevel": "实习期以泉州台商区基地研发与电控车间为主"
        },
        {
          "roleId": "plc-debug",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立大三暑期实习 JD · 参照泉工股份官网「电气工程师」TIA Portal S7-1200/1500 编程与网络集成职责折算",
          "officialTitles": [
            "PLC 与触摸屏调试工程师（参照官网电气工程师职责拆解）",
            "成套装备电控联调助理实习生"
          ],
          "internTasks": "协助工程师在厂内测试台架与成型机装配区调试西门子 S7-1200/1500（TIA Portal）控制逻辑、HMI 触摸屏画面及工业网络节点，核对液压阀组与布料/压制工序 I/O 信号并记录调试异常。",
          "responsibilities": [
            "协助编写与调试基于西门子 TIA Portal（S7-1200/1500）的成套设备顺序控制逻辑与 HMI 触摸屏界面",
            "配合完成厂内电控柜通电测试、比例阀/传感器 I/O 点检及工业网络系统（Profinet 等）组网联调",
            "协助排查厂内整机试运行阶段的联锁报警与信号异常，整理调试参数及技术文档"
          ],
          "skills": [
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【官网 JD 明确点名】官网明确要求精通西门子 TIA Portal（S7-1200/1500）等 PLC 编程软件"
            },
            {
              "name": "HMI 触摸屏与组态软件",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【官网 JD 明确点名】官网明确要求熟练掌握触摸屏（HMI）编程、报警组态与人机交互画面开发"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【联调底线】能对照电控图纸在现场快速定位 PLC DI/DO 模块、继电器与执行机构接线"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【联调底线】具备结合 PLC 在线监控与信号链排查传感器、电磁阀或联锁卡点的能力"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【官网 JD 明确要求】具备一定工业网络系统集成与现场总线/串口通信组建经验很加分"
            },
            {
              "name": "变频器与电机调试",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【成套装备加分】了解振动电机、输送带变频调速与软启动参数设定"
            },
            {
              "name": "机械识图与气动液压基础",
              "category": "产线设备运维",
              "level": "plus",
              "detail": "【装备特性加分】制砖成型机大量依赖液压站与比例阀控制，懂液压电磁阀换向原理更易上手调试"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【官网 JD 要求】能独立整理 PLC 程序说明、I/O 点表与出厂调试报告"
            }
          ],
          "interviewFocus": [
            "西门子博途专题：S7-1200 与 S7-1500 的定位差异是什么？如何用梯形图实现多工位顺序控制与安全互锁？",
            "网络与硬件联动：在整机联调遇到某路限位信号不触发时，怎样区分是现场传感器接线问题还是 PLC 程序逻辑问题？"
          ],
          "shiftWork": "研发联调常规白班双休（整机出厂检验抢交期节点需配合车间调试排期）",
          "travelLevel": "实习期以泉州台商区厂内联调为主（转正后复杂项目偶有现场技术支援）"
        },
        {
          "roleId": "tech-support",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立大三暑期实习 JD · 参照泉工股份官网「售后管培生（经验不限·6–8K/月）」培训与现场服务要求折算",
          "officialTitles": [
            "售后管培生（官网明文在招 · 经验不限 · 机械/电气/自动化专业）",
            "设备安装调试与远程运维技术支持实习生"
          ],
          "internTasks": "在泉州基地接受电控装配与整机调试系统带教，跟学智能装备云平台/远程诊断流程、常见电气报警排查与客户操作培训资料编写，条件成熟时随导师跟学安装调试实操。",
          "responsibilities": [
            "在公司接受机械安装与电气调试系统技能培训，跟学成套砌块生产线通电试车流程",
            "协助整理客户操作培训手册、常见电气/液压故障排查案例及远程运维工单支持",
            "协助售后技术团队开展设备出厂调试检验与客户现场问题跟踪复盘"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【官网管培底线】能看懂成型机成套电控柜原理图并指导客户方电工查线"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【售后核心底线】能在复杂工地条件下用万用表与排故树快速隔离强弱电与执行器故障"
            },
            {
              "name": "客户沟通与现场抗压",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网 JD 明确要求】面向大客户与代理商提供技能培训与技术支持，需吃苦耐劳、抗压并适应出差"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【服务闭环底线】规范记录安装调试日志、验收清单与远程排故报告"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【售后排故加分】能联机查看博途监控变量或配合远程运维平台快速定位程序报警原因"
            },
            {
              "name": "机械识图与气动液压基础",
              "category": "产线设备运维",
              "level": "plus",
              "detail": "【官网管培要求】官网明确培训内容兼顾机械安装、液压执行与电气调试"
            },
            {
              "name": "变频器与电机调试",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【现场调试加分】熟悉现场电网波动下变频器报警复位与电机参数核对"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【海外市场加分】公司产品销往海外 120+ 国家和地区（含德国策尼特体系），懂英语调试沟通极具外派竞争优势"
            }
          ],
          "interviewFocus": [
            "出差接受度核验：官网明确售后管培生在 3 个月厂内考核后需适应长期在外出差（含海外项目），意愿是否真实稳定？",
            "综合动手能力：面对机械+液压+电气一体的重型设备，发生报警停机时你准备从哪几步开始查？"
          ],
          "shiftWork": "厂内培训期正常作息；赴现场安装调试阶段随工地工期与设备交付节奏弹性工作",
          "travelLevel": "实习期以泉州台商区厂内培训跟岗为主；转正走售后管培路线则国内及海外出差频率高"
        }
      ],
      "prosAndCons": {
        "pros": [
          "官网人才中心技术栈披露极其透明：直接写明 EPLAN / Pro Panel + 西门子 TIA Portal（S7-1200/1500）+ 工业网络集成，大三备战方向十分明确",
          "工信部第一批制造业单项冠军示范企业且控股德国策尼特，成套装备自动化程度高；官网明文为应届/新手设「售后管培生」（6–8K/月，3 个月厂内培训考核）并配免费空调卫浴宿舍与食堂",
          "与南方路机、铁拓机械构成泉州三大成套智能装备 PLC/电控标杆样本，适合省内应用型工科生就近积累重型工业电控实战经验"
        ],
        "watchouts": [
          "暂未设独立的大三 8 周暑期夏令营网申窗口，官网部分研发电气岗位社招口径标注“大专/三年以上经验”，大三本科生务必在 2027 春季主动致电 HR 或带作品直聊谈「助理/跟岗」名额",
          "「售后管培生」通道明确要求适应长期国内外现场出差；大三投递时建议先分清自己是想走「台商区基地电气设计/PLC 联调」还是「高频出差售后支持」"
        ]
      },
      "sources": [
        {
          "label": "福建泉工股份有限公司官网人才中心（www.qzmachine.com/about/talent.html，2026-12-24 实测 HTTP 200，含常年 15 岗及招聘电话）",
          "date": "2026-12-24",
          "sourceKind": "official-portal",
          "url": "https://www.qzmachine.com/about/talent.html",
          "lead": null
        },
        {
          "label": "福建泉工股份有限公司官网公司简介（www.qzmachine.com/about.html，含德国策尼特控股、制造业单项冠军、2024 国家级博士后工作站及高校合作历程）",
          "date": "2026-12-14",
          "sourceKind": "official-portal",
          "url": "https://www.qzmachine.com/about.html",
          "lead": null
        },
        {
          "label": "福建泉工股份有限公司官网联系我们（www.qzmachine.com/contact.html，含泉州台商投资区张坂镇海灵大道 777 号基地地址与服务热线）",
          "date": "2026-12-14",
          "sourceKind": "official-portal",
          "url": "https://www.qzmachine.com/contact.html",
          "lead": null
        },
        {
          "label": "大泉州人才网 / Boss 直聘 / 国聘行动华侨大学专场 / 仰恩大学等高校访企拓岗线索（免费宿舍、食堂、双休与南安模具基地参考）",
          "date": "2026-12-14",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "qzrc.com（大泉州人才网）/ zhipin.com（Boss 直聘）/ iguopin.com（国聘行动—华侨大学就业暨实习双选会）/ hqu.edu.cn & yeu.edu.cn（华侨大学与仰恩大学访企拓岗与实践基地线索），含免费空调卫浴宿舍、职工食堂、标准双休与南安模具基地参考信息（大三 8 周暑期接纳度待 2027 春季致电 HR 核实）"
        }
      ],
      "cities": [
        "泉州"
      ]
    },
    {
      "id": "haiwell-xm",
      "name": "厦门海为科技（Haiwell）",
      "fullName": "厦门海为科技有限公司（Xiamen Haiwell Technology Co., Ltd.）",
      "city": "厦门",
      "districts": [
        "厦门市集美区软件园三期 C03 栋 13–14 层（总部研发与技术支持中心，紧邻厦门理工学院集美校区）",
        "厦门市翔安区火炬高新区（翔安）产业区垵边南路 336-2 号 4 楼（制造中心）"
      ],
      "track": "高端装备与智能制造",
      "companyType": "2026 年国家级专精特新“小巨人”企业 / 国家级高新技术企业 / 2025 年厦门市未来产业骨干企业（2005 年成立，研发占比 50%+）",
      "coreProducts": [
        "国产自主可控 PLC 控制器与智联 PLC（逻辑控制、工业通信与远程运维）",
        "物联云 HMI 人机界面、智联 IPC、智联网关（Cloud Box）与智联中枢（TVBOX）",
        "Haiwell Cloud SCADA 免费云组态软件、海为云平台与工业物联网整体解决方案"
      ],
      "researchedAt": "2026-12-14",
      "lastTrackedAt": "2026-12-24",
      "recruitStatus2027": "watch",
      "trackingNote": "2026-12-24 巡检：官网招贤纳士第 1–2 页 HTTP 200，页内 19 个岗位发布时间仍为 2020-10 至 2022-03（属静态常年展位，含测试工程师、硬件开发、区域技术、STM32、生产储备干部），未见 2027 暑期独立简章；negotiable / rolling 维持，2027 年 3–5 月携海为 PLC/SCADA 仿真作品直联集美总部。",
      "trackingLogs": [
        {
          "date": "2026-12-24",
          "status": "watch",
          "summary": "核查 haiwell.com/job/ 第 1–2 页、about 及企业简介页均 HTTP 200；官网招聘列表未见 2026/2027 年新批次公告。翔安/海沧/集美人才网根站可达，原搜索查询路径返回 404，故第三方线索保持 unverified-lead 不伪造链接。"
        }
      ],
      "internshipProfile": {
        "internType": "官网「招贤纳士」与本地招聘平台（Boss 直聘/翔安人才网/海沧人才网）常年直招 + 应届生/日常实习随岗沟通（未见统一大三 8 周暑期夏令营专批，但总部就在集美软件园三期，具备极佳春季直联与就近跟岗协商条件）",
        "summer2MonthOk": "未见统一大三 8 周暑期夏令营网申公告；由于研发总部就在集美软件园三期 C03 栋（距厦门理工集美校区极近），建议 2027 年 3–5 月提前用海为免费 PLC/SCADA 软件做完小作品后，通过 Boss 直聘或致电官网招聘专线（0592-2230312 转 830）协商暑期 8 周技术支持、PLC 应用或软硬件测试实习",
        "durationReq": "未见统一 8 周硬性条款；中小型工控原厂通常更欢迎能稳定投入 2–3 个月以上（或暑期全勤 + 大四上就近衔接）的本地高校本科生",
        "weeklyDays": "官网明文公示标准工时：周一至周五 8:30–12:00、13:00–17:15（午休 1 小时，标准 5 天 8 小时周末双休）；另设周六技术值班（8:30–17:15，技术支持部门轮值）；具体实习出勤天数待直联确认",
        "openWindowRef": "参考 2025/2026：无固定大厂春招/暑期批次截点，官网招贤纳士与 Boss 直聘/厦门本地人才网全年滚动开放，3–5 月与 9–10 月是对接技术支持、测试与应届生岗位的活跃期",
        "conversionPolicy": "官方提供“海为学院”免费软件/视频教程与 PLC 工程师认证体系；实习表现优异且熟练掌握海为全系工控产品生态者，毕业季留任技术支持、区域技术或测试岗转化率高",
        "stipendNote": "实习生官方统一日薪未公开（待核实）；本地招聘平台（翔安人才网等）初级技术支持工程师参考月薪约 4,000–6,000 元/月（硬件/测试/研发岗面议或更高）；官网及本地平台显示配五险一金、岛内上下班免费通勤班车、法定带薪年假、年终奖及中秋博饼/尾牙福利",
        "summerFit": "negotiable",
        "windowGroup": "rolling",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "高匹配（集美软件园三期近校距离 + 国产 PLC/HMI/SCADA 原厂生态 + 5 天 8 小时标准作息，零门槛自学备考友好）",
        "reason": "海为科技是厦泉地区罕见的“国产 PLC + HMI + SCADA 云组态”全栈自主研发原厂（2026 年刚获国家级专精特新“小巨人”认定），研发人员占比超 50%，且总部就在集美区软件园三期 C03 栋，对厦门理工学院在校生通勤极为友好。更难得的是，海为官网直接提供全套免费 PLC 编程与 Cloud SCADA 组态软件及“海为学院”视频教程，哪怕没有个人硬件板卡，大三同学也能在电脑上完成仿真 Demo 并带作品直联争取暑期技术支持、应用调试或测试实习；且 5 天 8 小时（8:30–17:15）作息非常规范。"
      },
      "internshipAndRecruit": {
        "channels": [
          "厦门海为科技官网“招贤纳士”（https://haiwell.com/job/，招聘咨询专线：0592-2230312 转 830）",
          "Boss 直聘、翔安人才网（xianganrc.com）、集美人才网及海沧人才网搜“厦门海为科技有限公司”",
          "海为学院（https://help.haiwell.com/）技术社区及厦门本地高校物联网/自动化专场交流"
        ],
        "program": "海为学院免费工控认证体系 + 研发/技术支持一线师徒带教 + 产线/客服多路径发展",
        "timelineNote": "建议大三寒假或春季先从海为官网下载免费 PLC 编程软件与 Cloud SCADA 云组态软件，照着“海为学院”做出 1 个带 Modbus 通信与报警页面的控制仿真小项目；2027 年 3–5 月带上作品截图在 Boss 直聘直聊或致电 0592-2230312 转 830，精准沟通「集美软件园三期技术支持/PLC 应用/测试实习生」名额。",
        "benefits": [
          "官网明确公示 5 天 8 小时标准作息（8:30–12:00、13:00–17:15），并提供岛内上下班免费通勤班车",
          "按规定缴纳五险一金，享有法定带薪年假、年终奖及工龄补贴",
          "特色工控学习资源（海为学院全套免费手册/视频教程）及中秋博饼、尾牙抽奖、生日红包等团建福利"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "无流水线两班倒；总部研发、测试与技术支持常规实行 5 天 8 小时周末双休（8:30–17:15），其中技术支持部门官网明示设有周六技术值班（8:30–17:15，轮值调休）",
        "travelLevel": "集美研发总部与翔安制造中心实习以厦门本地为主、极少出差；注意区分官网「区域技术工程师」（明确标注全国各地长期驻点）与厦门本地总部岗位",
        "certNote": "不强制提前持电工证；但熟练使用海为免费 PLC/HMI/SCADA 组态工具或西门子/三菱任一主流 PLC，以及懂 Modbus/RS485 通信与基本示波器/EMC 常识会成为直接加分硬通货。"
      },
      "matchedRoles": [
        {
          "roleId": "plc-debug",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立大三暑期专批 JD · 参照海为科技官网「区域技术工程师（PLC/HMI/SCADA/电控柜设计）」任职要求折算",
          "officialTitles": [
            "PLC 与工业组态应用实习生（参照官网区域技术工程师职责折算）",
            "自动化解决方案与工控演示台调试助理（集美软件园三期）"
          ],
          "internTasks": "协助应用与技术支持团队用海为 PLC、物联云 HMI 及 Cloud SCADA 搭建行业测试/演示方案（如恒压供水、暖通、光伏采集等），核对测试台电控箱接线、I/O 点表与 Modbus 通信联调，并沉淀标准应用案例。",
          "responsibilities": [
            "协助编写与调试海为 PLC 梯形图/指令逻辑及 HMI 触摸屏、Cloud SCADA 云组态画面",
            "配合完成示范测试箱/电控柜低压配电核线、传感器信号测试及变频器/伺服通信联调",
            "协助整理自动化行业应用案例、标准程序示例及产品固件/组态兼容性验证记录"
          ],
          "skills": [
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【官网 JD 明确要求】熟练 PLC 编程与调试（懂西门子/三菱逻辑即可快速迁移海为 PLC，熟悉海为生态更优）"
            },
            {
              "name": "HMI 触摸屏与组态软件",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【官网 JD 明确要求】熟练人机界面（HMI）及 SCADA 组态画面开发与变量绑定"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【官网 JD 折算底线】能独立读懂工控演示箱与常规电控柜强弱电原理图"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "must",
              "detail": "【工控原厂核心】PLC、HMI、网关（Cloud Box）与第三方仪表/变频器联动高度依赖 Modbus-RTU/TCP 与 RS-485"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【工控调试底线】能快速判断通信掉线、寄存器地址错位还是外部接线异常"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【官网 JD 明确点名】官网要求熟练 CAD 绘图，能辅助绘制标准电控柜与接线图"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【官网 JD 明确要求】熟悉低压配电常识与常见继电器、开关电源、接触器选型应用"
            },
            {
              "name": "变频器与电机调试",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【招聘 JD 加分】本地技术支持招聘明确提及了解变频器与伺服驱动调试"
            }
          ],
          "interviewFocus": [
            "自驱与上手度核验：有没有提前去海为官网下过免费的 PLC/SCADA 软件试用或跑通一帧 Modbus-RTU 通信？",
            "基本功提问：PLC 开关量与模拟量（4–20mA / 0–10V）输入接线有什么区别？RS-485 通信不通怎么逐段排查？"
          ],
          "shiftWork": "5 天 8 小时周末双休（8:30–17:15，如挂技术支持组可能参与周六轮值调休）",
          "travelLevel": "厦门集美软件园三期/翔安基地为主（注意区别全国驻点型区域技术岗位）"
        },
        {
          "roleId": "tech-support",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立大三暑期专批 JD · 参照海为科技官网「区域技术工程师」及本地招聘「技术支持工程师」职责折算",
          "officialTitles": [
            "技术支持工程师助理 / 实习生（参照翔安人才网与官网职责折算）",
            "工控产品应用支持与 PLC 培训讲师助理"
          ],
          "internTasks": "协助海为技术支持团队受理客户关于 PLC、触摸屏、云盒与 SCADA 软件的技术热线与微信客服咨询，复现客户报错工程文件、协助编写“海为学院”应用教程与常见问题 FAQ，并配合研发对新软件/固件进行场景测试。",
          "responsibilities": [
            "协助处理海内外客户及销售团队对海为 PLC、HMI、SCADA 与云平台的日常技术咨询与远程排故",
            "协助编写标准应用案例文章、使用说明及“海为学院”产品培训讲义",
            "协助研发与测试团队对新推出的工控硬件、固件及云组态软件开展应用级联测并反馈优化建议"
          ],
          "skills": [
            {
              "name": "客户沟通与现场抗压",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【核心职责底线】需承接客户热线/微信客服咨询与培训讲解，要求耐心清晰、抗压稳健"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【核心职责底线】理解 PLC 梯形图、定时器/计数器/PID 及指令逻辑才能帮客户快速排错"
            },
            {
              "name": "HMI 触摸屏与组态软件",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【核心职责底线】掌握海为或通用 HMI/SCADA 组态软件界面与云端远程配置逻辑"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【远程诊断底线】能在无实物现场的情况下通过工程文件、抓包与参数核对精准定位问题根因"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【本地 JD 明确要求】具备良好的文字组织能力，能编写技术案例文章、FAQ 与培训教材"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【排故加分】能看懂客户发来的控制柜原理图，判断是外部接线干扰还是产品问题"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【高频咨询点】工业现场咨询量最大的正是 PLC 与第三方变频器/仪表的串口及以太网通信"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【本地 JD 明确加分】海为产品远销海外十余国，招聘明确标注“具备较好英语能力者待遇从优”"
            }
          ],
          "interviewFocus": [
            "情景模拟：如果一位设备厂客户打电话说“PLC 连不上变频器，产线停了很着急”，你前 3 分钟怎么引导提问和排查？",
            "表达与文档能力：能否把一个复杂工控功能（比如云组态远程报警）用通俗的图文步骤讲给初学者听？"
          ],
          "shiftWork": "5 天 8 小时（8:30–17:15，官网公示技术支持含周六 8:30–17:15 值班轮值）",
          "travelLevel": "极少出差（以集美总部远程热线、在线客服及内部样机复现为主）"
        },
        {
          "roleId": "ee-test",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立大三暑期专批 JD · 参照海为科技官网「测试工程师」与「硬件开发工程师（含板级调试与 EMC 测试）」JD 折算",
          "officialTitles": [
            "测试工程师（官网在招 · 嵌入式/PC/工控产品测试折算）",
            "硬件测试与 EMC 验证助理实习生"
          ],
          "internTasks": "协助硬件与测试团队对工控 PLC 主板、物联云 HMI 及网关样机执行供电纹波、数字/模拟量 I/O 精度、开关机稳定性及电磁兼容（EMC）摸底测试，记录示波器波形与 Bug 复现步骤。",
          "responsibilities": [
            "协助制定与执行 PLC/HMI/云组态软硬件功能、通信稳定性与边界异常测试用例",
            "协助操作示波器、万用表与逻辑分析仪测量板级电源纹波、串口波形及 I/O 响应时序",
            "配合硬件工程师开展新产品 EMC（浪涌/群脉冲/静电）摸底测试、问题复现与测试报告输出"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【官网硬件/测试底线】扎实的数字电路、模拟信号调理及单片机/电源基础"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "must",
              "detail": "【官网 JD 明确要求】会使用示波器、万用表、逻辑分析仪等常规硬件调试与测量工具"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网 JD 明确要求】规范编写测试要点、测试用例、缺陷报告并跟踪 Bug 闭环"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【测板底线】能读懂工控主板、接口隔离板与电源电路原理图定位测试探点"
            },
            {
              "name": "安规与 EMC 测试基础",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【官网 JD 明确点名】官网硬件开发及资深硬件 JD 均明确强调 EMC 测试与整改经验优先"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【工控测试加分】能用串口助手/逻辑分析仪抓取 RS-485/Modbus 报文验证通信丢包与抗干扰性"
            },
            {
              "name": "C 语言与自动化脚本基础",
              "category": "软件与脚本",
              "level": "plus",
              "detail": "【测试提效加分】懂 C 语言或自动化测试脚本有助于配合嵌入式软件/PC 上位机测试"
            },
            {
              "name": "Altium Designer 硬件/PCB 基础",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【硬件衔接加分】会看原理图和 PCB 走线（官网点名 DXP/Orcad 等 EDA 工具）有助定位 EMC 耦合点"
            }
          ],
          "interviewFocus": [
            "工控硬件特性提问：工业 PLC 的数字量输入与 RS-485 接口为什么要做光电/磁耦隔离和浪涌防护？",
            "实测细节：用示波器测开关电源纹波和抓 UART/485 通信波形时分别要注意什么？"
          ],
          "shiftWork": "5 天 8 小时周末双休（8:30–17:15，项目临近量产认证节点偶有加班）",
          "travelLevel": "极少出差（集中在集美软件园三期研发部与翔安制造中心）"
        }
      ],
      "prosAndCons": {
        "pros": [
          "集美软件园三期主场优势显著（紧邻厦门理工学院集美校区），2026 年国家级专精特新“小巨人”原厂，研发占比超 50%，能直接接触国产 PLC/HMI/SCADA 底层生态",
          "官网明文公示 5 天 8 小时标准作息（8:30–17:15）与岛内免费班车，且免费开放全套 PLC/云组态软件及“海为学院”视频课，学生零硬件成本即可做出面试敲门砖 Demo",
          "同时覆盖「PLC 应用调试」「技术支持」与「EMC/软硬件测试」三条线，对电气工程本科生的工控实践过渡极其友好"
        ],
        "watchouts": [
          "未设统一的大三 8 周暑期夏令营网申批，官网部分岗位发布时间较早且偏社招口径，2027 年春季需主动通过 Boss 直聘或招聘专线（0592-2230312 转 830）确认当期实习名额",
          "应聘技术支持与初级测试时起薪参照本地平台相对温和（约 4–6K/月档），且需明确避开「全国长期驻点型区域技术工程师」以免与预期留厦计划冲突"
        ]
      },
      "sources": [
        {
          "label": "厦门海为科技官网招贤纳士第 1 页（haiwell.com/job/，2026-12-24 实测 HTTP 200，含测试/硬件/区域技术岗及专线 0592-2230312 转 830）",
          "date": "2026-12-24",
          "sourceKind": "official-portal",
          "url": "https://haiwell.com/job/",
          "lead": null
        },
        {
          "label": "厦门海为科技官网招贤纳士第 2 页（haiwell.com/job/index.php?class1=36&page=2，含 EMC/开关电源要求、5 天 8 小时 8:30–17:15 公示及岛内免费班车）",
          "date": "2026-12-14",
          "sourceKind": "official-portal",
          "url": "https://haiwell.com/job/index.php?class1=36&page=2",
          "lead": null
        },
        {
          "label": "厦门海为科技官网关于海为（haiwell.com/haiwell1/show.php?id=610，含 2026 国家级专精特新“小巨人”、2025 厦门市未来产业骨干企业与 50%+ 研发占比）",
          "date": "2026-12-14",
          "sourceKind": "official-portal",
          "url": "https://haiwell.com/haiwell1/show.php?id=610",
          "lead": null
        },
        {
          "label": "厦门海为科技官网联系我们（haiwell.com/about/show.php?id=1，含集美软件园三期 C03 栋总部、翔安火炬产业区制造中心及周六技术值班公示）",
          "date": "2026-12-14",
          "sourceKind": "official-portal",
          "url": "https://haiwell.com/about/show.php?id=1",
          "lead": null
        },
        {
          "label": "Boss 直聘 / 翔安人才网 / 集美人才网 / 厦门工学院工业物联网校企合作线索（技术支持 4–6K/月、PLC 讲师/协助研发测试及五险一金/博饼福利）",
          "date": "2026-12-14",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "zhipin.com（Boss 直聘）/ xianganrc.com（翔安人才网）/ jimeirc.com（集美人才网）/ haicangrc.com（海沧人才网）/ xit.edu.cn（厦门工学院工业物联网校企合作），含技术支持工程师 4–6K/月参考薪资、PLC 认证讲师/协助研发测试职责、应届生产品助理及五险一金/中秋博饼/尾牙福利线索（大三 8 周暑期接纳度待 2027 春季直联核实）"
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "hengan-qz",
      "name": "恒安集团（晋江/泉州基地）",
      "fullName": "福建恒安集团有限公司（恒安国际 HKG: 1044 · 晋江安海镇恒安工业城总部及智能制造基地）",
      "city": "泉州",
      "districts": [
        "福建省泉州市晋江市安海镇恒安工业城（集团总部与核心生活用纸、妇幼卫生用品智能制造基地）",
        "注：集团在全国设 40+ 独立法人生产公司，且厦门湖里区恒安国际广场多为电商/市场/职能办公；电气设备与产线自动化主战场在晋江安海基地"
      ],
      "track": "高端装备与智能制造",
      "companyType": "港股主板上市公司 / 恒生指数成分股 / 国内生活用纸与妇幼卫生用品龙头民企（始创于 1985 年，固定资产 380 亿元）",
      "coreProducts": [
        "「心相印」「七度空间」「安尔乐」「安儿乐」等生活用纸及妇幼卫生用品高速连续自动化产线",
        "高速造纸机、全伺服卫生巾/纸尿裤复合产线及高精度分切包装机械电控系统（PLC / HMI / 变频与伺服驱动）",
        "ABB 码垛机械手、AGV 自动导引车与 MES + SCADA 数字化智能工厂中控系统"
      ],
      "researchedAt": "2026-12-15",
      "lastTrackedAt": "2026-12-25",
      "recruitStatus2027": "watch",
      "trackingNote": "2026-12-25 首次巡检：实测 hengan.com/column/62/ 与 hengan1.zhiye.com（/Campus、/Intern）均 HTTP 200，但北森门户接口当前返回 0 个在招岗位；2027 届「千帆计划」主要随秋招双选/高校就业网推进，未见 2028 届 2027 暑期 8 周专项，2027 年 3 月初复查春招补录。",
      "trackingLogs": [
        {
          "date": "2026-12-25",
          "status": "watch",
          "summary": "完成首轮动态巡检，补齐此前未巡检空缺。实测官网招聘页 hengan.com/column/62/ 与北森 hengan1.zhiye.com 均 HTTP 200，查询 GetJobAdPageList 接口各门户类型均返回 Total=0；高校端仍以 2027 届「千帆计划」生产管培生（参考 5–7K/月，部分口径 6–10K/月）宣讲为主，暂未开启 2028 届 2027 暑期 8 周专项，建议 2027-03 初复查春招及邮件直联。"
        }
      ],
      "internshipProfile": {
        "internType": "以秋/春「“千帆计划”校园招聘（生产管培生/设备方向）」及泉州本地院校产教融合/现代学徒制基地为主（暂未见面向外校大三本科生的统一 8 周暑期夏令营网申批）",
        "summer2MonthOk": "公开渠道未见面向 2028 届大三本科生的统一 8 周暑期夏令营公告；恒安工科类校外合作偏重长周期产教融合与「千帆计划」应届生产管培生，大三暑期仅做 8 周需在 2027 年 3–4 月尝试通过 zhaopin@hengan.com 或泉州人社校企对接会直联协商晋江基地设备助理跟岗",
        "durationReq": "未见统一 8 周暑期硬性条款；产线连续高速运转且「生产管培生」强调全链路机台操作、维护保养与精益生产实践，实际进厂锻炼周期偏长期连贯",
        "weeklyDays": "产线连续 24 小时生产模式下，生产/设备管培生下车间锻炼初期通常需配合白/夜两班倒或三班倒跟班；定岗后部分技术改善及中控管理岗可按正常作息或值班表轮换（具体待确认）",
        "openWindowRef": "参考 2025/2026：每年 9–12 月开展「千帆计划」秋招（进驻省内外工科院校宣讲并现场直面），3–5 月春季补录；官网 hengan1.zhiye.com 与 zhaopin@hengan.com 常年开放",
        "conversionPolicy": "依托「恒安创新学堂」内训机制与“专业 + 管理”双通道竞聘/技术等级评审体系；合作院校学徒/实习生及管培生经基层设备实践考核合格后可定岗设备工程或生产管理序列",
        "stipendNote": "未查到官方公开的大三 8 周暑期独立日薪标准（待核实）；各高校就业网（NCSS/NCU/FJUT 等）公开「生产管培生」本科校招参考月薪约 5,000–7,000 元/月（部分技术及区域口径达 5,000–10,000 元/月，年薪约 8–12 万量级），含年底双薪、五险一金、厂区员工宿舍及工作餐配套",
        "summerFit": "long-or-senior",
        "windowGroup": "autumn-watch",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "中匹配（晋江超大规模连续高速智造基地，PLC/伺服/OEE 实战体量大，但主通道为校招下车间管培且多涉初期倒班）",
        "reason": "恒安集团总部就在泉州晋江安海恒安工业城，产线大量使用高速全伺服复合设备、西门子/三菱/欧姆龙等主流 PLC、ABB 码垛机器人与 MES+SCADA 系统，对想深入快消品连续高速产线练就设备点检（TPM）、OEE 改善与 PLC 运维的工科生体量很大；但需要看清两点现实：一是公开未设大三 8 周暑期夏令营，二是「生产管培生」需从一线机台操作与维保起步并常涉两班/三班倒锻炼，更适合能接受车间一线节拍、瞄准秋招进泉州大厂定岗的同学。"
      },
      "internshipAndRecruit": {
        "channels": [
          "恒安集团官方招聘门户（https://hengan1.zhiye.com/）及官网加入我们（https://www.hengan.com/column/62/）",
          "官方招聘邮箱直投：zhaopin@hengan.com（邮件标题注明：姓名 + 期望地点晋江 + 投递岗位名称）",
          "“恒安集团招聘”微信公众号、国家大学生就业服务平台（ncss.cn）、省内高校宣讲会及 Boss 直聘/猎聘"
        ],
        "program": "“千帆计划”校园管培生 + 恒安创新学堂 + 专业/管理双通道技术评审与内部竞聘体系",
        "timelineNote": "若仅计划大三暑假做 8 周，切忌干等统招夏令营：建议 2027 年 3–4 月向 zhaopin@hengan.com 发送简历与电气原理图/PLC 课设摘要询问晋江安海基地暑期跟岗可能；主力冲刺节点则在 2027 年 9–11 月秋招季盯紧「生产管培生（设备/电气方向）」或质量研发类校招。",
        "benefits": [
          "晋江安海恒安工业城总部配套完善，为异地及管培生提供员工宿舍（或住勤补贴）及厂区工作餐",
          "依法缴纳五险一金，享年底双薪、定期健康体检、带薪年假及“恒安创新学堂”系统培训",
          "双通道职业晋升（内部竞聘管理通道 + 技术等级评审专业通道），留泉州就业体量与稳定性强"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "【重点提醒】快消品造纸及卫生用品产线多为 24 小时连续高速运转，生产管培生（设备方向）与一线电气运维在基层轮岗锻炼期通常需要适应白/夜两班倒或三班倒跟班，待转入技术技改或中控管理岗后方可过渡至常白班/值班制",
        "travelLevel": "晋江安海基地岗位以厂内车间维保、技改与中控运维为主，较少出差；但注意校招「生产管培生」网申时常标注工作地“全国（40+ 生产基地）”，投递及签约时须明确锁定“福建晋江总部”",
        "certNote": "校招管培生阶段不强制提前持电工证；但熟悉主流 PLC（西门子 S7/三菱/欧姆龙）、全伺服驱动与传感器排故、懂设备 TPM 点检及 OEE 核算会让面试明显占优（入职后涉车间高压/低压维护或需考取对应电工作业证）。"
      },
      "matchedRoles": [
        {
          "roleId": "fab-equip",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立大三暑期专批 JD · 参照恒安集团高校公开「生产管培生（设备方向）」校招简章与晋江基地设备运维职责折算",
          "officialTitles": [
            "生产管培生·设备方向（参照 NCSS/高校校招简章折算 · 本科 5–7K/月）",
            "高速产线电气设备运维与 TPM 点检助理"
          ],
          "internTasks": "深入晋江安海恒安工业城高速卫生用品/造纸车间，跟学产线设备日常点检、润滑与预防性保养（PM），协助技术员记录突发停机报警、参与设备安装改造调试验收及 OEE 精益改善统计。",
          "responsibilities": [
            "协助开展高速自动化生产线的电气与机械日常巡检、点检标准执行与预防性保养（TPM）",
            "配合设备工程师排查气动执行器、光电/接近传感器、变频器及热熔胶/分切单元突发故障，缩短停机时间",
            "协助整理设备备品备件台账、点检 SOP 与产线 OEE 停机损耗统计分析"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【产线运维底线】能读懂高速包装/复合机台电控柜主回路与安全联锁二次原理图"
            },
            {
              "name": "设备点检保养（PM）与 OEE 改善",
              "category": "产线设备运维",
              "level": "must",
              "detail": "【校招简章核心】简章明确要求学习设备点检保养、精益管理（TPM）及提升设备综合效率 OEE"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【连续产线底线】24 小时高速线容错率低，需具备快速隔离传感器、电机过载或控制信号故障的思路"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【设备维护底线】熟悉接触器、继电器、开关电源、急停安全模块与传感器等常损备件规格替换"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【运维规范底线】规范撰写设备故障复盘单、点检作业指导书（SOP）与备件消耗记录"
            },
            {
              "name": "机械识图与气动液压基础",
              "category": "产线设备运维",
              "level": "plus",
              "detail": "【机电结合加分】卫生用品与高速分切产线大量使用气动电磁阀、真空吸附与伺服传动机构"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【校招简章加分】会看 PLC 在线监控梯形图与 IO 状态可显著提升车间排故效率"
            },
            {
              "name": "变频器与电机调试",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【高速线加分】了解三相异步电机、变频调速与多段张力同步控制基础"
            }
          ],
          "interviewFocus": [
            "一线耐受力核验：高速快消产线需从基层机台操作、清洁点检与跟班倒班做起，你对车间一线环境与两班/三班倒的真实接受度如何？",
            "故障定位场景：如果一条高速包装机突然报张力异常或某工位光电误触发停机，你会按什么顺序与安全前提排查？"
          ],
          "shiftWork": "基层培养/运维跟班期通常需配合产线两班倒或三班倒（具体轮班周期依晋江对应事业部而定）",
          "travelLevel": "固定在晋江安海恒安工业城厂区内工作，基本不出差（投递时需确认分配基地为晋江而非外省分公司）"
        },
        {
          "roleId": "plc-debug",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立大三暑期专批 JD · 参照恒安集团晋江智能工厂自动化/电气工程师与 SCADA+MES 产线技改职责折算",
          "officialTitles": [
            "电气工程师 / 自动化工程师（参照恒安集团晋江产线自动化招聘口径折算）",
            "智能产线 PLC 与 SCADA 技改助理"
          ],
          "internTasks": "协助自动化工程师对晋江智能工厂高速产线及 ABB 码垛/AGV 衔接工位的 PLC 程序、HMI 画面与 SCADA 数据采集点表进行核对、局部技改调试与 MES 联网状态验证。",
          "responsibilities": [
            "协助开展产线自动化设备（PLC、HMI 触摸屏、变频/伺服驱动及传感链路）程序优化、参数核对与技改调试",
            "配合新引进或改造设备电控柜安装接线核查、I/O 信号联调及出厂/进厂验收测试",
            "协助跟进车间 MES + SCADA 数字化中控系统设备状态数据采集与报警逻辑梳理"
          ],
          "skills": [
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【自动化核心】熟练掌握西门子 S7 系列、三菱或欧姆龙等主流 PLC 逻辑编程与硬件组态"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【技改底线】能对照多页复杂产线电控图纸定位 PLC 模块地址、伺服使能与安全回路"
            },
            {
              "name": "HMI 触摸屏与组态软件",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【中控协同核心】熟悉产线 HMI 画面参数设定及 SCADA 监控报警变量映射"
            },
            {
              "name": "变频器与电机调试",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【产线控制底线】理解变频器参数整定、伺服/步进电机驱动控制与高速同步基本概念"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【调试底线】能定位工业现场由总线丢包、电磁干扰或硬件接线松动引起的自动化联锁异常"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【智能工厂加分】用于打通底层 PLC、仪表传感器、码垛机器人与 SCADA 数据采集网关"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【技改绘图加分】新设备改造与线号变更需同步修订电气原理图与端子图"
            },
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "plus",
              "detail": "【工科基础】理解强弱电隔离、模拟量 4–20mA 抗干扰接地与电源分配"
            }
          ],
          "interviewFocus": [
            "PLC 与产线节拍：在高速流水线上，开关量/高速计数器信号与变频伺服调速通常是如何协同配合的？",
            "数字工厂认知：底层 PLC、中控 SCADA 与车间 MES 系统各自承担什么角色，数据是如何逐级上传的？"
          ],
          "shiftWork": "自动化技改与中控支持岗以白班为主，但在产线停机窗口抢修或新线改造联调阶段需配合车间夜班/周末停机时间调试",
          "travelLevel": "以晋江安海恒安工业城智能工厂内部为主，极少外出出差"
        }
      ],
      "prosAndCons": {
        "pros": [
          "港股恒生指数成分股与晋江本地千亿市值消费制造龙头，规模稳定、抗周期能力强，晋江安海工业城生活与宿舍食堂配套成熟",
          "智能制造升级体量可观：产线集成大量西门子等主流 PLC、全伺服驱动、ABB 码垛机械手、AGV 及 MES+SCADA 数字化中控，电气/自动化历练场景真实硬核",
          "校招「生产管培生」通道明确招收电气工程及其自动化本科生（参考 5–7K/月起、年底双薪、五险一金），不盲目卡 985/211 门槛"
        ],
        "watchouts": [
          "未见面向大三在校生的统一 8 周暑期夏令营网申批；且「生产管培生」培养初期通常要下车间跟班适应两班倒或三班倒（24 小时连续产线特性）",
          "校招岗位常标注工作地点“全国（40+ 生产公司）”，厦门/泉州本地求职务必在面试和签约前明确锁定“晋江总部”，避免被调剂至外省基地"
        ]
      },
      "sources": [
        {
          "label": "恒安集团官网集团介绍（hengan.com/column/20/，含创立时间、380 亿固定资产、港股上市与晋江安海镇恒安工业城总部）",
          "date": "2026-12-15",
          "sourceKind": "official-portal",
          "url": "https://www.hengan.com/column/20/",
          "lead": null
        },
        {
          "label": "恒安集团官网加入我们（hengan.com/column/62/，含官方招聘邮箱 zhaopin@hengan.com 及投递格式要求）",
          "date": "2026-12-15",
          "sourceKind": "official-portal",
          "url": "https://www.hengan.com/column/62/",
          "lead": null
        },
        {
          "label": "恒安集团官网人才战略（hengan.com/column/63/，含内部竞聘管理通道与技术评审专业双通道机制）",
          "date": "2026-12-15",
          "sourceKind": "official-portal",
          "url": "https://www.hengan.com/column/63/",
          "lead": null
        },
        {
          "label": "恒安集团官网联系我们（hengan.com/column/47/，含福建省晋江市安海镇恒安工业城总部地址与 0595-85708888 电话）",
          "date": "2026-12-15",
          "sourceKind": "official-portal",
          "url": "https://www.hengan.com/column/47/",
          "lead": null
        },
        {
          "label": "恒安集团官方招聘门户（hengan1.zhiye.com，北森官方校招/社招网申主入口）",
          "date": "2026-12-15",
          "sourceKind": "official-portal",
          "url": "https://hengan1.zhiye.com/",
          "lead": null
        },
        {
          "label": "NCSS/高校就业网「千帆计划」生产管培生简章及晋江智造产线/本地实训线索（含 5–7K/月校招参考薪资、PLC/ABB/MES+SCADA 与车间倒班特征）",
          "date": "2026-12-15",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "ncss.cn（国家大学生就业服务平台）/ ncu.edu.cn & fjut.edu.cn & lzu.edu.cn & xujc.com（高校就业网恒安「千帆计划」生产管培生简章：本科机械电气/自动化，设备操作维保与精益管理，5–7K/月及五险一金/双薪/食宿）/ qzqgxy.com（泉州轻工职业学院等本地产教融合基地线索）/ 晋江智能工厂报道（ABB 码垛机械手、AGV 与 MES+SCADA 数字化改造，大三 8 周暑期接纳度待春季邮箱直联确认）"
        }
      ],
      "cities": [
        "泉州"
      ]
    },
    {
      "id": "huadian-xm",
      "name": "厦门华电开关",
      "fullName": "厦门华电开关有限公司（Xiamen Huadian Switchgear Co., Ltd.）",
      "city": "厦门",
      "districts": [
        "厦门市湖里区火炬高新区火炬园马垄路 453 号（岛内总部、研发中心及火炬制造基地）",
        "厦门市湖里区围里基地（另于浙江嘉兴设制造基地，三大基地总建面超 6.4 万㎡）"
      ],
      "track": "电力电子/储能与配电",
      "companyType": "中外合资国家级高新技术企业 / 国家级专精特新“小巨人”企业 / 福建省科技小巨人领军企业（2002 年成立，注册资本 3.5 亿元）",
      "coreProducts": [
        "VEP / FEP 户内固封式真空断路器与 SF6 断路器（国内固封式断路器先行者，国网/南网核心供应商）",
        "KYN28 / AMS 中压铠装移开式开关柜、GFM / Airgear 无六氟化硫环保气体绝缘金属封闭开关设备与环网柜",
        "高压 GIS 预制舱、配网自动化及 iEDS 智能专家诊断系统（服务电网、储能、风电、算力中心等场景）"
      ],
      "researchedAt": "2026-12-15",
      "lastTrackedAt": "2026-12-25",
      "recruitStatus2027": "open-campus",
      "trackingNote": "2026-12-25 首次巡检：官网招聘页（job.html 第 1–4 页共 27 岗，最新 2026-12-01）与新闻页（11-27）均无更新，仍为 27 届 9 类校招（含技术储备工程师 20 人）及社招；暂未见 2028 届 2027 暑期/日常实习独立岗位，2027 年 4–5 月可直投 recruitment@huadianswg.cn 协商。",
      "trackingLogs": [
        {
          "date": "2026-12-25",
          "status": "open-campus",
          "summary": "完成首轮动态巡检，补齐此前未巡检空缺。实测 huadianswg.com/cn/talent/recruitment/job.html（p1–p4）、news/923.html 与 job/105.html 均 HTTP 200；在招列表仍维持 2026-12-01 批次（9 个 27 届校招岗 + 18 个社招岗），未见 2028 届暑期或日常实习专批，建议 2027-04 上旬再查官网及 Boss 直聘/实习僧。"
        }
      ],
      "internshipProfile": {
        "internType": "官网以「校招（27 届应届生）· 技术储备工程师（20 人）/ 质量 / 海外支持」及社招开关柜设计为主；第三方平台（实习僧/Boss 直聘）春夏偶释「助理工程师」日常/暑期实习名额，需春季邮件或直聘主动沟通协商",
        "summer2MonthOk": "官网暂未单设「大三 8 周暑期夏令营」统一网申通道；因总部就在厦门岛内湖里火炬园（马垄路 453 号）且校招主力岗「技术储备工程师」年招 20 人，建议 2027 年 4–5 月发简历至官方邮箱 recruitment@huadianswg.cn 或在实习僧/Boss 直聘主动协商 8 周暑期设计/质量/技术支持助理实习",
        "durationReq": "官网未公布统一 8 周硬性实习条款；研发中心与工程/质量部日常助理实习通常更偏好连续 2–3 个月以上以熟悉 KYN/GIS 产品图档与试验流程",
        "weeklyDays": "研发、工程设计、质量及职能部门常规实行标准双休常白班制；产线检验或项目现场支持按交付节点调休（具体实习周出勤天数待与 HR 确认）",
        "openWindowRef": "参考 2025/2026：官网每年 9 月上旬启动新一届校招（如 2026-09-08 启动 2027 届校招），官网招聘页（如 2026-12-01 持续在招）全年更新；5–6 月适合盯紧实习僧/Boss 直聘及官方邮箱争取暑期助理席位",
        "conversionPolicy": "官方建有“华电开关学院”（2006 年设立，含职业/专业/语言三类培训）及「6–12 个月跨部门轮岗 + 导师带教」机制；校招「技术储备工程师」轮岗后可双向定岗电气设计、工艺或技术服务工程师，前置实习生表现优秀可衔接秋招优先录用",
        "stipendNote": "官方未公开独立暑期实习日薪数额（待核实）；第三方招聘平台显示本科应届/技术储备参考月薪约 4.5K–8K/月（社招成熟研发 7–10K+）；官网 2026-09-08 校招简章明文公示正式员工享六险一金、补充医疗、年底双薪、年终分红、人才公寓、免费工作餐及交通通讯补贴",
        "summerFit": "negotiable",
        "windowGroup": "rolling",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "高匹配（厦门岛内专精特新“小巨人”中高压开关龙头，与 ABB/施耐德形成翔安外企 vs 岛内本土配电最强对照）",
        "reason": "厦门华电开关就在厦门岛内湖里区火炬园马垄路 453 号（紧邻翔安/岛内交通枢纽，通勤便利），与 ABB 厦门工业中心、施耐德电气（厦门）同属中高压成套开关柜与断路器主赛道，且官网 2026-12-01 仍在密集招收 2027 届电气工程/电力系统/机电类本科生（仅「技术储备工程师」就开出 20 人需求，另有过程质量、产品质量、海外支持、国内/海外销售各 2–5 人），对口度极高。同时它极强调 KYN 开关柜一次/二次原理图、IEC/GB/DL 标准、英语读写以及 8D/PFMEA 质量试验能力，非常适合与 ABB/施耐德一并作为厦门配电方向重点攻克目标。"
      },
      "internshipAndRecruit": {
        "channels": [
          "厦门华电开关官网招聘信息页（https://www.huadianswg.com/cn/talent/recruitment/job.html）及 2027 校招公告（news/923.html）",
          "官方校招/社招直投邮箱：recruitment@huadianswg.cn（咨询电话：0592-5798635；命名：投递岗位 + 姓名 + 毕业院校 + 专业）",
          "实习僧（shixiseng.com）、Boss 直聘、猎聘搜“厦门华电开关有限公司”"
        ],
        "program": "华电开关学院（职业/专业/语言培训）+ 总经办直属「技术储备工程师（6–12 个月跨部门轮岗 + 导师带教）」双通道",
        "timelineNote": "建议大三下（2027 年 4–5 月）对照 KYN28/KYN61 开关柜一次方案与二次防跳/继保回路整理一份识图笔记，通过 Boss 直聘/实习僧及 recruitment@huadianswg.cn 主动争取岛内火炬园「电气设计/质量试验/海外支持助理实习」；若未排上暑期短岗，2027 年 9 月初务必第一时间投递「校招 | 技术储备工程师（20 人）」。",
        "benefits": [
          "官网 2026-09-08 校招简章明文标注：六险一金 + 补充医疗保险 + 年底双薪 + 年终分红 + 每年多次调薪",
          "提供免费工作餐、人才公寓、年度体检、交通与通讯补贴，以及中秋博饼、体育俱乐部等关怀活动",
          "依托华电开关学院不定期提供英语语言培训与电科院/西高院/交大联合前沿技术交流"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "技术储备工程师、研发设计、质量工程与海外支持均无电子厂流水线 12 小时两班倒，常规执行标准双休常白班制（交付或型式试验抢节点时按项目配合加班）",
        "travelLevel": "总部电气设计、研发与质量试验以厦门火炬园/围里基地为主；「技术储备工程师」轮岗现场攻坚及「海外支持/销售工程师」明确需适应国网/南网或国内外短期项目出差",
        "certNote": "校招/实习阶段不强制提前持高压电工证；但官网充气柜 QC 岗位明确标出“电工证、电工进网作业许可证优先，CET-4”，且几乎所有 27 届电气校招岗都硬性要求「良好的英语听说读写能力」。"
      },
      "matchedRoles": [
        {
          "roleId": "equip-elec",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立大三暑期专批 JD · 参照官网 2026-12-01 在招「校招 | 技术储备工程师（20人）」及「开关柜高级电气设计工程师」职责折算",
          "officialTitles": [
            "校招 | 技术储备工程师·电气设计/研发轮岗方向（官网在招 20 人）",
            "开关柜电气设计助理实习生（参照 PDS-AIS 二次设计与一次方案图职责折算）"
          ],
          "internTasks": "协助工程部与研发中心梳理中压 AIS/GIS 开关柜（如 KYN28/KYN61）一次方案图、二次原理图、BOM 元器件选型表及标准技术文档，在导师带领下参与 CAD/CAE 制图核对与样机联调跟踪。",
          "responsibilities": [
            "协助开展高低压开关柜（KYN/AMS/环网柜）电气一次方案与二次控制保护原理图、接线图绘制与标准化归档",
            "配合完成技术协议评审资料整理、元器件选型配置核对与工程设计 BOM 输出",
            "协助跟进车间装配及客户 FAT（工厂验收测试）阶段暴露的电气二次回路与接线技术问题"
          ],
          "skills": [
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "must",
              "detail": "【官网核心壁垒】官网电气设计 JD 明确要求熟悉开关柜一次方案图、二次原理图设计、IEC/GB/DL 标准及继电保护知识"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【官网 JD 折算底线】能独立读懂断路器分合闸控制、防跳回路与综保接入二次图"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【官网 JD 明确要求】技术储备岗明文要求负责或协助 CAD/CAE 图纸绘制及开关柜电气设计软件应用"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【官网 JD 明确要求】研发及设计岗均强调结合中低压开关与二次元器件开展配柜选型与标准化降本"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网 27 届统考要求】技术储备工程师与校招简章全部明文要求“良好的英语听说读写能力”"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【官网 JD 明确要求】技术储备岗需协助完成生产图纸细化、技术文档及方案响应文件编制"
            },
            {
              "name": "EPLAN 电气设计软件",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【跨企对标加分】在开关柜二次标准化与项目数据库设计中熟练用 EPLAN 相比 ABB/施耐德同样通用"
            },
            {
              "name": "SolidWorks 机械识图基础",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【跨部门协同加分】官网工艺/结构岗明确使用 SolidWorks，会看三维柜体装配图有助避免电气干涉"
            }
          ],
          "interviewFocus": [
            "中压开关柜专业底细：KYN28 中置式开关柜里“五防”联锁一般指哪五防？断路器二次回路里的防跳继电器起什么作用？",
            "跨界与英语考量：为什么本科愿投「技术储备工程师」轮岗？遇到英文技术协议或 IEC 标准条款时能否独立摘出关键参数？"
          ],
          "shiftWork": "标准双休常白班制（研发样机验证或重点项目出厂验收节点配合加班）",
          "travelLevel": "设计助理以厦门湖里区火炬园总部为主；转入技术储备轮岗后需配合国网/南网现场技术交底"
        },
        {
          "roleId": "ee-test",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立大三暑期专批 JD · 参照官网 2026-12-01 在招「校招 | 产品质量工程师」「校招 | 过程质量工程师」职责折算",
          "officialTitles": [
            "校招 | 产品质量工程师 / 过程质量工程师（官网质量部在招各 2 人 · 明确招电气/电力系统本科）",
            "开关柜出厂试验（FAT）与质量验证实习生"
          ],
          "internTasks": "协助质量部与测试中心完成中低压开关柜及断路器质量改进试验、监督性试验与海外项目 FAT（工厂验收测试）问题清单跟踪，配合梳理 S9（漏气、绝缘击穿、拒分）关键工序控制数据与 8D 改善报告。",
          "responsibilities": [
            "协助开展开关设备质量改进试验、产品监督性试验及型式试验辅助记录与异常跟踪",
            "配合海外项目及国网/南网项目出厂验收（FAT）检查，整理测试问题清单并推动责任部门整改闭环",
            "协助维护过程质量控制体系文件（PFMEA、PCP、检验标准）及客户现场质量异常统计分析"
          ],
          "skills": [
            {
              "name": "质量工具与 8D/RCA 分析",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网质量部核心】质量部岗位明确要求运用 QC7 大手法、8D、PFMEA、PCP 与根因分析推动问题闭环"
            },
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "must",
              "detail": "【官网 JD 明确指向】过程质量岗点名控制“漏气、绝缘击穿、拒分”三大核心缺陷并监督试验"
            },
            {
              "name": "安规与 EMC 测试基础",
              "category": "仪器测试",
              "level": "must",
              "detail": "【高压绝缘与试验核心】开关柜出厂与型式试验高度关注工频耐压、绝缘击穿间隙及二次抗干扰保护"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网 JD 明确要求】需编制检验标准、FAT 问题清单及质量改进试验跟踪报告"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网 JD 明确要求】过程质量工程师直接负责海外项目质量管理与 FAT 沟通，要求良好英语听说读写"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【排故加分】执行“拒分/拒合”缺陷分析时须对照二次原理图核查控制链路"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【试验加分】辅助测试断路器分合闸线圈电压波形、机械特性及二次回路通断排查"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【试验闭环加分】能够结合现场客诉复现与实验台测试快速定位设计还是装配问题"
            }
          ],
          "interviewFocus": [
            "核心质量风险理解：为什么开关柜制造特别盯防“漏气、绝缘击穿、拒分”三类缺陷，分别可能由哪些电气或工艺因素诱发？",
            "质量分析方法：如果一批开关柜在 FAT 出厂测试时出现分闸动作偶发延迟，你会怎样用 8D 或鱼骨图展开排查？"
          ],
          "shiftWork": "质量工程与试验部门常规标准双休常白班（批量紧急交付或海外 FAT 集中验收期需配合进度加班）",
          "travelLevel": "以厦门火炬园/围里工厂检验试验室及产线为主，极少长期驻外（偶随重点质量问题或客户验收沟通）"
        },
        {
          "roleId": "tech-support",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立大三暑期专批 JD · 参照官网 2026-12-01 在招「校招 | 海外支持工程师（2人）」「国内/海外销售工程师」职责折算",
          "officialTitles": [
            "校招 | 海外支持工程师（官网服务中心在招 2 人 · 电气/机械本科）",
            "校招 | 国内/海外销售工程师·售前技术方案方向（官网在招各 5 人）"
          ],
          "internTasks": "协助服务中心与商务技术团队制作海外/国内开关设备作业指导书与培训资料、登记跟踪 PLM 服务平台现场问题单、协助将客户招标文件转化为标准开关柜单线图与参数响应表。",
          "responsibilities": [
            "协助编制开关柜与断路器服务支持流程、作业指导书、安装调试指导视频及客户工厂培训材料",
            "协助在 PLM 服务平台登记与推动解决电网及海外工程项目现场技术反馈问题",
            "配合技术方案与报价团队核对单线图、填写技术参数表及响应技术偏离说明"
          ],
          "skills": [
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网 JD 硬性要求】服务中心与海外业务岗面向全球五大洲项目，明确要求良好英语听说读写能力"
            },
            {
              "name": "客户沟通与现场抗压",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网 JD 明确要求】需对接电网/海外客户答疑、组织工厂培训及处理现场突发服务需求"
            },
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "must",
              "detail": "【技术支持底线】系统掌握高低压开关柜与断路器技术原理才能准确回应客户选型与运行咨询"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【方案与售后底线】需读懂一次单线图、技术参数表及现场二次控制图以便远程或现场指导"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网 JD 明确要求】明确负责作业指导书制作、PLM 问题记录与技术响应文件编制"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【现场服务加分】协助排查配电设备投运或调试现场的分合闸、信号及保护异常"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【售前支持加分】协助投标与报价阶段核对断路器额定参数、开断容量与配柜附件"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【智能配电加分】华电已推出配网自动化与 iEDS 智能专家诊断系统，了解工业通信更易跟进智能化项目"
            }
          ],
          "interviewFocus": [
            "出差与跨文化沟通：官网海外支持与国内/海外销售岗均明确要求适应短期国内外项目出差，英文技术表达基础如何？",
            "方案转化模拟：拿到一份客户配电一次系统图和招标参数表时，你会重点核对哪些关键电气参数（额定电压/电流/短路开断电流等）？"
          ],
          "shiftWork": "常规标准双休常白班（海内外现场服务支持期需按项目工期及跨时区沟通灵活调整）",
          "travelLevel": "厂内作业指导书与 PLM 跟踪期间在厦门办公；正式岗及现场指导阶段需适应短期国内外项目出差"
        }
      ],
      "prosAndCons": {
        "pros": [
          "位于厦门岛内湖里火炬园（马垄路 453 号），通勤便捷；中外合资国家级专精特新“小巨人”，国网/南网核心供应商，研发占比超 5% 且福利扎实（六险一金、年底双薪、人才公寓、免费工作餐）",
          "对电气工程本科校招极其友好且口径清晰：官网 2026-12-01 公开在招「技术储备工程师（20 人）」及质量/海外支持/销售多条电气本科赛道，并配华电开关学院 6–12 个月跨部门轮岗",
          "与 ABB 厦门工业中心、施耐德电气（厦门）形成完美横向对照——同样主打中高压开关柜（KYN/AIS/GIS/环网柜）与 IEC/GB 标准，但本土总经办储备通道对双非应用型本科生接纳窗口更直观"
        ],
        "watchouts": [
          "官网暂未单独设立面向大三学生的 8 周暑期夏令营专区，直接公示的均为 27 届应届校招与社招岗位；想大三暑假进厂须在春季通过官方邮箱（recruitment@huadianswg.cn）或实习僧/Boss 直聘主动争取助理名额",
          "几乎所有 27 届电气校招岗都把「良好的英语听说读写能力」列为明确要求，且质量/研发线强绑定中压开关一次/二次回路、IEC/GB/DL 标准及 8D/PFMEA 质量方法，大三须提前补强专业英语与开关柜回路基础"
        ]
      },
      "sources": [
        {
          "label": "厦门华电开关官网 2027 届校园招聘启动公告（huadianswg.com/cn/news/923.html，2026-09-08 发布，含四大职类、六险一金/人才公寓/免费工作餐与 0592-5798635）",
          "date": "2026-12-15",
          "sourceKind": "campus-notice",
          "url": "https://www.huadianswg.com/cn/news/923.html",
          "lead": null
        },
        {
          "label": "厦门华电开关官网招聘信息汇总页（huadianswg.com/cn/talent/recruitment/job.html，2026-12-01 更新，含校招与社招全部在招列表）",
          "date": "2026-12-15",
          "sourceKind": "official-portal",
          "url": "https://www.huadianswg.com/cn/talent/recruitment/job.html",
          "lead": null
        },
        {
          "label": "厦门华电开关官网「校招 | 技术储备工程师（27届应届生）」JD（job/105.html，总经办直属 20 人、6–12 月跨部门轮岗与 CAD/CAE/样机测试职责）",
          "date": "2026-12-15",
          "sourceKind": "campus-notice",
          "url": "https://www.huadianswg.com/cn/talent/recruitment/job/105.html",
          "lead": null
        },
        {
          "label": "厦门华电开关官网「校招 | 过程质量工程师（27届应届生）」JD（job/113.html，含海外项目 FAT 跟踪与 S9 漏气/绝缘击穿/拒分控制）",
          "date": "2026-12-15",
          "sourceKind": "campus-notice",
          "url": "https://www.huadianswg.com/cn/talent/recruitment/job/113.html",
          "lead": null
        },
        {
          "label": "厦门华电开关官网「校招 | 海外支持工程师（27届应届生）」JD（job/110.html，含 PLM 问题跟踪、指导书制作与国内外现场指导）",
          "date": "2026-12-15",
          "sourceKind": "campus-notice",
          "url": "https://www.huadianswg.com/cn/talent/recruitment/job/110.html",
          "lead": null
        },
        {
          "label": "厦门华电开关官网公司介绍（huadianswg.com/cn/aboutus.html，含国家级专精特新“小巨人”、三大基地、405 件专利与 5%+ 研发投入）",
          "date": "2026-12-15",
          "sourceKind": "official-portal",
          "url": "https://www.huadianswg.com/cn/aboutus.html",
          "lead": null
        },
        {
          "label": "实习僧 / Boss 直聘 / 猎聘历史实习与薪酬参考线索（助理工程师实习、4.5–8K/月本科校招参考与双休作息）",
          "date": "2026-12-15",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "shixiseng.com（实习僧偶释「助理工程师」实习线索）/ zhipin.com（Boss 直聘）/ liepin.com（猎聘）/ jobui.com（职友集），含本科应届技术储备 4.5–8K/月参考薪资及双休常白班线索（2027 年大三 8 周暑期接纳度待春季邮箱 recruitment@huadianswg.cn 或直聘沟通核实）"
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "hprt-xm",
      "name": "厦门汉印实业",
      "fullName": "厦门汉印实业有限公司（厦门汉印股份有限公司制造体系 · HPRT / Hanin / iDPRT）",
      "city": "厦门",
      "districts": [
        "厦门市湖里区艾德航空工业园 8 号楼 4 楼 / 高崎南十二路 8 号（汉印股份总部及研发中心，厂房面积 14,824㎡）",
        "厦门市同安区榕源路 96 号 2 号厂房（同安生产基地，厂房面积 21,056㎡；汉印实业工商注册于翔安火炬产业区同龙二路 581 号 615B）"
      ],
      "track": "高端装备与智能制造",
      "companyType": "国家级制造业单项冠军示范企业 / 国家级专精特新“小巨人” / 2025 国家企业技术中心（民营智能打印与物联硬件龙头，近 2000 名员工、400+ 研发人员）",
      "coreProducts": [
        "PRT 热敏打印机芯与打印模组（自 2008 年打破国外垄断，连续 7 年全球市场份额第一，22 条机芯产线）",
        "HPRT / Hanin 商用票据与电子面单打印机（服务顺丰/EMS/菜鸟/京东超百万台）、工业打码机（TTO/激光）、数码印花机及工业/家用 3D 打印机",
        "iDPRT 智能物联条码打印、扫描枪、PDA、RFID、AI 视觉商用衡器与称重包装自动化设备（同安/湖里含 25 条整机线、7 条 SMT 线）"
      ],
      "researchedAt": "2026-12-16",
      "lastTrackedAt": "2026-12-25",
      "recruitStatus2027": "watch",
      "trackingNote": "2026-12-25 巡检：实测 haningroup.com、hprt.com.cn/QiYeJieShao.html 及北森门户 hprt1.zhiye.com/Campus、/Social 与 job.xmut.edu.cn 均 HTTP 200。未见 2028 届暑期专项与官方日常测试/技术支持实习公告，北森校招岗届别及 2027 届补录态未核验；核实与厦门理工确有产学研与活动互动，但网传「汉航班」说法存疑（无官方证据），建议 2027-03 上旬通过校内渠道与双选会人工复核。",
      "trackingLogs": [
        {
          "date": "2026-12-25",
          "status": "watch",
          "summary": "互补巡检 + URL 实测：确认 haningroup.com、hprt.com.cn 与 hprt1.zhiye.com/Campus、/Social 均 HTTP 200；未见 2028 届暑期及明确在招日常实习，澄清「汉航班」线索存疑并标注未核实，建议 2027-03 上旬复查厦理春季双选会。"
        }
      ],
      "internshipProfile": {
        "internType": "官方北森门户（hprt1.zhiye.com）以应届校招（硬件工程师、嵌入式软件、结构助理、管培生）及社招测试/硬件为主；另通过厦门理工产学研对接及本地高校实验室/第三方平台（Boss直聘/猎聘）释出测试与工程助理岗位，未设统一大三 8 周暑期夏令营专区",
        "summer2MonthOk": "官网暂未单设面向 2028 届大三本科生的统一 8 周暑期夏令营批；但总部就在厦门湖里且同安设大型制造基地、官网明确设研发中心「测试部（可靠性测试）」与「工程部（试产/工装治具）」，建议 2027 年 4–5 月通过学校专场对接或 Boss直聘/猎聘主动联系 HR 协商 8 周暑期测试或工程助理跟岗",
        "durationReq": "未见统一 8 周暑期硬性条款；研发硬件与可靠性测试岗更偏好 2–3 个月以上连续出勤以熟悉样机迭代与测试标准",
        "weeklyDays": "研发及职能部门常见标准五天或视项目交付阶段存在加班（部分职场反馈历史上部分岗位曾涉大小周或项目冲刺加班，面试须当场核实当下工作制与实习周出勤天数）",
        "openWindowRef": "参考 2025/2026：北森招聘门户（hprt1.zhiye.com）全年挂出「校园招聘」与「社会招聘」职位（2026-12 实时在招 13 个职位，含校招硬件/嵌入式/结构/管培与社招测试工程师）；秋招 9–11 月、春招 3–5 月进驻省内高校双选会",
        "conversionPolicy": "官方设有应届「管培生（J10442 / 业务 J10441）」轮岗培养计划及校招研发导师带教机制；通过省内高校实验室合作（如嘉庚学院联合实验室）或春季实习表现优秀者，可衔接秋招优先录用",
        "stipendNote": "官方未公布独立大三 8 周暑期实习日薪标准（待核实）；参考校招/社招公开口径，薪资结构为“基本薪资 + 绩效奖金 + 年终奖/13 薪（视绩效）”，缴纳五险一金并设节日福利、定期体检及部分园区食堂/班车配套",
        "summerFit": "negotiable",
        "windowGroup": "rolling",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "中高匹配（厦门本地千人级硬件与打印设备龙头，硬件测试、模数电排故及产线工装治具对口，但偏弱电/电子电路而非强电配电网）",
        "reason": "汉印在湖里和同安拥有总计超 3.5 万㎡（官网 10 万㎡集团产线规划）研发与制造基地，且与厦门理工学院存在长期产学研合作及专场招聘交集。其官方招聘的「硬件工程师（校招）(J10435)」「测试工程师(J10093)」「管培生（业务）(J10441)」及官网列出的「测试部」「工程部（试产与工装治具）」非常贴合电气工程本科生切入硬件测试、产品可靠性验证、产线工装电气及技术支持；但要注意其主产品属于热敏打印/数码印花/智能终端等消费与商用机电硬件，强电高压/配电网属性极弱，核心看重模数电基础、示波器/测试报告、工装夹具与跨部门沟通。"
      },
      "internshipAndRecruit": {
        "channels": [
          "汉印股份官方北森招聘门户（https://hprt1.zhiye.com/ ，含 /Campus 校招与 /Social 社招）",
          "汉印官网联系与技术支持入口（https://www.haningroup.com/cn/contact.html ，客服热线 400-766-7666 / cs1@hprt.com）",
          "厦门理工学院就业信息网专场宣讲会、猎聘（公司页 13444053）、Boss 直聘、前程无忧搜“厦门汉印”"
        ],
        "program": "研发中心分部带教（软硬件部 / 测试部 / 工程部）+「管培生（业务/技术/供应链轮岗）」培养机制",
        "timelineNote": "若想大三暑假入厂做 8 周，2027 年 4–5 月务必同步在 Boss 直聘/猎聘沟通汉印 HR 并关注厦门理工校内专场，优先瞄准「测试工程师助理」或「工程部试产/工装支持」；若目标秋招正式岗位，2027 年 9 月直接投递 hprt1.zhiye.com/Campus 的「硬件工程师（校招）」或「管培生」。",
        "benefits": [
          "国家级制造业单项冠军与 2025 国家企业技术中心平台背书，硬件与机电整机研发测试体系完整（800+ 项专利）",
          "依法缴纳五险一金，享基本薪资 + 绩效奖金 + 年终奖，含带薪年假、年度体检、节日礼物与团建活动",
          "同安基地与湖里总部均在厦门本地，部分园区提供食堂、班车或住宿配套，通勤与面试成本低"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "研发、测试部与工程技术支持常规白班为主，无晶圆厂 12 小时四班三倒；但硬件研发与试产交付期加班节奏偏紧凑，且职场口碑历史上存在大小周/项目加班讨论，投递与面试须明确询问当前部门作息",
        "travelLevel": "测试部与研发中心固定在湖里总部或同安基地，极少出差；北森在招「管培生（业务）(J10441)」明确要求“能够接受海内外出差”，海外技术支持/客户经理亦需出差或跨时区沟通",
        "certNote": "不要求高压电工证；但「测试工程师(J10093)」与「硬件工程师（校招）(J10435)」硬性看重模数电基础、常用电子元器件、EDA 制图、板级测试能力、测试报告编制与电子产品测试标准熟悉度。"
      },
      "matchedRoles": [
        {
          "roleId": "ee-test",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立大三暑期专批 JD · 参照北森官网在招「测试工程师(J10093)」「硬件工程师（校招）(J10435)」及官网测试部职责折算",
          "officialTitles": [
            "测试工程师(J10093 · 北森官网在招 · 本科电子类)",
            "硬件工程师（校招·板级测试与试产导入方向）(J10435)"
          ],
          "internTasks": "协助测试部与硬件部搭建打印机整机/机芯板级与可靠性测试台架，按测试用例执行电源纹波、温升、信号完整性及环境可靠性测试，编写规范测试报告并在 PLM/缺陷系统跟踪问题闭环。",
          "responsibilities": [
            "协助负责打印机、机芯与智能物联硬件的功能、性能及可靠性测试，参与编制测试计划与测试用例",
            "执行板级调试与整机测试（电源、驱动接口、传感器与老化可靠性），提交规范的测试数据报告",
            "对测试及试产导入阶段暴露的硬件缺陷进行复现、定位追踪与整改验证"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【北森 JD 明确要求】J10435/J10022 均要求“具备良好的数字、模拟电路基础”并熟悉常用电子元器件"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "must",
              "detail": "【板级测试底线】用于抓取步进电机/热敏打印头驱动 PWM 波形、电源上电时序与纹波异常"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【北森 JD 明确要求】J10093 明确要求“可编制测试计划，提供测试数据报告”，J10435 强调“良好的文档撰写能力”"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【硬件调试底线】测试与板级排故需对照硬件原理图核查供电轨、接口保护与电平转换"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【测试闭环底线】J10093/J10435 均要求“动手能力强，分析解决产品在试生产和量产过程中的异常”"
            },
            {
              "name": "安规与 EMC 测试基础",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【出口硬件加分】汉印产品远销 100+ 国家，J10093 要求熟悉电子产品测试标准及安规/EMC 可靠性认证"
            },
            {
              "name": "Altium Designer 硬件/PCB 基础",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【北森 JD 加分】J10435 明确要求“熟练使用一种以上硬件设计软件，配合指导 PCB 设计”"
            },
            {
              "name": "竞赛或电源实测项目经历",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【北森 JD 加分】J10435 优先考虑有电子类产品硬件开发项目经历的本科生"
            }
          ],
          "interviewFocus": [
            "硬件与测试实操：如果一块打印控制板通电后电源芯片过热或通信口丢包，你会如何用万用表和示波器分段定位？",
            "测试规范理解：拿到一台新研发的标签打印机样机，你会从哪些维度设计功能、可靠性及边界条件测试用例？"
          ],
          "shiftWork": "常规白班（新品试产及集中验证节点配合研发项目进度加班）",
          "travelLevel": "固定在厦门湖里总部实验室或同安制造基地测试，极少出差"
        },
        {
          "roleId": "tech-support",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立大三暑期专批 JD · 参照北森官网在招「管培生（业务）(J10441)」「管培生(J10442)」及售后/工程技术支持公开职责折算",
          "officialTitles": [
            "管培生（业务·打样送样与客户品质对接方向）(J10441 · 北森在招)",
            "国内/海外打印设备售前售后技术支持助理"
          ],
          "internTasks": "协助业务与技术支持团队整理工业/商用打印设备及称重包装机选型参数、跟进客户打样送样与量产前厂内外品质沟通、记录售后常见串口/驱动报错并协同研发品质输出 8D 闭环单。",
          "responsibilities": [
            "协助开展工业打码、条码打印及自动化集成方案的售前技术参数核对、报价打样与送样跟踪",
            "配合售后技术支持团队受理海内外客户产品安装调试与接口通信异常咨询，记录并复现问题",
            "协同厂内研发、品质（QE/QC）部门推进客户投诉分析与 8D 改善报告闭环"
          ],
          "skills": [
            {
              "name": "客户沟通与现场抗压",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【北森 JD 明确要求】J10441 明确要求“良好的抗压性、沟通逻辑，做好客户品质与厂内品质的沟通”"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【技术支持底线】整理产品规格书、技术培训资料、送样跟踪记录及客户故障案例"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【售后支持核心】快速区分打印异常是由驱动配置、供电波动、传感器脏污还是硬件损坏引起"
            },
            {
              "name": "质量工具与 8D/RCA 分析",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【公开职责核实】汉印售后技术支持与品质对接岗明确要求协助输出客诉 8D 根因分析报告"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【整机支持底线】看懂打印模组供电接口、光电传感器与主控板接线才能准确指导调试"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【工业集成加分】工业打码机、商用衡器与产线自动化设备常通过 RS232/RS485/以太网与上位机/PLC 互联"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【全球化加分】汉印产品出口 100+ 国家，英文手册读写与海外技术对接需求持续存在"
            },
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "plus",
              "detail": "【工科底座】具备基础电路知识有助于理解硬件工程师给出的根因定位结论"
            }
          ],
          "interviewFocus": [
            "抗压与跨部门沟通：当客户反馈一批打码设备在产线频繁报错而厂内复现正常时，你会如何推动双方对齐排查？",
            "出差与职业倾向：J10441 管培生明确要求“电子/机械工科背景优先且接受海内外出差”，你更偏向纯内勤技术还是跑客户现场？"
          ],
          "shiftWork": "常规白班，无生产产线两班倒（海外时区沟通或紧急客诉支持时需配合弹性响应）",
          "travelLevel": "业务与技术支持方向明确需适应国内或海外客户现场技术交流与出差"
        },
        {
          "roleId": "fab-equip",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立大三暑期专批 JD · 参照汉印官网研发中心「工程部（试产/生产技术支持/工装治具）」及同安基地自动化产线职责折算",
          "officialTitles": [
            "工程部试产与生产技术支持助理（官网研发中心公开分部）",
            "自动化/产线工装治具与制程设备助理工程师"
          ],
          "internTasks": "协助同安基地（22 条机芯线/25 条整机线/7 条 SMT 线）或湖里总部工程部维护产品自动测试工装治具的电气控制部分，协助记录试产良率异常、设备点检SOP并配合产线自动化改善。",
          "responsibilities": [
            "协助工程部开展打印机及机芯新品试产（NPI）技术支持，排查装配与测试工装治具电气异常",
            "配合同安基地 SMT、整机组装及自动化检测产线开展日常设备点检、备件维护与 OEE 效率提升",
            "协助编写与更新产线工装操作指导书（SOP）、工装接线图及试产问题整改台账"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【工程治具底线】读懂自动测试治具、气动压合工装与流水线电控柜接线原理图"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【工装搭建底线】熟悉开关电源、继电器、光电开关、电磁阀及安全光栅等常用工装器件"
            },
            {
              "name": "设备点检保养（PM）与 OEE 改善",
              "category": "产线设备运维",
              "level": "must",
              "detail": "【产线工程底线】围绕 40+ 条机芯与整机产线开展设备日常点检、治具保养与停机改善"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【试产保产核心】快速定位 SMT 周边或自动化测试治具接触不良、传感器误触发问题"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【工程部规范】编制新产品试产技术总结、治具点检表与标准作业指导书（SOP）"
            },
            {
              "name": "机械识图与气动液压基础",
              "category": "产线设备运维",
              "level": "plus",
              "detail": "【工装治具加分】自动测试治具大量结合气缸夹紧、导轨定位与微动开关反馈"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【治具设计加分】绘制工装治具电控接线图与控制盒开孔图纸"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【产线自动化加分】用于理解同安基地自动装配、老化与包装线体 PLC 控制逻辑"
            }
          ],
          "interviewFocus": [
            "工装治具思路：如果要给一款热敏打印机主板做一个“一键上电+串口通信+切刀动作自动检测”治具，电气部分需要哪些模块？",
            "园区分布确认：同安榕源路生产基地与湖里艾德航空工业园总部在通勤与岗位内容上有何区别，你能否接受同安基地实践？"
          ],
          "shiftWork": "工程技术与工装岗以白班为主（新品量产爬坡阶段需配合车间跟线试产）",
          "travelLevel": "往返于湖里总部与同安榕源路生产基地之间，基本无跨省出差"
        }
      ],
      "prosAndCons": {
        "pros": [
          "厦门本土硬核制造业“单项冠军 + 专精特新小巨人 + 2025 国家企业技术中心”，总部在湖里区（距集美不远）、生产基地在同安区，拥有 400+ 研发团队与完整测试部/工程部体系",
          "北森官网（hprt1.zhiye.com）长期公开在招硬件工程师（校招）、嵌入式软件（校招）、测试工程师与管培生，且与厦门理工学院、厦大嘉庚学院、福州大学均有校企合作基础",
          "对动手能力强、擅长模数电/示波器测试或愿意跑客户与试产线的本科生较友好，是除强电开关柜外极佳的“弱电硬件测试 + 产线工装”备选样本"
        ],
        "watchouts": [
          "核心产品为热敏打印机芯、条码设备、数码印花与 3D 打印等电子/机电硬件，与强电电力系统/高压配电关联度弱；若主攻电网或成套配电方向，建议优先选华电开关/德基申",
          "官网未设大三 8 周暑期夏令营统一网申入口，且职场社区存在部分研发/交付岗大小周或加班讨论，春季争取实习及面试时须核清工作制与所在园区（湖里研发 vs 同安制造）"
        ]
      },
      "sources": [
        {
          "label": "汉印股份新官网关于我们（haningroup.com/cn/about/，含 2025 国家企业技术中心、单项冠军、小巨人、800+ 专利、400+ 研发与 10 万㎡生产基地）",
          "date": "2026-12-16",
          "sourceKind": "official-portal",
          "url": "https://www.haningroup.com/cn/about/",
          "lead": null
        },
        {
          "label": "汉印股份官网联系我们（haningroup.com/cn/contact.html，含湖里艾德航空工业园 8 号楼总部、同安区榕源路 96 号生产地址与 400-766-7666 / cs1@hprt.com）",
          "date": "2026-12-16",
          "sourceKind": "official-portal",
          "url": "https://www.haningroup.com/cn/contact.html",
          "lead": null
        },
        {
          "label": "汉印官网企业介绍与研发中心分部（hprt.com.cn/QiYeJieShao.html，含湖里 14,824㎡ / 同安 21,056㎡ 产线数据及软件硬件部/测试部/工程部职责）",
          "date": "2026-12-16",
          "sourceKind": "official-portal",
          "url": "https://www.hprt.com.cn/QiYeJieShao.html",
          "lead": null
        },
        {
          "label": "汉印股份北森官方校园招聘门户（hprt1.zhiye.com/Campus，含硬件工程师（校招）J10435、嵌入式软件（校招）J10436、结构助理（校招）J10438、管培生 J10442）",
          "date": "2026-12-16",
          "sourceKind": "campus-notice",
          "url": "https://hprt1.zhiye.com/Campus",
          "lead": null
        },
        {
          "label": "汉印股份北森官方社会招聘门户（hprt1.zhiye.com/Social，含测试工程师 J10093、硬件工程师 J10022、管培生（业务）J10441 等 13 个实时在招岗位）",
          "date": "2026-12-16",
          "sourceKind": "official-portal",
          "url": "https://hprt1.zhiye.com/Social",
          "lead": null
        },
        {
          "label": "汉印实业工商主体、厦门理工合作核查（「汉航班」存疑）与第三方招聘平台线索（2026-12-25 巡检）",
          "date": "2026-12-25",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "tianyancha.com & qcc.com（厦门汉印实业有限公司，注册资本 1500 万元，翔安同龙二路 581 号 615B / 同安区榕源路 96 号）/ 厦门理工学院产学研对接与企业运动会互动属实，但外部摘要所称「汉航班」卓越工程师班无官方直属证据（标注存疑/未核实），2026 下半年未见公开厦理电气专场公告 / liepin.com（13444053）、zhipin.com、iguopin.com 测试/数码印花技术支持岗及工作制讨论（待 2027-03 上旬通过校内就业渠道核实）"
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "dejishen-xm",
      "name": "德基申（厦门）电气",
      "fullName": "德基申（厦门）电气有限公司（DGSL Electric · 厦门海沧智能配网一二次设备企业）",
      "city": "厦门",
      "districts": [
        "厦门市海沧区东孚大道 2879 号 6 号楼 5 层 / 8# 厂房 2F（东孚海投工业园总部、研发中心、试验检测中心及绿色数字化生产基地）"
      ],
      "track": "电力电子/储能与配电",
      "companyType": "国家级高新技术企业 / 福建省专精特新中小企业 / 福建省科技小巨人领军企业（2011 年成立，注册资本 1.138 亿元）",
      "coreProducts": [
        "10kV/35kV 一二次融合成套柱上断路器（年产 20,000 套）及一二次融合成套环网箱/环网柜（年产 5,000 套）",
        "DG-F100 馈线终端（FTU）与 DG-D200 站所配电自动化终端（DTU，支持 IEC61000-4-IV 电磁兼容、故障录波、多主站通信与商密安全认证）",
        "10kV 户外高压交流隔离开关（年产 33 万台）、跌落式熔断器（28 万台）、真空断路器（5 万台）与交流避雷器（30 万台），主供国网与南网"
      ],
      "researchedAt": "2026-12-16",
      "lastTrackedAt": "2026-12-25",
      "recruitStatus2027": "watch",
      "trackingNote": "2026-12-25 巡检：实测 https://www.dgsl-e.com/ 仍报 TLS 内部错误，仅 http://www.dgsl-e.com/ 及 /cn/category/207 HTTP 200（维持 unverified-lead 规范不写 http 链接），在招页面仍为区域销售经理/电气工程师等社招全职岗。未见 2028 届暑期实习、日常实习及 2027 届校招/配网技术储干公开公告，xmut.edu.cn 亦未检索到专场记录；建议 2027-03 中旬随春招双选会摸底并在 2027-05 初直接致电总机 0592-8053666 / 联系 ca03@dgsl-e.com 探测暑期助理位。",
      "trackingLogs": [
        {
          "date": "2026-12-25",
          "status": "watch",
          "summary": "互补巡检 + URL 实测：https://www.dgsl-e.com 仍报 SSL 内部错误，http://www.dgsl-e.com/cn/category/207 HTTP 200 且仍以社招岗为主；未见 2028 届暑期/日常实习及厦理公开专场公告，配网技术储干/样品测试实习须 2027 春末电话/邮箱主动探测。"
        }
      ],
      "internshipProfile": {
        "internType": "官网明确公布与「厦门理工学院」「暨南大学」「福建省电力职业技术学院」开展校企融合与产学研合作，但官网招聘栏当前仅挂牌社招全职岗（电气工程师/区域销售经理）；本科储干及助理实习通道主要通过厦门人才网、高校就业网（如福建理工/嘉庚学院/厦门理工）及官方邮箱对接释出",
        "summer2MonthOk": "公开渠道未见统一的 8 周暑期夏令营网申批；但因德基申在官网明文点名与「厦门理工学院」开展校企融合，且设独立研发中心与试验检测中心，2027 年 3–5 月非常值得借助厦门理工学院就业中心/电气学院老师渠道，或直接致信官方邮箱 ca03@dgsl-e.com / 致电 HR 15880217926 协商 8 周暑期配网二次制图或试验助理跟岗",
        "durationReq": "未见统一 8 周暑期硬性条款；配网一二次成套设备涉及国网/南网规范、二次接线及 FTU/DTU 调试，常规储备岗位更倾向连贯培养",
        "weeklyDays": "研发与职能部门常规执行白班及法定节假日带薪年假制度；官网电气工程师 JD 明确要求“适应短时间、临时出差，加班”（具体实习周出勤天数待与 HR 确认）",
        "openWindowRef": "参考 2025/2026：官网招聘页常年挂牌；厦门人才网与福建省内工科高校就业网（春秋招 3–5 月、9–11 月）不定期发布本科储干及助理岗位，大三春季 3–5 月适合借校企融合渠道提前对接",
        "conversionPolicy": "官网人才理念强调“不唯学历重能力、人尽其才”，配网技术类岗位可从二次制图、方案配置及试验检测中心跟岗起步逐步成长为电气工程师或售后技术服务工程师",
        "stipendNote": "官方未公开大三 8 周暑期独立日薪标准（待核实）；官网挂牌成熟「电气工程师（3 年经验）」参考月薪 8,000–15,000 元/月（本科应届/储干市场参考约 5,000–8,000 元/月），高校就业网与官网明示福利含五险一金、商业保险、包住、免费班车、餐饮/交通/通讯/高温补贴、全勤奖与定期体检",
        "summerFit": "negotiable",
        "windowGroup": "spring-main",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "高匹配（官网点名合作厦门理工学院的本地智能配网小巨人，一二次融合开关 + FTU/DTU 与强电电气工程课高度咬合）",
        "reason": "德基申就在厦门海沧东孚海投工业园，且在其官网公司简介中直接写明“与厦门理工学院等院校开展校企融合与产学研合作”，对厦门理工电气工程及其自动化专业学生具备天然的校企认知与亲和度。从业务对比看，德基申不像 ABB/施耐德/华电开关那样聚焦厂房高压柜与海外项目，而是深度扎根国网/南网 10kV/35kV 户外柱上开关、环网箱及 FTU/DTU 配电自动化终端，把“一次开关 + 二次继保测控 + 通信规约 + 试验检测”融为一体，非常契合《电路》《电力系统基础》《继电保护》学习主线，可作为 ABB/华电开关之外极具性价比的厦门本地配网对照样本。"
      },
      "internshipAndRecruit": {
        "channels": [
          "德基申官方招聘与联系通道：官网 dgsl-e.com（仅 HTTP 访问）、人力资源联系电话 15880217926、官方邮箱 ca03@dgsl-e.com、总机 0592-8053666 / 0592-8772666",
          "厦门理工学院就业指导中心 / 电气工程与自动化学院校企融合对接渠道",
          "厦门人才网（xmrc.com.cn）、福建理工大学/厦大嘉庚学院就业信息网及 BOSS 直聘搜“德基申（厦门）电气”"
        ],
        "program": "校企融合产学研对接 + 研发中心/试验检测中心/售后服务部技术梯队培养",
        "timelineNote": "建议大三下学期（2027 年 3–5 月）提前整理一份“10kV 柱上断路器二次控制回路与 FTU 馈线自动化功能笔记”，先向电气学院就业负责老师打听德基申校企合作/专场动态，并同步向 ca03@dgsl-e.com 发简历争取海沧东孚基地 8 周暑期绘图或试验助理名额。",
        "benefits": [
          "官网电气工程师 JD 与高校招聘信息明示：五险一金 + 商业保险 + 包住（部分岗位）+ 免费班车 + 工作制服",
          "补贴齐全：交通补贴、通讯补贴、餐饮补贴、高温补贴、出差补贴及全勤奖",
          "享带薪年假、节日福利、定期体检与员工旅游，主供国网/南网电网客户，订单基本盘稳健"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "属于配网成套开关与二次终端制造研发企业，工程设计与试验研发以白班为主，无半导体晶圆厂四班三倒；但官网明确写明需“适应短时间、临时出差，加班”",
        "travelLevel": "电气设计与试验检测中心工作以海沧东孚基地厂内为主；涉及客户技术方案讲解及售后服务现场故障排除时需配合短期出差（售后服务部承诺紧急情况 24 小时到达现场）",
        "certNote": "校招/实习阶段未要求提前持证，但官网电气工程师 JD 明确要求熟悉配电终端二次电气接线图纸、微机继电保护与配电自动化产品，能制订产品配置方案并面向客户讲解技术方案。"
      },
      "matchedRoles": [
        {
          "roleId": "equip-elec",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立大三暑期专批 JD · 参照德基申官网挂牌「电气工程师（配电终端二次电气与接线图纸设计）」职责折算",
          "officialTitles": [
            "电气工程师·配电二次电气与接线图纸方向（官网在招口径 · 折算储干/实习）",
            "一二次融合柱上断路器/环网箱电气制图助理"
          ],
          "internTasks": "协助电气工程师根据国网/南网及农配网客户需求绘制配电终端（FTU/DTU）及 10kV 柱上断路器/环网柜的二次电气原理图、端子接线图，整理产品配置方案清单与 BOM 物料表。",
          "responsibilities": [
            "根据客户及配网工程技术规范，协助设计配电终端二次电气控制原理图与航空插头/端子接线图纸",
            "熟悉一二次融合柱上开关、环网柜及微机继电保护控制逻辑，配合输出客户需求配置方案",
            "协助整理和健全配网一二次产品标准图库、技术规格资料库与物料选型表"
          ],
          "skills": [
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "must",
              "detail": "【官网 JD 明确要求】直接要求“对微机继电保护、配电自动化等电力产品有一定了解”，掌握柱上开关/环网柜一二次融合逻辑"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【官网 JD 核心底线】独立识读配电终端二次控制、防跳、电压电流互感器采样及航插接线图"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【官网 JD 核心要求】明确负责“根据客户需求设计出配电终端二次电气和接线图纸”"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【方案配置底线】协助核对控制电源、航插端子、后备蓄电池、微型断路器与采样互感器选型"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网 JD 明确要求】负责“建立健全产品资料库与产品推广方案”及技术配置文档编制"
            },
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "plus",
              "detail": "【采样与保护基础】理解零序/相序电流互感器采样信号调理及后备电源充放电管理电路"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【配电自动化加分】FTU/DTU 通过现场总线、以太网或 RS485 与后台主站及子单元实现遥信遥测遥控交互"
            },
            {
              "name": "EPLAN 电气设计软件",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【成套标准化加分】用于提高一二次融合环网箱/开关柜二次标准化出图与端子表生成效率"
            }
          ],
          "interviewFocus": [
            "配网专业认知：什么是“一二次融合成套柱上断路器”？FTU 馈线终端在 10kV 配电线路发生短路故障时起到什么作用？",
            "出图细心度：设计户外柱上开关与 FTU 控制箱之间的连接电缆/航空插头接线图时，最容易疏忽哪些防误接与抗干扰细节？"
          ],
          "shiftWork": "标准白班（投标或重点电网交付图纸赶节点时需配合加班）",
          "travelLevel": "以海沧区东孚海投工业园设计办公为主，极少长期驻外"
        },
        {
          "roleId": "tech-support",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立大三暑期专批 JD · 参照德基申官网「电气工程师（配置方案与技术支持）」「售后服务部（故障预判与现场支持）」职责折算",
          "officialTitles": [
            "电气工程师·产品配置方案与技术支持方向（官网在招口径）",
            "智能配网设备售后与技术支持助理工程师"
          ],
          "internTasks": "协助技术支持与售后服务团队整理配电产品推广及选型资料库、协助客户完成柱上断路器/FTU 参数配置咨询与产品讲解、跟踪退返维修中心检测数据与现场故障问题闭环记录。",
          "responsibilities": [
            "协助制定面向国网/南网及区域代理商的产品配置方案，并开展清晰的产品技术沟通与方案讲解",
            "配合提供产品应用技术支持与内部/客户培训资料整理",
            "协助对客户反馈的配电终端或开关设备故障问题进行预判分析、退返检测跟踪与现场支持协调"
          ],
          "skills": [
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "must",
              "detail": "【技术支持底座】只有理解配电自动化保护整定与一二次开关配合才能准确向客户讲解配置方案"
            },
            {
              "name": "客户沟通与现场抗压",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网 JD 明确要求】要求“沟通能力好、语言表达佳、具备给客户介绍产品的能力，适应短时间临时出差”"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网 JD 明确要求】明确要求“对客户反馈的设备故障问题进行预判分析并跟踪处理，解决客户投诉”"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【售后排查底线】协助远程或现场核查开关分合闸线圈、航空插头及 FTU 接线故障点"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【售后服务规范】退返产品 3 个工作日内需出具初步检测及分析报告，并完善技术资料库"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【主站联调加分】DG-F100/DG-D200 均需与配电主站进行遥测/遥信/遥控通信配置与故障录波调阅"
            },
            {
              "name": "质量工具与 8D/RCA 分析",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【客诉闭环加分】协助对返修开关或终端开展根因分析并推动产线改进"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【备件与方案加分】协助客户配置备品备件包与退市替代升级方案"
            }
          ],
          "interviewFocus": [
            "技术表达模拟：给你 2 分钟向一位电力工程客户介绍“馈线终端 FTU 与传统柱上开关配合解决停电隔离”的价值，你会怎么讲？",
            "售后排故与出差：客户现场反映开关无法远方遥控分合闸，你在电话指导排查时先问哪 3 件事？能否接受短期临时出差？"
          ],
          "shiftWork": "常规白班（售后服务部实行 7×24 小时响应机制，紧急现场需求需按排班配合协调）",
          "travelLevel": "前期资料与返修检测跟踪在海沧基地，正式支持期需适应短时间、临时现场出差"
        },
        {
          "roleId": "ee-test",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立大三暑期专批 JD · 参照德基申官网「独立试验检测中心」及 DG-D200 DTU（IEC61000-4-IV 电磁兼容/保护/电源管理）检测要求折算",
          "officialTitles": [
            "试验检测中心测试助理实习生（参照官网独立试验检测中心职责折算）",
            "配电终端（FTU/DTU）与开关设备出厂检验工程师"
          ],
          "internTasks": "协助海沧东孚基地试验检测中心开展一二次融合断路器、DG-F100/DG-D200 配电终端的出厂检验、保护动作时间测试、蓄电池后备电源充放电活化验证及 EMC/绝缘耐压辅助记录。",
          "responsibilities": [
            "协助执行柱上断路器、环网柜与配电自动化终端的出厂常规检测、三遥功能核对及故障录波验证",
            "配合研发人员测试 DTU 蓄电池后备电源充放电管理、低电压告警及整定参数边界条件",
            "规范记录试验检测数据并整理形成试验检测中心出厂与改进报告"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【终端测试底线】理解模拟量电压电流采集精度、功率因数计算及蓄电池充放电管理电路"
            },
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "must",
              "detail": "【检测核心依据】验证短路与不同中性点接地方式下的接地故障动作逻辑与开关分合闸配合"
            },
            {
              "name": "安规与 EMC 测试基础",
              "category": "仪器测试",
              "level": "must",
              "detail": "【官网产品指标】DG-D200 明确标注须满足 IEC61000-4-IV（最严酷等级）电磁兼容及户外绝缘耐压要求"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "must",
              "detail": "【试验仪器底线】配合检测控制电源波形、机械特性动作时序与二次回路导通绝缘"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【检测中心规范】准确填报型式试验/出厂检测原始数据表、极值记录与异常复测单"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【异常定位加分】检测不通过时协助研发快速定位内部插件接触、软件整定或采样硬件偏差"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【规约验证加分】配合试验室联调配电终端多通信规约转发、对时及主站遥信上送"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【接线核查加分】试验台架搭接测试工装前对照接线图自查保护端子与极性"
            }
          ],
          "interviewFocus": [
            "高压与 EMC 意识：为什么户外的配电终端（DTU/FTU）比普通室内家电更强调 IEC61000-4-IV 等级电磁兼容与后备电源管理？",
            "实验数据严谨性：在做开关分合闸特性或保护阈值测试时，发现实测数据偶尔飘移，你会先核查哪些接线与仪表因素？"
          ],
          "shiftWork": "试验检测中心常规白班为主（电网集中交付抽检或研发试验期配合进度加班）",
          "travelLevel": "固定在海沧区东孚海投工业园试验检测中心内部，极少外出出差"
        }
      ],
      "prosAndCons": {
        "pros": [
          "官网简介明文写有“与厦门理工学院等院校开展校企融合与产学研合作”，且基地就在厦门海沧东孚海投工业园，对厦门理工电气工程本科生具有天然校企对接便利",
          "业务高度聚焦 10kV/35kV 智能配网一二次融合开关与 FTU/DTU 终端（国网/南网供应商），能把《电路》《继电保护》《自动控制》和工程制图一次串起，含金量极契合电力装备赛道",
          "福利条款明确实在：五险一金、商业保险、包住（部分岗位）、免费班车及交通/通讯/餐饮/高温补贴齐全，是除 ABB/施耐德/华电开关外极佳的本地配网差异化对比样本"
        ],
        "watchouts": [
          "公开未设大三 8 周暑期夏令营统招批，且官网当前挂牌职位偏 2–3 年社招（8–15K/月）；大三想进厂必须主动借厦门理工校企通道或春季邮件/电话对接 HR 协商",
          "属于百人级专精特新民营配网企业（年产值与体量小于 ABB/华电开关），且官网已注明须适应“短时间、临时出差及加班”，选择前需明确对比大厂体系化培养 vs 中型专精特新一线锻炼取舍"
        ]
      },
      "sources": [
        {
          "label": "德基申（厦门）电气官网公司简介（HTTP 站 dgsl-e.com/cn/category/1，含 2011 年成立、1.138 亿注册资本、海沧东孚基地、试验检测中心及与厦门理工学院校企融合）",
          "date": "2026-12-16",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "http://www.dgsl-e.com/cn/category/1 （官网暂未启用有效 HTTPS 证书，访问 https:// 会报 TLS 内部错误，故按规范以线索留存；页面核实了 2011 年成立、1.138 亿元注册资本、东孚海投工业园、独立研发与试验检测中心、福建省专精特新及与厦门理工学院校企融合信息）"
        },
        {
          "label": "德基申（厦门）电气官网招聘职位页（HTTP 站 dgsl-e.com/cn/category/207，2026-12-25 实测 HTTP 200 仍以社招全职为主，HTTPS 仍报 TLS 内部错误）",
          "date": "2026-12-25",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "http://www.dgsl-e.com/cn/category/207 （2026-12-25 实测 HTTP 200 仍仅挂牌区域销售经理/电气工程师等 2–3 年社招全职岗，https:// 报 ERR_SSL_TLSV1_ALERT_INTERNAL_ERROR；未见 2028 届暑期实习或 2027 届校招公告，HR 电话 15880217926、总机 0592-8053666/8772666、邮箱 ca03@dgsl-e.com 是否收简历待致电确认）"
        },
        {
          "label": "德基申（厦门）电气官网联系方式、售后服务与 FTU/DTU 产品参数（HTTP 站 dgsl-e.com/cn/category/19、171、show/837、show/861）",
          "date": "2026-12-16",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "http://www.dgsl-e.com/cn/category/19 & /171 & /show/837 & /show/861 （核实了海沧区东孚大道 2879 号 6 号楼 5 层地址、邮箱 ca03@dgsl-e.com、总机 0592-8053666 / 0592-8772666、售后退返 3 日检测承诺，以及 DG-F100 FTU / DG-D200 DTU 的 IEC61000-4-IV 电磁兼容、故障录波与蓄电池管理指标）"
        },
        {
          "label": "福建理工大学 / 厦大嘉庚学院就业网、厦门人才网及厦理专场核查线索（2026-12-25 巡检）",
          "date": "2026-12-25",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "2026-12-25 核查 xmut.edu.cn 未检索到「德基申」公开专场招聘或配网技术储干图文公告（原「厦门理工电气专场配网技术储干」线索保持未核实，可能为院系群内或线下历史活动）；fit.edu.cn / xujc.com / xmrc.com.cn / liepin.com / 51job 载有历史招聘与五险一金/包住/免费班车线索，待 2027-03 中旬与 2027-05 初电话/邮件探测"
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "siert-xm",
      "name": "厦门航天思尔特",
      "fullName": "厦门航天思尔特机器人系统股份公司",
      "city": "厦门",
      "districts": [
        "厦门市集美区灌口镇南塘路 7 号（总部及制造基地）"
      ],
      "track": "高端装备与智能制造",
      "companyType": "央企背景新三板挂牌（835532）/ 国家级专精特新“小巨人”",
      "coreProducts": [
        "焊接/喷漆/打磨/装配工业机器人系统集成",
        "智能仓储与 AGV/AMR 自动搬运物流系统",
        "汽车焊装生产线与机床上下料专机",
        "数字化工厂整体自动化解决方案"
      ],
      "researchedAt": "2026-12-21",
      "lastTrackedAt": "2026-12-21",
      "recruitStatus2027": "watch",
      "trackingNote": "首次建档（2026-12-21）：暂未发现面向 2028 届的独立 8 周暑期网申批；总部就在集美灌口（近厦门理工），2027 年 3–5 月重点关注厦理/集大就业网与 51job/BOSS 直联实习。",
      "trackingLogs": [
        {
          "date": "2026-12-21",
          "status": "watch",
          "summary": "自主拓展入库 #27。确认中国航天科工旗下集美本地机器人系统集成商，公开高校简章载明往年实习生补贴参考（本科约 3500 元/月、包餐、商保），但未见统一 2027 暑期夏令营公告；官网 HTTPS 存在 TLS 证书异常，已按 unverified-lead 留存。"
        }
      ],
      "internshipProfile": {
        "internType": "高校合作实习 / 工程与装配跟岗（非统一暑期夏令营）",
        "summer2MonthOk": "未见官方统一 8 周暑期营，但总部位于集美且有高校实习补贴标准，春季可直联协商 8 周跟岗",
        "durationReq": "未公开统一最短时长（非标自动化调试项目周期长，需面试沟通 2–3 个月可行性）",
        "weeklyDays": "随厂内装配/调试班次，全职到岗优先（待核实）",
        "openWindowRef": "无固定暑期统一放岗日；全年随项目与高校春/秋双选会在集美片区发布需求",
        "conversionPolicy": "公开高校简章提及转正后五险一金、落户支持与多维培训晋升，具体转正考核细则待核实",
        "stipendNote": "往年高校简章参考：本科实习补贴约 3500 元/月、硕士约 4000 元/月，含商业保险与公司食堂包餐（具体以 2027 当期 Offer 为准）",
        "summerFit": "negotiable",
        "windowGroup": "rolling",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "高匹配（集美地缘极近，PLC/机器人集成实战含金量高）",
        "reason": "位于厦门集美灌口南塘路，紧邻厦门理工学院；中国航天科工背景且客户覆盖 ABB、中国中车、徐工、三一、九牧与路达。非常适合大三电气本科生切入 PLC 调试、非标电气设计与电控柜装配识图。"
      },
      "internshipAndRecruit": {
        "channels": [
          "厦门理工学院 / 集美大学就业信息网双选会及实习专栏",
          "前程无忧（51job）/ 智联招聘 / 猎聘搜索“厦门航天思尔特”",
          "厦门航天思尔特官网人才招聘栏（siert.net，当前 HTTPS 报证书错误，需 HTTP 访问）"
        ],
        "program": "高校产学研/毕业生实习对接 + 厂内装配/调试导师带教",
        "timelineNote": "建议 2027 年 3–5 月结合厦理/集大春季双选会或招聘平台直接联系集美厂区 HR，主动询问能否安排 7–8 月电气助理/厂内调试实习。",
        "benefits": [
          "往年高校简章载明：本科实习补贴约 3500 元/月 + 商业保险 + 公司食堂包餐",
          "转正享五险一金、加班/交通/满勤/高温补贴、定期体检、年终奖及集体宿舍或落户支持",
          "服务 ABB、中车、三一、徐工、九牧等头部制造客户，工程视野扎实"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "厂内装配与调试以白班为主，非标交付紧期可能加班（暂无四班三倒公开记录）",
        "travelLevel": "厂内装配/设计阶段坐班；售后与现场电气调试工程师需适应项目出差",
        "certNote": "装配电工全职岗要求持电工作业证；本科研发/调试实习生建议强调安全用电规范与二次回路识图能力。"
      },
      "matchedRoles": [
        {
          "roleId": "plc-debug",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见 2027 独立暑期实习 JD · 参照公开高校简章与官网「电气调试/AGV立库电气工程师」折算",
          "officialTitles": [
            "电气调试工程师（机器人/智能物流）",
            "PLC 程序调试员 / 自动化助理"
          ],
          "internTasks": "在集美工厂跟随导师核对机器人工作站或立体仓库 I/O 点表、协助西门子/三菱 PLC 基础逻辑测试、传感器与伺服驱动信号排查及联调记录。",
          "responsibilities": [
            "配合完成非标自动化产线、焊接机器人工作站或 AGV/立库系统的 PLC 控制逻辑测试与现场联调",
            "协助检查变频器、伺服驱动、光电/磁性传感器接线与 I/O 信号动作是否与原理图一致",
            "记录联调异常问题、协助排查二次控制回路故障并整理调试日志"
          ],
          "skills": [
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【校招折算底线】熟悉西门子/三菱等主流 PLC 基础编程与控制逻辑"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】能准确识读非标自动化设备电气原理图与二次回路"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【校招折算底线】具备良好的动手接线及现场电气信号排查能力"
            },
            {
              "name": "变频器与电机调试",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【校招折算底线】理解变频器、伺服驱动与常用电机控制应用基础"
            },
            {
              "name": "机械识图与气动液压基础",
              "category": "产线设备运维",
              "level": "plus",
              "detail": "【校招折算加分】了解气动执行元件与工装夹具联动反馈更易上手"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【校招折算加分】了解工业现场总线或串口通信便于对接机器人与上位机"
            },
            {
              "name": "HMI 触摸屏与组态软件",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【校招折算加分】会基础 HMI 界面联调与报警页面测试更有优势"
            }
          ],
          "interviewFocus": [
            "会问接触过哪类 PLC（西门子 S7-1200/1500 或三菱 FX），以及自锁/互锁/急停安全逻辑怎么写",
            "问能否看懂电控柜二次回路图纸并按信号链定位传感器/继电器故障",
            "核实项目交付期是否接受阶段性加班或跟随工程师短途出差"
          ],
          "shiftWork": "白班为主（非标联调期可能加班）",
          "travelLevel": "厂内联调为主，转正或现场交付岗需出差"
        },
        {
          "roleId": "equip-elec",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见 2027 独立暑期实习 JD · 参照公开「电气设计/装配电工」岗位职责折算",
          "officialTitles": [
            "电气设计工程师（非标自动化）",
            "电控柜装配助理 / 电气制图实习生"
          ],
          "internTasks": "协助绘制或修改机器人工作站局部电气原理图与端子排图、核对低压元器件 BOM 清单，并在厂内装配区协助查线与通电前点检。",
          "responsibilities": [
            "协助开展非标自动化设备、输送分拣或机器人工作站的电气原理图绘制与图纸核对",
            "协助整理断路器、接触器、开关电源、继电器等元器件选型参数与 BOM 物料清单",
            "配合装配电工团队开展电控柜接线核查、线号标定与二次回路导通测试"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】熟悉强弱电控制回路、端子号与二次接线识读"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】会用 AutoCAD 或 EPLAN 进行基础电气制图与图纸修改"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】了解断路器、接触器、中间继电器与开关电源基础选型"
            },
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【校招折算底线】掌握直流 24 V 控制回路与三相交流供电基本原理"
            },
            {
              "name": "EPLAN 电气设计软件",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【校招折算加分】掌握 EPLAN 自动线号与端子排报表导出更具竞争力"
            },
            {
              "name": "SolidWorks 机械识图基础",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【校招折算加分】能看懂电控柜钣金开孔与设备布局图便于与机械协作"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【校招折算加分】能规范输出 BOM 清单与出厂通电检查记录"
            }
          ],
          "interviewFocus": [
            "考察常用电气图形符号与文字符号（QF/KM/KA/FR/SB）及起保停、正反转互锁原理",
            "问用 AutoCAD/EPLAN 画过的完整图纸或课程设计经历"
          ],
          "shiftWork": "白班为主",
          "travelLevel": "以集美厂内坐班/车间配合为主"
        },
        {
          "roleId": "tech-support",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见 2027 独立暑期实习 JD · 参照公开「售后服务工程师」岗位要求折算",
          "officialTitles": [
            "售后服务工程师（机器人/自动化）",
            "现场技术支持助理"
          ],
          "internTasks": "协助整理机器人集成设备操作手册与常见报警排查案例，配合工程师完成设备出厂前检验记录、远程答疑或跟做现场安装调试支援。",
          "responsibilities": [
            "协助梳理智能制造生产线与机器人工作站的客户操作培训资料及常见故障处理清单",
            "配合售后团队进行设备运行问题记录、报警排查复盘与技术反馈闭环",
            "协助完成出厂前验收文档归档及客户现场安装调试前置准备"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】能对照现场图纸定位供电与控制信号故障"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【校招折算底线】有条理拆解传感器、气路、驱动与 PLC 报警原因"
            },
            {
              "name": "客户沟通与现场抗压",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【校招折算底线】表达清晰、有服务意识，能适应项目现场节奏"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【校招折算底线】规范记录客户现场问题单、验收表与操作手册"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【校招折算加分】能在线监控 PLC 信号状态可显著缩短排故时间"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【校招折算加分】了解串口/现场总线通信排查设备联机故障"
            }
          ],
          "interviewFocus": [
            "情景题：客户产线机器人工作站突然停机报警，你会按什么顺序远程问询和排查？",
            "核实毕业后对工业现场出差与跨部门协作的接受度"
          ],
          "shiftWork": "白班为主（现场服务视客户产线窗口安排）",
          "travelLevel": "实习期厂内支持为主，转正后售后岗高频出差"
        }
      ],
      "prosAndCons": {
        "pros": [
          "总部就在集美灌口南塘路，距离厦门理工学院极近，日常沟通与走读实习成本极低",
          "中国航天科工旗下国家级专精特新“小巨人”，典型客户覆盖 ABB、中车、徐工、三一、九牧等头部制造企业",
          "公开高校简章载明实习补贴参考明确（本科约 3500 元/月、包餐、商保），对想切入 PLC/机器人集成的本科生极友好"
        ],
        "watchouts": [
          "目前未见面向大三的统一 8 周暑期夏令营网申批，须春季主动对接高校就业网或 HR 协商",
          "非标自动化行业在设备交付冲刺期容易加班，售后与现场电气调试正式岗出差频率较高"
        ]
      },
      "sources": [
        {
          "label": "厦门航天思尔特官网与招聘专栏线索（siert.net）",
          "date": "2026-12-21",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "siert.net 官网 HTTPS 存在 TLS 证书信任异常（2026-12-21 实测），业务范围涵盖工业机器人集成/AGV立库/智能专机，地址为集美区灌口镇南塘路 7 号"
        },
        {
          "label": "高校就业网厦门航天思尔特校招/实习简章线索（xujc.com / fenbi.com）",
          "date": "2026-12-21",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "xujc.com 公开简章含电气调试工程师/AGV立库电气/装配电工职责与实习补贴参考（本科约 3500 元/月、硕士约 4000 元/月、包餐、五险一金与落户支持），待补直接 HTTPS 原文链接"
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "minghan-xm",
      "name": "厦门明翰电气",
      "fullName": "厦门明翰电气股份有限公司（含明翰自动化与雄山电力工程）",
      "city": "厦门",
      "districts": [
        "厦门市翔安区火炬高新区洪溪路 9 号明翰工业园（总部、研发中心与制造基地）"
      ],
      "track": "电力电子/储能与配电",
      "companyType": "国家级高新技术企业 / 国家级专精特新“小巨人”企业（ABB 中低压产品联合制造商）",
      "coreProducts": [
        "中压智能开关柜、中压断路器/环网柜/大电流充气柜及低压智能开关柜",
        "智能配电网终端（DTU/TTU）、微机继电保护装置及综合能源管理系统",
        "储能变流升压一体机、液冷储能电池舱及预装式集装箱储能系统",
        "电力工程总承包及电力设施运维试验（子公司雄山电力具承装/修/试三级资质）"
      ],
      "researchedAt": "2026-12-22",
      "lastTrackedAt": "2026-12-22",
      "recruitStatus2027": "watch",
      "trackingNote": "2026-12-22 首次建档巡检：官网招聘页展示 2025-06-10 批次社招/校招兼顾岗（电气设计/售前支持均注明“优秀应届生亦可”），暂未单设 2028 届独立暑期批次；2027 年 3–5 月重点盯紧厦门理工春季双选会与官网/直聘对接。",
      "trackingLogs": [
        {
          "date": "2026-12-22",
          "status": "watch",
          "summary": "候选池转正入库 #28。核验 minghan.com.cn 官网介绍、招聘信息与联系页均 HTTP 200 正常，确认电气设计（优秀应届生亦可）、售前技术支持（优秀应届生亦可）、项目工程师及 35kV/110kV 售后继保岗位口径，暂未见 2028 届独立暑期实习公告。"
        }
      ],
      "internshipProfile": {
        "internType": "高校双选会 / 校企产学研对接与应届储干通道（暂未在官网单设独立暑期夏令营批）",
        "summer2MonthOk": "官网未单设统一 8 周暑期营，但明确与厦门理工学院等高校开展校企联培，2027 春季可通过校内双选会或直联 HR（15359290692）协商暑期 8 周电气设计/技术支持助理实习",
        "durationReq": "未公开独立暑期最短时长标准（成套配电与项目交付周期偏连贯，面试需确认暑期 2 个月可排期性）",
        "weeklyDays": "研发、电气设计与售前支持常白班坐班；售后继保调试岗随电力工程现场安排",
        "openWindowRef": "无固定暑期统招日；春秋两季常参加厦门理工、福州大学、嘉庚学院等省内高校双选会，官网与 Boss 直聘常年开放联系",
        "conversionPolicy": "电气设计及售前技术支持岗明确接受优秀应届生培养，配备老员工带教与产品标准化实践，表现优秀可直接留用",
        "stipendNote": "官网暂未公开独立大三实习日薪标准（待 2027 春季对接核实）；公司依法缴纳五险一金并配套带薪年假、定期体检与工作餐补贴等常规福利",
        "summerFit": "negotiable",
        "windowGroup": "spring-main",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "高匹配（本地配电小巨人 + ABB 中低压联合制造商 + 与厦门理工开展校企联合培养）",
        "reason": "明翰电气位于厦门翔安火炬高新区洪溪路 9 号，业务横跨中低压成套开关柜、DTU/TTU 配电自动化终端、35kV/110kV 继保调试与储能升压一体机，并与厦门理工学院建有校企联合培养及双选会对接关系。对想对比 ABB/施耐德/华电开关/德基申的电气本科生而言，是很典型的本土全链条智能配电实操样本。"
      },
      "internshipAndRecruit": {
        "channels": [
          "厦门明翰电气官网招聘专栏（https://www.minghan.com.cn/cn/JobList.aspx）",
          "官方招聘联系通道：15359290692（微信同号）/ 0592-2597040 / biz@minghan.com.cn",
          "厦门理工学院、福州大学、嘉庚学院就业网及春/秋校内双选会现场投递",
          "BOSS 直聘 / 智联招聘搜索“厦门明翰电气股份有限公司”"
        ],
        "program": "高校双选会/校企联培对接 + 成套配电设计/售前/继保工程师导师带教",
        "timelineNote": "建议 2027 年 3–5 月携带“中低压开关柜一次/二次回路识图与 AutoCAD 练习作品”参加厦门理工春季双选会或直接微信联系招聘热线（15359290692），争取 7–8 月翔安明翰工业园设计或技术支持跟岗。",
        "benefits": [
          "五险一金、法定节假日及带薪年假",
          "定期体检、工作餐补贴/食堂与节日福利（以当期 Offer 为准）",
          "涵盖“开关柜制造 + 配网自动化终端 + 电力工程总包/继保试验”全链条工程接触面"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "电气设计、项目工程与售前支持以常白班坐班为主（无流水线两班倒）",
        "travelLevel": "电气设计与项目总部支持以翔安基地为主；售后继保调试工程师明确要求适应经常出差与电力工程现场试验",
        "certNote": "实习阶段不强制提前持证；官网售后继保岗注明“持有继电保护调试工程经验和相应职业资格证书优先”，电气设计岗鼓励后续考取助理/中高级职称。"
      },
      "matchedRoles": [
        {
          "roleId": "equip-elec",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见 2027 独立暑期实习 JD · 参照官网「电气设计工程师（优秀应届生亦可）」职责折算",
          "officialTitles": [
            "电气设计工程师（成套开关柜 · 优秀应届生亦可）",
            "配电电气制图助理实习生"
          ],
          "internTasks": "在翔安明翰工业园跟随工程师读懂中低压智能开关柜与光伏/储能箱变一次方案与二次控制图，协助使用 AutoCAD 修改原理图、核对端子表及整理标准化产品技术资料。",
          "responsibilities": [
            "协助开展中低压成套开关柜、环网柜及集装箱预置变电站的局部电气设计图纸绘制与校核",
            "配合完成成套项目技术支持文档整理、技术协议参数核对及 BOM 清单输出",
            "协助推进开关柜产品标准化图库实施与工程变更归档"
          ],
          "skills": [
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "must",
              "detail": "【官网 JD 核心要求】熟悉中低压成套开关柜电气原理与一次/二次回路配合"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【官网 JD 折算底线】能读懂开关柜断路器控制、互锁及保护二次原理图"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【官网 JD 明确要求】熟练掌握 CAD 等电气制图软件进行成套出图与改图"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【成套设计底线】了解断路器、接触器、微机综保及互感器基础选型规则"
            },
            {
              "name": "EPLAN 电气设计软件",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【横向对标加分】掌握 EPLAN 标准化端子排表与线号自动生成更易对接成套厂"
            },
            {
              "name": "SolidWorks 机械识图基础",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【跨专业协作加分】官网低压柜机械岗使用 SolidWorks，会看柜体/铜排结构图有助协同"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【标准化加分】能规范编制开关柜技术协议参数表与标准化文档"
            }
          ],
          "interviewFocus": [
            "核查中低压开关柜一二次回路基础：断路器分合闸回路与五防联锁基本逻辑",
            "考察 AutoCAD 实操熟练度以及课程设计中独立完成过的电气制图作品",
            "结合官网储能升压一体机/箱变业务，了解对配电与新能源结合方向的兴趣"
          ],
          "shiftWork": "常白班为主",
          "travelLevel": "翔安园区坐班为主，极少出差"
        },
        {
          "roleId": "plc-debug",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见 2027 独立暑期实习 JD · 参照官网「项目工程师 / 工控与配网自动化终端（DTU/TTU）业务」折算",
          "officialTitles": [
            "项目工程师（电气自动化产品 · 折算实习/助理）",
            "配网自动化与工控调试助理"
          ],
          "internTasks": "协助项目与自动化团队开展智能配电网终端（DTU/TTU）、工控配电系统及低碳综合能源管理项目的硬件接线核查、新品测试支持、通信联调记录及项目文档跟踪。",
          "responsibilities": [
            "协助项目工程师对智能配电终端、工控装置及新产品开发测试提供现场与台架技术支持",
            "配合完成工业配电箱/工控系统 PLC 逻辑验证、通信规约（RS485/以太网）及综合能源采集节点联调",
            "协助跟踪项目进度表、测试问题记录与跨部门工程沟通协调"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【官网 JD 折算底线】能对照工控与配电自动化图纸核查接线与接口信号"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【官网项目岗明确要求】熟练使用 CAD 等制图软件辅助项目技术支持"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网项目岗明确要求】分析与解决问题能力强，能逐级排查测试与联调异常"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【工控业务底线】了解工控系统常见 PLC 逻辑控制与 I/O 信号调试"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【配网终端加分】明翰自动化研发 DTU/TTU 与通讯管理终端，懂 Modbus/RS485 极加分"
            },
            {
              "name": "HMI 触摸屏与组态软件",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【能源管理加分】了解综合能源管理系统/配电管家上位组态逻辑更易切入项目"
            },
            {
              "name": "储能系统架构（BMS / PCS / EMS）",
              "category": "基础理论",
              "level": "plus",
              "detail": "【业务延伸加分】了解储能变流升压一体机及智慧储能系统架构有助对接新能源项目"
            }
          ],
          "interviewFocus": [
            "问对智能配网终端（DTU/TTU）、综合能源监控或工控系统信号采集的基本理解",
            "问在课程实验或仿真中遇到异常（信号无响应/通信超时）时如何定位排故"
          ],
          "shiftWork": "常白班为主",
          "travelLevel": "翔安园区项目支持为主，偶需配合现场交付"
        },
        {
          "roleId": "tech-support",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见 2027 独立暑期实习 JD · 参照官网「售前技术支持工程师（优秀应届生亦可）及售后工程师（继保方向）」折算",
          "officialTitles": [
            "售前技术支持工程师（中低压配电 · 优秀应届生亦可）",
            "继保调试 / 售后技术支持助理"
          ],
          "internTasks": "售前方向协助工程师完成中低压配电方案配置报价与投标技术响应文档；售后方向跟随工程师学习 35kV 及以下继电保护测试仪器使用、年检维保方案整理及故障排查记录。",
          "responsibilities": [
            "协助开展中低压智能开关柜与配电系统售前方案整理、报价清单核算与投标技术响应",
            "在导师指导下学习配电工程继电保护定值核对、二次回路试验记录及年检维保方案编制",
            "协助整理客户现场技术咨询与故障闭环档案"
          ],
          "skills": [
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "must",
              "detail": "【官网售后/售前核心】熟悉电力系统一二次设备原理及 35kV 及以下继电保护基础"
            },
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【电力系统底线】掌握三相交流电路、功率因数与保护整定基本计算逻辑"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【官网售前岗明确要求】熟练掌握 Office 办公软件及 CAD 查看与修改配电方案图"
            },
            {
              "name": "客户沟通与现场抗压",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网双岗明确要求】沟通协调能力强、抗压好、执行力强"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【现场试验加分】熟悉万用表、继保测试仪等常用电力检测仪表使用"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【投标与维保加分】能清晰编写投标技术响应表及配电设施年检维保方案"
            }
          ],
          "interviewFocus": [
            "区分个人意愿：更倾向坐班型“售前配电方案报价”，还是愿意出差的“现场继保调试售后”？",
            "专业基础题：三段式电流保护的基本概念是什么？电压/电流互感器二次侧使用有什么安全禁忌？"
          ],
          "shiftWork": "常白班为主（现场试验视电网停电窗口安排）",
          "travelLevel": "售前支持以厦门园区坐班为主；售后继保调试岗需适应经常出差"
        }
      ],
      "prosAndCons": {
        "pros": [
          "地处厦门翔安火炬园且与厦门理工学院有校企联合培养合作，双选会见面直投机会友好",
          "官网「电气设计工程师」与「售前技术支持工程师」均明文写明“优秀应届生亦可”，新人切入门槛清晰",
          "产品线覆盖中低压开关柜、DTU/TTU 配网自动化、继保工程与储能一体机，强电与自控课程全覆盖"
        ],
        "watchouts": [
          "官网未单设面向大三的统一 8 周暑期夏令营通道，须 2027 年春季双选会或联系 HR（15359290692）主动协商",
          "售后继保工程师岗位明确要求“适应经常出差”，投递时应区分坐班售前/设计与出差型现场继保岗"
        ]
      },
      "sources": [
        {
          "label": "厦门明翰电气官方企业介绍（含明翰自动化与雄山电力）",
          "date": "2026-12-22",
          "sourceKind": "official-portal",
          "url": "https://www.minghan.com.cn/cn/aboutInfo.aspx",
          "lead": null
        },
        {
          "label": "厦门明翰电气官方招聘信息栏（含售后继保/项目/电气设计/售前技术支持 JD）",
          "date": "2026-12-22",
          "sourceKind": "official-portal",
          "url": "https://www.minghan.com.cn/cn/JobList.aspx",
          "lead": null
        },
        {
          "label": "厦门明翰电气官方联系与翔安基地地址页",
          "date": "2026-12-22",
          "sourceKind": "official-portal",
          "url": "https://www.minghan.com.cn/cn/Contact.aspx",
          "lead": null
        },
        {
          "label": "高校就业网与双选会明翰电气校招及联培线索（fzu.edu.cn / xujc.com / chsi.com.cn）",
          "date": "2026-12-22",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "fzu.edu.cn / xujc.com / chsi.com.cn 公开报道明翰电气与厦门理工校企联培及双选会参会记录，2027 春季需补具体专场直达链接与暑期日薪标准"
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "evada-xm",
      "name": "厦门爱维达电子",
      "fullName": "厦门市爱维达电子有限公司 / 爱维达（厦门）技术有限公司",
      "city": "厦门",
      "districts": [
        "厦门市海沧区新阳路 10 号爱维达科技园（集团总部、研发与制造基地）"
      ],
      "track": "电力电子/储能与配电",
      "companyType": "国家级高新技术企业 / 国家级专精特新重点“小巨人”企业",
      "coreProducts": [
        "模块化/高频/工频在线式 UPS 不间断电源及 5G 基站/通信电源",
        "光伏逆变器、并离网光储一体机及工商业/户用储能变流器（PCS）",
        "微模块数据中心（MDC）基础设施及电力模组解决方案"
      ],
      "researchedAt": "2026-12-23",
      "lastTrackedAt": "2026-12-23",
      "recruitStatus2027": "open-campus",
      "trackingNote": "2026-12-23 首次建档巡检：官网 joinus/38.html（2026-09-20 批次）与 joinus/37.html 校招页均 HTTP 200 在线，公开招聘厦门硬件/软件/售前/项目支持岗；暂未单设 2028 届独立暑期实习专批，2027 春季可依托厦理横向项目联系或直投 hr@evadaups.com 协商。",
      "trackingLogs": [
        {
          "date": "2026-12-23",
          "status": "open-campus",
          "summary": "候选池转正入库 #29。实测 evadaups.com/about/、joinus/37.html 与 joinus/38.html（2026-09-20 更新）均 HTTP 200，确认五天八小时工作制及厦门硬件（含 UPS 单板及器件应力测试）、软件、售前、售后校招口径；暂未见 2028 届独立 8 周暑期实习简章。"
        }
      ],
      "internshipProfile": {
        "internType": "高校横向产学研对接与校招/社招助理工程师跟岗（官网暂未单设独立暑期夏令营批）",
        "summer2MonthOk": "官网未单设统一 8 周暑期营，但与厦门理工学院电气工程与自动化学院建有重大横向科研合作；2027 春季可通过学院横向团队或直投 hr@evadaups.com / 18060902417 协商暑期 8 周测试/硬件助理实习",
        "durationReq": "未公开独立暑期最短时长标准；电源硬件测试与工程周期较连续，面试需提前确认暑期 2 个月全勤排期",
        "weeklyDays": "官网明文实行「五天八小时工作制」，加班费另计，节假日按国家规定执行",
        "openWindowRef": "无固定暑期网申批；官网 joinus/37.html 校招与 joinus/38.html 社/校招（最近更新 2026-09-20）常年在线，春秋两季面向福建高校同步开放投递",
        "conversionPolicy": "提供技术及管理双通道晋升空间，协助档案接收、厦门户口办理及助理/中高级职称评审；实习表现优异可通过校招通道直接留用",
        "stipendNote": "官网未单独公开大三短期实习日薪标准（待 2027 春季联系 HR 核实）；正式录用享五险一金、满勤奖、工龄奖、年终奖、餐补及部分岗位宿舍",
        "summerFit": "negotiable",
        "windowGroup": "spring-main",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "高匹配（海沧电能变换小巨人 + 厦门理工重大横向项目合作伙伴 + 电力电子直系对口）",
        "reason": "爱维达扎根海沧新阳路 10 号 28 年，是国家专精特新重点“小巨人”，产品线（UPS、储能 PCS、光伏逆变器）与科华数据同属电力电子直系赛道，且与厦门理工学院电气工程与自动化学院签订过“高效智能储能变流系统关键技术研发”等重大横向项目。官方五天八小时作息清晰，极其适合作为科华之外的海沧电源/测试备选。"
      },
      "internshipAndRecruit": {
        "channels": [
          "爱维达官网加入我们（https://www.evadaups.com/joinus/37.html 校招 / 38.html 社招）",
          "官方简历投递邮箱：hr@evadaups.com / zy@evadaups.com",
          "官方招聘专线：18060902417 / 0592-8105999",
          "厦门理工学院电气学院横向课题组及 BOSS 直聘 / 猎聘“爱维达电子”"
        ],
        "program": "五天八小时制 + 技术/管理双通道 + 高校产学研及储能横向科研协同",
        "timelineNote": "建议 2027 年 3–5 月携带“电力电子拓扑仿真（如 Buck/逆变器）与示波器测纹波整理报告”邮件联系 hr@evadaups.com 或致电 18060902417，同时关注学院储能变流横向项目组内推机会，争取 7–8 月海沧园区硬件测试或技术支持实习。",
        "benefits": [
          "五天八小时工作制，加班费另计，五险一金齐全",
          "满勤奖、工龄奖、年终奖、餐补、加班工作餐及部分岗位宿舍",
          "协助办理档案接收、厦门户口及助理工程师/工程师职称申报评审"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "五天八小时常白班工作制（无流水线两班倒，研发/测试按项目节点偶有加班且加班费另计）",
        "travelLevel": "硬件/测试/研发岗以厦门海沧园区为主；售前支持有短期出差；售后校招岗需接受外派项目与长期出差",
        "certNote": "实习阶段不强制提前持证；因涉高压直流母线与 UPS/PCS 功率测试，实验室注重器件应力测试安全与安规隔离操作规范。"
      },
      "matchedRoles": [
        {
          "roleId": "ee-test",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见 2027 独立暑期实习 JD · 参照官网「硬件工程师（校招）单板及系统器件应力测试职责」折算",
          "officialTitles": [
            "硬件测试助理 / 器件应力测试实习生（参照校招折算）",
            "电源与储能 PCS 验证测试实习生"
          ],
          "internTasks": "在海沧研发与测试实验室协助工程师对 UPS 电源及储能 PCS 单板与功率器件（IGBT/MOSFET、电容、电感）开展电压电流应力测试、效率与纹波波形抓取、安规/温升记录及测试优化。",
          "responsibilities": [
            "协助搭建 UPS、光伏逆变器及储能 PCS 测试台架，执行单板与系统器件应力测试",
            "操作示波器、功率分析仪与电子负载采集开关波形、效率曲线及温升数据并编写测试记录",
            "配合研发工程师复现样机保护异常与元器件失效点，辅助完成设计优化验证"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【官网 JD 明确要求】掌握模电、数电基本原理，能读懂开关电源驱动与采样电路"
            },
            {
              "name": "电力电子拓扑（整流/斩波/逆变）",
              "category": "基础理论",
              "level": "must",
              "detail": "【官网 JD 明确要求】掌握各种电力电子电路拓扑工作原理，理解逆变与 UPS 变换过程"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "must",
              "detail": "【测试核心底线】会用示波器测电源纹波、PWM 驱动波形与功率器件开关电压电流应力"
            },
            {
              "name": "功率分析仪与电子负载",
              "category": "仪器测试",
              "level": "must",
              "detail": "【电源测试底线】理解电子负载拉载与电源效率、功率因数测量基本接线规范"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【实习底线】能将应力测试原始表格与波形截图整理为规范的验证报告"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【应力测试加分】能定位样机过流、过压或温升偏高时的排查方向"
            },
            {
              "name": "安规与 EMC 测试基础",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【加分项】了解 UPS/PCS 耐压、绝缘间距及 EMI 传导干扰基础概念"
            },
            {
              "name": "储能系统架构（BMS / PCS / EMS）",
              "category": "基础理论",
              "level": "plus",
              "detail": "【产品拓展加分】了解 IP66 储能变流器 PCS 与光储一体机系统接口逻辑"
            }
          ],
          "interviewFocus": [
            "硬核专业课直问：常见整流、Buck/Boost、全桥逆变拓扑工作原理及器件耐压/应力怎么测？",
            "实验实操还原：在学校做电力电子实验时，如何用示波器测量电源纹波与驱动信号避免地线干扰？",
            "有逆变器、UPS 仿真或电赛电源类项目经验会在官网明确写明的条件下获得优先考虑"
          ],
          "shiftWork": "五天八小时常白班（无流水线两班倒）",
          "travelLevel": "极少出差（立足厦门海沧园区）"
        },
        {
          "roleId": "equip-elec",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见 2027 独立暑期实习 JD · 参照官网「硬件工程师（校招/2026-09-20）」与「软件工程师（PWM调制）」折算",
          "officialTitles": [
            "硬件工程师助理（UPS / 储能 PCS · 参照校招折算）",
            "电力电子功率硬件实习生"
          ],
          "internTasks": "协助硬件团队整理 UPS 与储能 PCS 原理图、BOM 元器件清单，跟学电感/高频变压器功率磁性器件选型计算与电路仿真，并协助制作单板硬件测试文档。",
          "responsibilities": [
            "协助开展 UPS 电源与储能 PCS 单板原理图核对、BOM 整理及磁性元件参数核算",
            "利用仿真软件辅助验证电力电子变换器拓扑工作点及辅助电源回路",
            "配合完成单板焊接辅助、通电前静态检查及硬件设计文档归档"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【官网 JD 明确要求】扎实的模电、数电与电路分析理论功底"
            },
            {
              "name": "电力电子拓扑（整流/斩波/逆变）",
              "category": "基础理论",
              "level": "must",
              "detail": "【官网 JD 核心要求】熟练掌握整流、DC/DC、逆变等电力电子拓扑及电感变压器基本作用"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【硬件底线】能看懂电源控制板、功率级母线及驱动隔离电路原理图"
            },
            {
              "name": "Altium Designer 硬件/PCB 基础",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【单板硬件底线】会用 AD/EDA 工具查看硬件原理图与 PCB 功率环路布局"
            },
            {
              "name": "储能系统架构（BMS / PCS / EMS）",
              "category": "基础理论",
              "level": "plus",
              "detail": "【业务加分】了解储能 PCS 直流侧电池接口与并网控制需求"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【整机集成加分】了解工频/模块化 UPS 输入输出断路器、继电器与浪涌器件选型"
            },
            {
              "name": "C 语言与自动化脚本基础",
              "category": "软件与脚本",
              "level": "plus",
              "detail": "【软件协同加分】官网软件岗要求 ARM 嵌入式 C 编程与 PWM 调制基础，懂 C 更易软硬协同"
            },
            {
              "name": "竞赛或电源实测项目经历",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【官网明确优先项】有逆变器、UPS 或电赛电源开发/仿真经历优先考虑"
            }
          ],
          "interviewFocus": [
            "电感与变压器在开关电源/逆变器中的磁芯选型与饱和电流考量",
            "如果暂缺实物板卡经验，能展示完整的 Multisim 闭环开关电源/逆变仿真分析将非常加分"
          ],
          "shiftWork": "五天八小时常白班",
          "travelLevel": "极少出差（厦门海沧研发中心）"
        },
        {
          "roleId": "tech-support",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见 2027 独立暑期实习 JD · 参照官网「售前工程师（厦门/深圳）」与「售后工程师（校招）」职责折算",
          "officialTitles": [
            "售前技术支持助理（UPS / 数据中心微模块 · 参照校招折算）",
            "售后现场调试支持实习生"
          ],
          "internTasks": "售前方向协助工程师制定 UPS 与微模块数据中心应用方案、整理投标方案 PPT 与配电容量计算；售后方向跟随团队整理客户交付技术问题分析档案与常见报警处理手册。",
          "responsibilities": [
            "协助开展 UPS、微模块数据中心及光储产品应用方案配置、技术文档与 PPT 编制",
            "协助跟踪客户项目交付过程中遇到的产品参数咨询与常规技术问题",
            "在导师带领下学习电源安装调试流程与客户质量问题闭环分析"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【官网校招明确要求】本科电气/电子专业，熟悉模拟与数字电路基础原理"
            },
            {
              "name": "客户沟通与现场抗压",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网双岗明确要求】善于沟通表达、逻辑清晰，具备客户现场协调与抗压潜质"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网售前岗明确要求】具备基本文案、技术方案文档编写与 PPT 演说基础"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网售后岗要求】能配合分析产品交付和运行过程中的质量与接线异常"
            },
            {
              "name": "电力电子拓扑（整流/斩波/逆变）",
              "category": "基础理论",
              "level": "plus",
              "detail": "【技术支持加分】懂在线式双变换 UPS 与逆变器基本原理更能讲透技术方案"
            },
            {
              "name": "储能系统架构（BMS / PCS / EMS）",
              "category": "基础理论",
              "level": "plus",
              "detail": "【方案拓展加分】了解光储一体机及数据中心备电整体架构"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【微模块监控加分】懂 UPS 与数据中心监控常用的 RS485/Modbus 协议更易上手"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【现场调试加分】会用万用表核对现场输入输出电压、相序与接地"
            }
          ],
          "interviewFocus": [
            "区分个人倾向：售前岗偏坐班做方案与短期出差；售后校招岗明确写明「可接受外派项目和长期出差」",
            "如何根据客户机房负载功率（kW/kVA）估算 UPS 容量与蓄电池备电配置"
          ],
          "shiftWork": "五天八小时常白班（现场保电或交付视项目时间而定）",
          "travelLevel": "售前支持以厦门园区+短期出差为主；售后支持需接受外派与长期出差"
        }
      ],
      "prosAndCons": {
        "pros": [
          "国家级专精特新重点“小巨人”，深耕 UPS 与储能 PCS 28 年，与厦门理工学院有重大横向科研合作，专业主线高度契合",
          "官网明确实行「五天八小时工作制、加班费另计」，且不设晶圆厂两班倒，是海沧园区除科华、盈趣外极其优质的电源实训对照样本",
          "硬件工程师 JD 直接包含「单板及系统器件应力测试」，对想往电力电子测试/硬件方向积累经验的大三学生很友好"
        ],
        "watchouts": [
          "官网未单设面向大三的统一 8 周暑期夏令营批，且暂未公布独立暑期日薪，须 2027 春季借助学院横向或 HR 直投协商",
          "官网软件校招岗明确注明“硕士优先”，本科生建议优先切入「硬件测试 / 功率硬件助理」或「售前技术支持」方向；售后岗则需注意长期出差要求"
        ]
      },
      "sources": [
        {
          "label": "爱维达官方企业简介与发展历程（含专精特新重点小巨人及 IP66 PCS 认证，evadaups.com/about）",
          "date": "2026-12-23",
          "sourceKind": "official-portal",
          "url": "https://www.evadaups.com/about/",
          "lead": null
        },
        {
          "label": "爱维达官方招聘专栏（2026-09-20 更新批次：硬件/软件/售前/项目支持及五天八小时福利）",
          "date": "2026-12-23",
          "sourceKind": "official-portal",
          "url": "https://www.evadaups.com/joinus/38.html",
          "lead": null
        },
        {
          "label": "爱维达官方校园招聘专栏（硬件/软件/售前/售后校招要求与 hr@evadaups.com）",
          "date": "2026-12-23",
          "sourceKind": "official-portal",
          "url": "https://www.evadaups.com/joinus/37.html",
          "lead": null
        },
        {
          "label": "厦门理工学院电气学院与爱维达重大横向合作及第三方实习日薪线索（fj.gov.cn / people.com.cn / zhipin）",
          "date": "2026-12-23",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "fj.gov.cn / people.com.cn 报道厦门理工学院电气学院与爱维达签约“高效智能储能变流系统关键技术研发”重大横向项目，2027 春季可核实具体合作实验室接口与大三暑期日薪标准"
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "motic-electric-xm",
      "name": "麦克奥迪（厦门）电气",
      "fullName": "麦克奥迪（厦门）电气股份有限公司 / 麦克奥迪（厦门）电气科技有限公司 / 麦克奥迪（厦门）智能电气有限公司（SZ 300341）",
      "city": "厦门",
      "districts": [
        "厦门市火炬高新区（翔安）产业区舫山南路 808 号 / 810 号（电气板块研发、高压试验与智能制造基地）"
      ],
      "track": "电力电子/储能与配电",
      "companyType": "A股创业板国有控股混合所有制上市企业（SZ 300341 · 北京亦庄投资控股实控 · 亚太地区最大环氧绝缘件制造商）",
      "coreProducts": [
        "10kV–1,100kV 中压、高压、超高压及特高压输配电环氧绝缘件（年产能 130 万件，固封极柱/套管/盆式绝缘子）",
        "固体绝缘一体化配电解决方案与新型电力系统高压绝缘核心部件",
        "固态变压器（SST）高频高压绝缘关键技术研发（厦门市 SST 创新联合体牵头单位）"
      ],
      "researchedAt": "2026-12-24",
      "lastTrackedAt": "2026-12-24",
      "recruitStatus2027": "watch",
      "trackingNote": "2026-12-24 首次建档巡检：官网招聘信息页 JobsInfo/ 当前显示“暂无招聘”，CandidatesGuide/ 明确投递邮箱 recruit@motic-electric.com 与三路班车/免费工作餐；暂未见面向 2028 届的 2027 暑期专项公告，2027 春季可依托厦理联合培养基地/SST 创新联合体线索及直投邮箱沟通。",
      "trackingLogs": [
        {
          "date": "2026-12-24",
          "status": "watch",
          "summary": "候选池转正入库 #30。实测 motic-electric.com/About/、TalentConcept/、JobsInfo/、CandidatesGuide/、Contact/ 均 HTTP 200；JobsInfo/ 当前显示暂无公开在招职位，后续盯紧 2027 春招宣讲与猎聘/BOSS 直聘岗位释放。"
        }
      ],
      "internshipProfile": {
        "internType": "高校校企联合培养/实践教学基地通道 + 春秋季校园管培生（青蓝计划）及社招助理岗直联（官网暂未单设大三 8 周暑期夏令营网申）",
        "summer2MonthOk": "官网未单设面向大三本科生的统一 8 周暑期项目；但麦克奥迪与厦门理工学院签有校企联合培养/实践教学基地协议，且 2026-06 牵头成立厦门市固态变压器（SST）创新联合体（厦理工参与），2027 年 3–5 月可通过学院指导老师或邮件 recruit@motic-electric.com 协商翔安基地 8 周试验/技术支持/电气助理实习",
        "durationReq": "未公布统一大三 8 周暑期条款；输配电高压绝缘产品研发、电场仿真与 DQE 质量验证周期较连贯，常规日常/校企实习建议保障至少 2 个月全勤或衔接大四毕业实践",
        "weeklyDays": "官网应聘指南公示正常上下班有三路免费班车往返公司，并设晚 19:00 和 20:30 两班加班班车；研发、质量试验与技术支持通常为五天标准工时制（具体实习出勤天数待与 HR 确认）",
        "openWindowRef": "参考 2024–2026：春招（3–4 月）与秋招（9–11 月）通过省内高校就业网及“青蓝计划”管培生通道开展宣讲，猎聘/BOSS 直聘不定期挂出仿真设计、变压器/磁电与 DQE 职位",
        "conversionPolicy": "官网人才理念明确建有「管理、技术、业务」三条职业发展通道、职业辅导委员会与外派高校深造培训机制，服务满两年可协助办理厦门户口；「青蓝计划」实行双导师制护航，表现优异可通过校招留用",
        "stipendNote": "大三短期暑期实习日薪未在官网公开披露（待 2027 春季核实）；第三方校招线索显示管培生硕士参考约 10–15K/月（本科面议）；官网明确公示享免费工作餐、三路免费通勤班车、五险一金、团体意外险、双薪及年终奖金，生产相关岗位提供免费宿舍",
        "summerFit": "negotiable",
        "windowGroup": "spring-main",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "高匹配（翔安高压绝缘龙头 + 国资控股上市平台 + 厦门理工校企联合培养基地暨 SST 创新联合体牵头方）",
        "reason": "麦克奥迪电气是国内极少数覆盖 10kV–1,100kV 特高压环氧绝缘件的上市龙头（ABB 长期战略伙伴，同处翔安火炬园），与厦门理工学院不仅建有研究生校企联合培养与实践教学基地，更在 2026 年 6 月共同参与成立“厦门市固态变压器（SST）创新联合体”，主攻高频高压绝缘瓶颈。官网明文保障免费工作餐与三路通勤班车，对大三电气本科生而言，是继 ABB、施耐德、华电开关、明翰电气之后又一极具强电/高压绝缘特色的厦门配电赛道关键样本。"
      },
      "internshipAndRecruit": {
        "channels": [
          "麦克奥迪（厦门）电气官网招聘栏目（https://www.motic-electric.com/JobsInfo/ 与 CandidatesGuide/）",
          "官方简历直投邮箱：recruit@motic-electric.com（总机电话：0592-5628287；集团邮箱 hr@motic.com）",
          "厦门理工学院校企联合培养/SST 创新联合体校内对接通道、福建高校就业网及猎聘 / BOSS 直聘“麦克奥迪（厦门）智能电气”"
        ],
        "program": "“青蓝计划”双导师制 + 管理/技术/业务三通道 + 厦门理工联合培养实践基地",
        "timelineNote": "2027 年 3–4 月重点关注学院实践教学基地通知及福建高校春季双选会，携带「高压开关柜绝缘/一次二次回路笔记」或「电路/电磁场仿真作业」直投 recruit@motic-electric.com，争取翔安基地 7–8 月测试/电气设计或技术支持跟岗实习。",
        "benefits": [
          "免费工作餐（含中晚餐）及正常上下班三路免费通勤班车（另设 19:00 / 20:30 加班班车）",
          "五险一金、团体意外及补充工伤险、带薪年假、年底双薪及年终奖金",
          "生产相关岗位提供免费宿舍；统招大专及以上服务满两年并考核通过可协助办理厦门户口"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "研发设计、DQE 质量试验、仿真与技术支持岗为常规常白班制（无半导体晶圆厂 12 小时倒班）；高压试验站或车间试制交付节点按项目排班",
        "travelLevel": "电气研发、高压绝缘试验与 DQE 质量岗立足厦门翔安基地；大客户技术支持与销售工程涉及国内电网/开关厂客户现场配合出差",
        "certNote": "实习阶段不强制持高压电工证；但因涉及 10kV–1,100kV 中高压绝缘部件耐压、局放（局部放电）与高电压绝缘试验，极看重高电压安全隔离规范与电磁场/绝缘基础理论。"
      },
      "matchedRoles": [
        {
          "roleId": "equip-elec",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见 2027 独立暑期实习 JD · 参照麦克奥迪「研发工程师 / 仿真设计工程师 / 管培生（电气类）」公开岗位要求折算",
          "officialTitles": [
            "电气研发助理 / 仿真设计助理实习生（参照校招及社招折算）",
            "高压绝缘部件结构与电场设计助理"
          ],
          "internTasks": "在翔安研发中心协助工程师开展 10kV–40.5kV 及以上环氧固封极柱/套管图纸整理、BOM 核对、电气间隙与爬电距离校核，并跟学使用 CAD 及有限元工具进行简单电场/热场仿真前处理与实验数据对照。",
          "responsibilities": [
            "协助开展中高压开关柜绝缘件、固封极柱或变压器配套部件图纸校核、技术资料与 BOM 整理",
            "跟学辅助建立机械/电场有限元仿真模型，整理型式试验对比数据以验证仿真有效性",
            "配合研发与工艺团队跟踪新产品试制打样及内部评审技术文档归档"
          ],
          "skills": [
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "must",
              "detail": "【行业核心底线】理解 10kV–40.5kV 中压开关柜固封极柱、绝缘套管在一次主回路中的绝缘配合要求"
            },
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【工科本科底线】扎实的电路、电磁场与电气工程基础理论功底"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【公开岗位折算底线】能读懂中高压输配电设备一次接线图与绝缘结构装配图"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【公开 JD 明确要求】仿真与研发岗位明确要求熟练使用 CAD 制图工具"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【研发底线】规范整理研发设计计算书、试制跟踪表与仿真对比记录"
            },
            {
              "name": "SolidWorks 机械识图基础",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【极强加分】环氧浇注绝缘件与模具、装配尺寸紧密耦合，会看三维结构/公差图非常吃香"
            },
            {
              "name": "安规与 EMC 测试基础",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【高压绝缘核心加分】理解电气间隙、爬电距离、工频耐压与雷电冲击绝缘配合概念"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【外企客户协同加分】产品直供 ABB 等国际一线电力装备大厂，能看懂 IEC 高压标准原文优先"
            }
          ],
          "interviewFocus": [
            "高压绝缘物理概念：什么是爬电距离与电气间隙？在 10kV–35kV 开关柜里固封极柱相比传统空气绝缘有什么优势？",
            "工具与工程素养：除了 AutoCAD，是否接触过基础有限元（如 ANSYS/Maxwell）或 SolidWorks 识图？"
          ],
          "shiftWork": "常规常白班（研发试制节点配合排班，官网配 19:00/20:30 加班班车）",
          "travelLevel": "极少出差（立足厦门翔安火炬园基地）"
        },
        {
          "roleId": "ee-test",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见 2027 独立暑期实习 JD · 参照「电气性能测试 / DQE 质量工程 / 型式试验验证」岗位要求折算",
          "officialTitles": [
            "DQE 质量与电气性能测试助理实习生（参照校社招折算）",
            "中高压绝缘型式试验与失效分析跟岗生"
          ],
          "internTasks": "协助质量检测中心与 DQE 团队对环氧绝缘件及固态变压器高频绝缘样件开展工频耐压、局部放电（PD）、机械强度及试产过程检验数据记录，协助整理质量异常 8D 分析报告与失效追溯档案。",
          "responsibilities": [
            "协助执行新产品试产导入（NPI）及电气性能检验数据录入、波形与试验结果整理",
            "配合试验工程师记录高电压耐压、局放或温升型式试验原始参数并归档检验报告",
            "协助开展制程质量异常数据统计及 8D/RCA 改善追踪记录"
          ],
          "skills": [
            {
              "name": "安规与 EMC 测试基础",
              "category": "仪器测试",
              "level": "must",
              "detail": "【核心试验底线】熟悉耐压测试（Hi-pot）、局部放电、绝缘电阻与高压安全隔离操作规范"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【试验室底线】准确记录试验条件、仪器量程、实测数据与合格判定报告"
            },
            {
              "name": "质量工具与 8D/RCA 分析",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【DQE/客诉质量核心】熟练运用鱼骨图、5Why、8D 与 MSA 思维协助定位试产及客诉质量根因"
            },
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【测试理论底线】理解高电压测量分压原理、电容电流与绝缘介质损耗基本概念"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【实验室通用技能】会用示波器与万用表辅助检测采集信号与控制回路通断"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【失效分析加分】具备从测试现象反推工艺气泡、材料界面还是结构电场集中的分析意识"
            },
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "plus",
              "detail": "【行业衔接加分】了解开关柜整机出厂试验要求更易理解客户端对绝缘件的检验标准"
            }
          ],
          "interviewFocus": [
            "质量与试验规范性：如果一批绝缘件在耐压试验中出现击穿或局放超标，你会从哪些维度协助做 8D 排查？",
            "高压试验安全意识：在高压测试区实习时，对安全围栏、接地棒放电和双人监护的理解"
          ],
          "shiftWork": "检测与 DQE 岗位主要为常白班（量产检验班组存在轮班可能，实习生以白班为主）",
          "travelLevel": "极少出差（集中在厦门翔安试验检测中心）"
        },
        {
          "roleId": "tech-support",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见 2027 独立暑期实习 JD · 参照「技术支持 / 销售工程师 / 青蓝计划技术管培」岗位要求折算",
          "officialTitles": [
            "技术支持 / 售前方案助理实习生（参照校招及青蓝计划折算）",
            "输配电大客户技术对接助理"
          ],
          "internTasks": "协助技术支持与业务团队整理国内外开关厂客户技术协议参数表、对接样件选型与型式试验认证资料包，并协助跟进客户现场装配与绝缘配合常见技术咨询记录。",
          "responsibilities": [
            "协助整理中高压绝缘件选型手册、客户技术协议参数对照表及产品认证报告资料包",
            "协助跟进下游开关柜厂或电网项目客户的技术咨询登记与研发答疑转办",
            "协助准备技术交流 PPT、产品参数规格书（Datasheet）及客诉服务归档"
          ],
          "skills": [
            {
              "name": "客户沟通与现场抗压",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【校招管培明确要求】沟通表达清晰、逻辑有条理，具备较强的抗压与跨部门协调能力"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【售前支持底线】能规范编写技术规格参数表、产品选型说明与客户反馈纪要"
            },
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "must",
              "detail": "【业务理解底线】熟悉开关柜及输配电设备额定电压、电流与短时耐受电流等核心参数"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【方案对接底线】能看懂客户提供的开关柜主接线及结构安装接口需求"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【国际客户加分】公司长期配套国内外一线输配电巨头，英文技术文档读写能力突出者占优"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【配网方案加分】了解固体绝缘配网设备与常见开关元件参数匹配规律"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【售后支持加分】能协助梳理客户端装配间隙、密封或绝缘异常初步排查清单"
            }
          ],
          "interviewFocus": [
            "技术表达能力：如何用 2 分钟向非材料专业的客户解释“环氧绝缘件在开关柜中起什么核心作用”？",
            "对出差与跨团队沟通的接受度及对电气/电力装备行业的长期兴趣"
          ],
          "shiftWork": "常规常白班工作制",
          "travelLevel": "实习期以翔安总部资料与技术支持为主；正式技术支持/销售工程师岗需适应国内客户出差"
        }
      ],
      "prosAndCons": {
        "pros": [
          "国资控股A股上市平台（300341），亚太规模领先的 10kV–1,100kV 环氧绝缘件制造商，且 2026 年牵头成立厦门市固态变压器（SST）创新联合体",
          "与厦门理工学院合作基础极深（研究生校企联合培养基地/实践教学基地 + SST 创新联合体共同体），是翔安火炬园极具特色的强电/高电压材料与装备结合样本",
          "福利保障规范透明：官网明示免费工作餐、三路免费通勤班车（含加班班车）、五险一金、双薪及协助落户政策"
        ],
        "watchouts": [
          "官网 JobsInfo/ 当前（2026-12-24）暂未挂出公开在招列表且无独立大三 8 周暑期夏令营网申，必须依靠春季直投 recruit@motic-electric.com 或厦理校企渠道主动争取",
          "电气业务偏重高电压绝缘件与环氧材料工艺（纯 PLC 编程或电力电子拓扑开发岗位体量不如海为、科华、爱维达大），更适合对高压开关柜/绝缘试验/SST 电力装备感兴趣的同学"
        ]
      },
      "sources": [
        {
          "label": "麦克奥迪（厦门）电气官方公司概况（motic-electric.com/About，含 300341 上市背景及 10kV–1,100kV 环氧绝缘件业务）",
          "date": "2026-12-24",
          "sourceKind": "official-portal",
          "url": "https://www.motic-electric.com/About/",
          "lead": null
        },
        {
          "label": "麦克奥迪（厦门）电气官网人才理念（motic-electric.com/TalentConcept，含三通道发展、免费工作餐/通勤车/宿舍、双薪与落户）",
          "date": "2026-12-24",
          "sourceKind": "official-portal",
          "url": "https://www.motic-electric.com/TalentConcept/",
          "lead": null
        },
        {
          "label": "麦克奥迪（厦门）电气官网招聘信息页（motic-electric.com/JobsInfo，2026-12-24 实测 HTTP 200，当前显示“暂无招聘”）",
          "date": "2026-12-24",
          "sourceKind": "official-portal",
          "url": "https://www.motic-electric.com/JobsInfo/",
          "lead": null
        },
        {
          "label": "麦克奥迪（厦门）电气官网应聘指南（motic-electric.com/CandidatesGuide，含 recruit@motic-electric.com 与三路班车/加班车信息）",
          "date": "2026-12-24",
          "sourceKind": "official-portal",
          "url": "https://www.motic-electric.com/CandidatesGuide/",
          "lead": null
        },
        {
          "label": "麦克奥迪（厦门）电气官网联系我们（motic-electric.com/Contact，翔安产业区舫山南路 808 号及 0592-5628287）",
          "date": "2026-12-24",
          "sourceKind": "official-portal",
          "url": "https://www.motic-electric.com/Contact/",
          "lead": null
        },
        {
          "label": "厦门理工联合培养/SST 创新联合体及“青蓝计划”第三方校社招线索（people.com.cn / fujian.gov.cn / motic.com / career.xujc.com / liepin）",
          "date": "2026-12-24",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "people.com.cn 与 fujian.gov.cn 报道 2026-06-10 麦克奥迪牵头成立厦门市固态变压器（SST）创新联合体（厦门理工学院等参与）及联合培养基地；career.xujc.com、yingjiesheng.com 与 liepin.com 载有“青蓝计划”管培生、仿真设计工程师（CAD/FEM 电场仿真）及 DQE 岗位线索（2027 春季需直投邮箱核实本科暑期名额）"
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "eastasia-mach-xm",
      "name": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
      "fullName": "厦门鼎熔岩科技股份有限公司（原厦门东亚机械工业股份有限公司 · 旗下核心品牌：捷豹 JAGUAR 空压机 · SZ 301028）",
      "city": "厦门",
      "districts": [
        "厦门市同安区西柯镇西柯街 611 号（总部及老制造基地，距厦门理工集美校区约 15–18 km）",
        "厦门市同安区同翔高新城片区布塘中路与银鹭大道交叉口西南侧（新制造基地，总建面约 31.98 万㎡，2026 年中期竣工验收备案）"
      ],
      "track": "高端装备与智能制造",
      "companyType": "A股创业板上市企业（SZ 301028 · 2026-01-26 由“东亚机械”更名为“鼎熔岩” · 国家级专精特新“小巨人” / 国家绿色工厂）",
      "coreProducts": [
        "永磁变频螺杆式空气压缩机（连续四年工信部“能效之星”榜首）、无油双螺杆机及离心式空压机",
        "螺杆真空泵、鼓风机及配套压缩空气干燥净化后处理装备",
        "空压机永磁同步电机驱动、变频控制柜与新基地高自动化加工/装配/台架测试产线"
      ],
      "researchedAt": "2026-12-25",
      "lastTrackedAt": "2026-12-25",
      "recruitStatus2027": "watch",
      "trackingNote": "2026-12-25 候选转正入库 #31（P1 优先）：实测官网 jaguar-compressor.com 及 /recruit、/recruit/41、/contact 均 HTTP 200。当前 /recruit/41 校园招聘页暂空，/recruit 社会招聘挂牌设备主管（本科机电/电气 9–15K）、IE 工程师（7–12K）、真空研发、售前应用（8–15K）等且多岗明文“优秀应届毕业生亦可”；未见 2028 届 2027 暑期专项，建议 2027 年 3–5 月结合新基地投产窗口在厦理春招双选会及 BOSS/猎聘主动直联（同时搜“鼎熔岩/东亚机械/捷豹空压机”）。",
      "trackingLogs": [
        {
          "date": "2026-12-25",
          "status": "watch",
          "summary": "候选深挖转正入库 #31（P1）：实测 jaguar-compressor.com/recruit（社招在招设备主管/IE/研发/售前，多岗欢迎优秀应届生）与 /recruit/41（校招页空表）均 HTTP 200；核实 2026-01-26 更名为厦门鼎熔岩科技股份有限公司且同翔高新城新基地 2026 年中竣工验收，暂未见 2028 届暑期公告。"
        }
      ],
      "internshipProfile": {
        "internType": "官网社招多岗明文标注“优秀应届毕业生亦可”，但未设独立「2028 届 8 周暑期夏令营」或常设日常实习生专栏；建议春季借同安/同翔新基地产能爬坡窗口主动直联协商",
        "summer2MonthOk": "暂未见公开的 2028 届 8 周暑期专批；但老基地位于同安西柯（距厦理 15–18 km 具备走读条件）且同翔高新城新基地刚竣工验收、设备/电气扩编需求真实，2027 年 3–5 月以“厦门理工电气本科 · 同城可全勤 8 周”主动对接 HR 或通过双选会争取设备工程/测试/电控助理实习可行性高",
        "durationReq": "未见官网统一暑期时长条款；设备安装验收、变频控制柜图纸梳理与台架测试辅助 8 周内可形成明确产出，但需在面试前确认是否接受 2 个月短周期",
        "weeklyDays": "研发、电气设计与设备管理内勤多为标准白班工时（项目赶节点有加班）；产线试车/一线车间可能涉及加班或排班，具体实习排班待面试确认",
        "openWindowRef": "参考 2026 实况：官网社会招聘常年挂牌且多个本科岗欢迎应届生；校园招聘页（/recruit/41）冬季暂空，重点关注 2027 年 3–6 月同安/同翔高新城春招专场、厦理双选会及 9–11 月秋招",
        "conversionPolicy": "作为深交所上市装备企业，新基地产能扩张期对机电/电气设备与研发应用人才有持续编制；若暑期完成 8 周技术或设备组跟岗，可顺势衔接 2027 秋招正式岗位",
        "stipendNote": "未见官方公开大三暑期实习日薪（待核实）；官网实测挂牌参考月薪：设备主管 9–15K、IE 工程师 7–12K、研发及售前应用工程师 8–15K；新基地规划配宿舍楼，但 8 周短期暑期实习生是否提供免费宿舍未核实",
        "summerFit": "negotiable",
        "windowGroup": "spring-main",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "高匹配（P1 第一梯队 · 厦门同城 A 股上市智造龙头 + 永磁电机/变频/PLC 核心产品咬合电气主线 + 新基地竣工扩编窗口）",
        "reason": "公司于 2026-01-26 正式更名为厦门鼎熔岩科技（原东亚机械，品牌捷豹空压机，301028），2025 年营收 12.08 亿、员工约 995 人、2026 前三季度营收 11.02 亿（+16.5%），同翔高新城 31.98 万㎡新制造基地于 2026 年中竣工验收。其核心产品永磁变频螺杆空压机与《电机学》《电力电子》《自动控制》天然契合，且同安西柯老基地距厦门理工集美校区仅 15–18 km，是本批候选中最具同城通勤便利性与设备电气扩编红利的 P1 标的。"
      },
      "internshipAndRecruit": {
        "channels": [
          "鼎熔岩科技（捷豹空压机）官网招聘页（https://www.jaguar-compressor.com/recruit 与校园招聘 /recruit/41）",
          "官网联系通道（https://www.jaguar-compressor.com/contact ，全国电话 400-611-3080，综合邮箱 eam@jaguar-compressor.com，注：非 HR 专邮，投递前建议先致电确认）",
          "厦门理工学院春季双选会、厦门人才网（xmrc.com.cn）、BOSS 直聘/猎聘（务必同时检索“鼎熔岩”“东亚机械”“捷豹空压机”三个关键词）"
        ],
        "program": "新基地产能爬坡期设备/研发/售前梯队补强（官网社招多岗开放“优秀应届毕业生亦可”）",
        "timelineNote": "2027 年 3–4 月盯紧同安/同翔高新城春招与厦理双选会，4–6 月在官网及 BOSS/猎聘私信 HR 争取 7–8 月 8 周设备验收/变频电控/整机测试助理跟岗，面试务必确认进技术/设备部而非纯机械装配线。",
        "benefits": [
          "A 股创业板上市制造业平台（国家专精特新“小巨人” + 国家绿色工厂），合规度与财务透明度高",
          "同安西柯基地距集美仅 15–18 km，同城实习通勤/短租成本低，且同翔新基地规划建有配套宿舍楼",
          "官网公示技术与设备类岗位参考薪资 7–15K/月，常规制造业上市平台具备五险一金与餐补/食堂配套（具体实习福利待确认）"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "研发、电气设计与设备管理岗位以标准白班为主（项目节点或产线搬迁调试期可能加班）；一线试车与加工车间可能涉及排班，面试需明确实习排班",
        "travelLevel": "设备工程、电气设计与厂内台架测试立足厦门同安基地，极少出差；售前应用与售后技术支持涉及经销商培训、招投标对接或现场排故出差",
        "certNote": "实习不强制持电工证；但空压机涉及 380V 三相永磁电机、变频器与工业高压储气罐试车环境，须重视车间噪声防护与安全断电规范。"
      },
      "matchedRoles": [
        {
          "roleId": "fab-equip",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见 2027 独立暑期 JD · 参照官网实测在招「设备主管（生产部门 · 本科机电/电气 9–15K）」及「IE 工程师（欢迎应届生）」折算",
          "officialTitles": [
            "设备工程师助理 / 新基地设备验收实习生（参照官网生产部门设备主管折算）",
            "IE 与产线自动化改善实习生（官网明文欢迎优秀应届毕业生）"
          ],
          "internTasks": "协助生产设备团队围绕同安老基地与同翔新基地开展加工/装配设备巡检维保计划梳理、备件台账统计、新购高精度设备选型验收资料整理与基础故障应急记录。",
          "responsibilities": [
            "协助执行车间生产设备的定期巡检、预防性维保（PM）记录与备品备件台账监控",
            "配合参与同翔新基地新设备的选型资料评估、到货验收检查与现场通电调试记录",
            "协助整理设备操作保养 SOP 文档、利用 CAD/表格统计设备稼动率与效率改善数据"
          ],
          "skills": [
            {
              "name": "设备点检保养（PM）与 OEE 改善",
              "category": "产线设备运维",
              "level": "must",
              "detail": "【官网 JD 明确要求】设备主管职责首条即负责设备巡检维保、备件管控与设备利用率提升"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【产线设备底线】能读懂数控机床、空压机试车台及车间自动化专机控制柜原理图"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【官网 JD 明确要求】设备主管与 IE 工程师均明文要求熟练使用 AutoCAD 制图软件"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网 JD 要求】负责设备故障应急处理与动手排查，强调工作主动性与实操分析能力"
            },
            {
              "name": "机械识图与气动液压基础",
              "category": "产线设备运维",
              "level": "plus",
              "detail": "【旋转机械装备加分】压缩机/真空泵厂区大量涉及气动阀、液压夹具与机械装配结构"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【新基地验收加分】规范编制设备点检表单、验收纪要与日常运维 SOP 手册"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【新厂产线升级加分】同翔新基地自动化产线与试车系统涉及 PLC 信号联锁排查"
            }
          ],
          "interviewFocus": [
            "新基地建设期适应力：如何协助团队推进新设备到货验收与日常点检表搭建？",
            "实操排查逻辑：车间一台大型电机或变频驱动设备突然跳闸停机，你的安全断电与排查步骤是什么？"
          ],
          "shiftWork": "设备管理与 IE 部门常规白班为主（新基地搬迁与产线试车节点可能配合加班）",
          "travelLevel": "极少出差（立足厦门同安西柯与同翔高新城两座制造基地）"
        },
        {
          "roleId": "equip-elec",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见 2027 独立暑期 JD · 参照第三方平台「电气工程师 / 电气设计开发」及空压机永磁变频电控职责折算",
          "officialTitles": [
            "电气设计助理实习生（空压机控制柜与变频驱动方向 · 折算）",
            "永磁变频电控与台架测试辅助跟岗生"
          ],
          "internTasks": "协助研发/电气工程团队梳理永磁变频螺杆空压机控制柜电气原理图、核对接触器/变频器/传感器 I/O 表与 BOM 清单，并配合台架测试采集电压、电流、温升与能效数据。",
          "responsibilities": [
            "协助绘制与核对永磁变频空压机、真空泵电控柜电气原理图、端子接线表及元器件 BOM",
            "跟学变频器参数配置、PLC/控制器逻辑与 Modbus 通讯在空压机联控中的应用",
            "配合完成空压机整机试车台的电气通电检查、传感器信号核对与标准化降本资料整理"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【核心产品底线】能读懂 380V 三相空压机主回路、变频器外围接线与保护控制电路图"
            },
            {
              "name": "变频器与电机调试",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【产品核心基因】捷豹核心卖点即永磁变频螺杆机，电机拖动与变频调速参数最对口"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【电控柜底线】掌握断路器、接触器、热继电器、开关电源、温度/压力传感器选型核算"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【设计岗位底线】熟练使用 AutoCAD 绘制标准化电控柜图纸与接线图"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【电控线索要求】第三方电气工程师线索涉及 PLC 原理与联控逻辑调试"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【多机联控加分】空压机控制器与变频器、物联网监控模块之间广泛采用 RS485/Modbus 通讯"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【试车台架加分】用万用表/钳形表/示波器辅助排查变频器报障与三相电流不平衡"
            }
          ],
          "interviewFocus": [
            "专业课结合：永磁同步电机相比传统异步电机配变频器用于空压机为什么更节能？",
            "故障定位：空压机现场报变频器过流或压力传感器信号异常，从电气侧怎么分段检查？"
          ],
          "shiftWork": "研发及电气设计岗位常白班为主（项目交付期偶有加班）",
          "travelLevel": "极少出差（常驻厦门同安研发制造基地）"
        },
        {
          "roleId": "tech-support",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见 2027 独立暑期 JD · 参照官网实测在招「售前应用工程师（研发部门 · 8–15K · 欢迎优秀应届毕业生）」及售后技术支持线索折算",
          "officialTitles": [
            "售前应用工程师助理（研发部门 · 官网明文欢迎优秀应届毕业生）",
            "空压机变频电气售后技术支持实习生"
          ],
          "internTasks": "协助研发部售前应用团队整理永磁螺杆空压机与真空泵选型参数表、编写客户技术交流与招投标技术方案文档，并协助归档典型变频报警/传感器故障排查案例库。",
          "responsibilities": [
            "熟悉各系列永磁变频空压机与真空泵技术参数，协助编写售前技术方案与招投标技术响应资料",
            "协助准备面向全国经销商与大客户的产品培训文档、应用选型对比及竞品参数分析",
            "配合整理售后远程技术支持记录（变频器报警代码、电机温升、通讯异常排查指南）"
          ],
          "skills": [
            {
              "name": "客户沟通与现场抗压",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网 JD 明确要求】售前应用工程师明文要求良好的口头及书面表达、沟通与服务意识"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网 JD 核心职责】负责技术方案编写、招投标技术文档、竞品分析与培训课件整理"
            },
            {
              "name": "变频器与电机调试",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【售后/选型底座】理解空压机功率匹配、变频节能核算与常见变频报警代码含义"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【售后支持加分】能协助快速区分机械排气问题还是电气控制/变频器保护触发"
            },
            {
              "name": "SolidWorks 机械识图基础",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【官网 JD 要求】官网售前应用工程师要求熟悉工程制图与三维设计软件识图"
            },
            {
              "name": "质量工具与 8D/RCA 分析",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【官网 JD 要求】明文要求熟悉质量管理与质量保证体系，便于跟进客户端问题闭环"
            }
          ],
          "interviewFocus": [
            "表达与方案能力：如何用通俗语言向工厂客户讲清永磁变频空压机的节能回本逻辑？",
            "实习工作范围确认：确认 8 周暑期以同安总部方案支持和厂内学习为主，不安排长期外地驻场"
          ],
          "shiftWork": "常规白班工作制",
          "travelLevel": "实习期以同安总部为主；正式售前应用/售后支持岗涉及经销商培训与客户现场短差"
        }
      ],
      "prosAndCons": {
        "pros": [
          "A 股创业板上市装备龙头（301028，2025 营收 12.08 亿、2026 前三季 +16.5%），同翔高新城 31.98 万㎡新基地刚于 2026 年中竣工验收，设备工程与电控岗位处于真实扩编窗口",
          "核心产品（永磁同步电机 + 变频调速 + 控制柜 + Modbus 联控）与电气工程主干课高度咬合，且官网多个本科岗明确标注“优秀应届毕业生亦可”",
          "厦门同安西柯总部距厦门理工集美校区仅 15–18 km，具备同城通勤/低成本短租优势，是本轮深挖综合可行性最高的 P1 候选"
        ],
        "watchouts": [
          "已于 2026-01-26 由“东亚机械”更名为“鼎熔岩科技”（品牌仍为捷豹空压机），招聘平台检索必须同时搜三个关键词以免漏检",
          "官网校园招聘页（/recruit/41）当前为空且未见 2028 届暑期专批，须春季主动联系并面试问清直属部门、是否接触原理图/变频/设备验收而非纯机械拧螺丝，以及新基地搬迁期的带教精力与短期宿舍政策"
        ]
      },
      "sources": [
        {
          "label": "鼎熔岩科技（捷豹空压机）官方网站首页（jaguar-compressor.com，2026-12-25 实测 HTTP 200，确认更名厦门鼎熔岩科技股份有限公司、创业板上市及两座工厂规模）",
          "date": "2026-12-25",
          "sourceKind": "official-portal",
          "url": "https://www.jaguar-compressor.com/",
          "lead": null
        },
        {
          "label": "鼎熔岩科技官网社会招聘页（jaguar-compressor.com/recruit，2026-12-25 实测 HTTP 200，在招设备主管 9–15K、IE 工程师 7–12K、真空研发、售前应用 8–15K 等且多岗明文欢迎优秀应届毕业生）",
          "date": "2026-12-25",
          "sourceKind": "official-portal",
          "url": "https://www.jaguar-compressor.com/recruit",
          "lead": null
        },
        {
          "label": "鼎熔岩科技官网校园招聘页（jaguar-compressor.com/recruit/41，2026-12-25 实测 HTTP 200，当前页面无在招校招条目）",
          "date": "2026-12-25",
          "sourceKind": "official-portal",
          "url": "https://www.jaguar-compressor.com/recruit/41",
          "lead": null
        },
        {
          "label": "鼎熔岩科技官网联系我们（jaguar-compressor.com/contact，2026-12-25 实测 HTTP 200，含同安西柯街 611 号、400-611-3080 与 eam@jaguar-compressor.com）",
          "date": "2026-12-25",
          "sourceKind": "official-portal",
          "url": "https://www.jaguar-compressor.com/contact",
          "lead": null
        },
        {
          "label": "上市公司更名公告、2025/2026 财报、同翔高新城新基地竣工及猎聘电气工程师线索（2026-12-25 深挖整理）",
          "date": "2026-12-25",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "财经公告聚合披露：301028 于 2026-01-26 更名“鼎熔岩”，2025 营收 12.08 亿（员工约 995 人、研发 138 人），2026 前三季营收 11.02 亿（+16.50%），同翔新基地（31.98 万㎡）2026-06 竣工验收；liepin.com 见电气工程师/电气设计岗线索（变频器/PLC/Modbus，8–15K），具体暑期 8 周接收及宿舍政策待 2027 春季向 HR 核实"
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "fourfaith-xm",
      "name": "厦门四信（四信数字科技）",
      "fullName": "福建省四信数字科技集团有限公司 / 厦门四信通信科技有限公司 / 厦门四信智慧电力科技有限公司（Four-Faith）",
      "city": "厦门",
      "districts": [
        "厦门市集美区软件园三期诚毅大街 370 号（A 区 06 栋 11 层 / 1103–1104 单元，集团总部、四信通信及四信智慧电力核心研发办公地，紧邻厦门理工集美校区）"
      ],
      "track": "电力电子/储能与配电",
      "companyType": "国家级专精特新“小巨人”企业 / 福建省制造业单项冠军产品企业 / 福建省科技小巨人领军企业（2008 年创立 · 集团近 800–1000 人 · 研发及技术工程人员占比 60%）",
      "coreProducts": [
        "智慧电力配网自动化通信与监测终端（公专一体通信模块、电力无线路由器、适配/内嵌于 DTU/FTU 的配电物联网终端、故障指示器及加密对时方案）",
        "工业级 5G/4G 无线路由器、数传终端 DTU、工控网关、LPWAN 感知终端及物联网云平台",
        "智慧水利、智慧消防、智慧水务及工业物联网一站式通信与数据采集解决方案"
      ],
      "researchedAt": "2026-12-25",
      "lastTrackedAt": "2026-12-25",
      "recruitStatus2027": "watch",
      "trackingNote": "2026-12-25 候选转正入库 #32（P1 高优）：实测官网 fourfaith.cn、/about.html 与 /joinus.html 均 HTTP 200；/joinus.html 当前仅挂牌社招（Java/招投标/渠道/售前专家，邮箱 sxsz@four-faith.com），未见 2028 届 2027 暑期专项及明确的 2027 届官方校招公告（Hotjob 未核验为官方 2027 入口）。因紧邻厦理（集美软三零搬迁通勤）且“四信智慧电力”贴合技术支持与终端测试，建议 2027 年 3–5 月定向直联“四信智慧电力/四信通信”HR 摸底。",
      "trackingLogs": [
        {
          "date": "2026-12-25",
          "status": "watch",
          "summary": "候选深挖转正入库 #32（P1）：实测 fourfaith.cn/about.html 与 /joinus.html 均 HTTP 200（当前挂牌社招，公开邮箱 sxsz@four-faith.com）；厘清集团母公司、四信通信与四信智慧电力三主体边界，未见 2028 届暑期公告，排除 Hotjob 未核验线索。"
        }
      ],
      "internshipProfile": {
        "internType": "官网以社招为主，历史曾通过厦大等高校就业网开展校招（含测试工程师、技术支持工程师、硬件/嵌入式）；未见公开统一的 2028 届 8 周暑期专项网申",
        "summer2MonthOk": "未见官方暑期专项公告；但总部位于集美软件园三期（与厦门理工集美校区同区零搬迁通勤），且技术支持与终端测试岗与电气工程本科高度贴合，2027 年 3–5 月主动联系“四信智慧电力”或“四信通信”HR 争取 7–8 月 8 周软件园总部联调/测试跟岗性价比极高",
        "durationReq": "未见官网硬性实习时长条款；8 周内可围绕配电物联网终端测试、串口/以太网抓包与电力规约（Modbus/IEC 101/104）联调形成清晰可验证成果，须面试确认接受 8 周短周期",
        "weeklyDays": "写字楼研发与测试岗位无工厂流水线两班倒；但第三方社区反馈部分岗位存在大小周或项目节点加班，面试前须当场确认双休与工时",
        "openWindowRef": "参考历史规律：3–5 月春季双选会与 5 月前后 BOSS/邮箱主动直投为争取 2027 暑期实习的关键窗口，9–11 月关注 2028 届秋招",
        "conversionPolicy": "集团 60% 为研发与技术工程人员，若暑期在智慧电力或通信测试/技术支持团队表现扎实，可顺势推进 2028 届秋招录用",
        "stipendNote": "未见公开大三 8 周暑期实习日薪标准（待核实）；官网实测社招参考 6–15K+/月（弹性工时与团建福利）；公司一般不直接提供免费员工宿舍，但对厦门理工集美在校生而言住校通勤基本无额外住宿风险",
        "summerFit": "negotiable",
        "windowGroup": "spring-main",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "高匹配（P1 高优 · 集美软件园三期紧邻厦门理工 + 智慧电力子公司贴合“技术支持 + 测试”主线，偏弱电通信/物联网）",
        "reason": "福建省四信数字科技集团（核心载体厦门四信通信为第二批国家级专精特新“小巨人”，旗下另设厦门四信智慧电力科技）总部就在集美软件园三期诚毅大街 370 号，与厦门理工同处集美，可实现零搬迁低成本暑期通勤。业务上聚焦配网自动化通信终端（DTU/FTU 通信与监测、故障指示器）及工业网关，虽非传统高低压开关柜或纯 PLC 产线厂，却是“技术支持 + 产品测试”探索方向最现实、性价比最高的厦门本地标的之一。"
      },
      "internshipAndRecruit": {
        "channels": [
          "四信集团官网加入我们（https://www.fourfaith.cn/joinus.html ，页内实测投递邮箱 sxsz@four-faith.com）",
          "历史高校校招邮箱线索：sxxz@four-faith.com（源自厦大历史校招，2027 有效性需二次确认；主题建议“学校+专业+姓名+应聘岗位+厦门”）",
          "BOSS 直聘 / 猎聘（务必同时搜索“厦门四信智慧电力科技有限公司”和“厦门四信通信科技有限公司”）及厦门集美/厦大/厦理春季双选会"
        ],
        "program": "事业集群（四信智慧电力 / 四信通信 / 四信工业）研发与技术工程梯队培养",
        "timelineNote": "2027 年 3–5 月盯紧厦门本地高校春招双选会，5 月前后定向投递四信智慧电力/四信通信的“技术支持实习生”与“测试实习生”；面试必问两件事：① 是否固定在厦门软三总部测试/联调而不安排 8 周外派高强度出差；② 当下是否双休及带教安排。",
        "benefits": [
          "集美软件园三期写字楼研发办公环境，距厦门理工集美校区极近，暑期几乎零搬迁/住宿成本",
          "国家级专精特新“小巨人”暨福建省制造业单项冠军产品背书，研发与技术工程人员占比达 60%",
          "官网公示丰富员工活动、学习型社群及法定五险一金保障（具体实习津贴与双休/加班制须面试核实）"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "总部研发与测试岗位为写字楼白班（无工厂两班倒），但职场社区反馈部分部门存在项目期加班或大小周现象，入职前务必核实",
        "travelLevel": "测试工程师立足厦门软三总部极少出差；但技术支持/售后实施正式岗出差频率较高（电力/水利户外配电室或现场交付），8 周暑期须确认留在总部联调支持",
        "certNote": "不强制电工证；但进入智慧电力或工业物联网团队极看重串口/以太网抓包、Modbus/IEC 101/104 电力通信规约基础与清晰的现场故障排查文档能力。"
      },
      "matchedRoles": [
        {
          "roleId": "tech-support",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见 2027 独立暑期 JD · 参照四信历史高校校招「技术支持工程师（智慧电力/物联网）」及 BOSS 岗位要求折算",
          "officialTitles": [
            "技术支持工程师助理（智慧电力 / 配电物联网方向 · 参照校社招折算）",
            "物联网终端与电力通信售前/实施支持实习生"
          ],
          "internTasks": "在集美软三总部协助智慧电力或通信技术支持团队完成配电物联网终端（DTU/FTU 通信模块、工业路由器）参数配置、电力规约联调复现、客户端问题排查登记及售前技术方案文档整理。",
          "responsibilities": [
            "协助开展配网自动化通信终端、工业网关及无线路由器的配置调试、远程排障与测试验证",
            "协助整理面向电力与工业客户的售前技术方案、产品配置手册及常见问题 FAQ 知识库",
            "配合团队复现客户现场上报的通信掉线、规约不匹配或供电异常问题并跟踪研发闭环"
          ],
          "skills": [
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "must",
              "detail": "【核心业务底线】四信核心产品即工业数传 DTU、网关与电力终端，RS485/Modbus 及电力规约联调最关键"
            },
            {
              "name": "客户沟通与现场抗压",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【技术支持底线】面向电力与行业集成商客户解答技术咨询，需逻辑清晰、响应及时"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【排障核心】能区分供电故障、接线/串口参数错误、无线信号弱还是主站规约配置异常"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【交付规范】编写规范的现场调试指导书、问题复现记录与售前方案配置表"
            },
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "plus",
              "detail": "【智慧电力子公司加分】了解配网 DTU/FTU 遥信遥测遥控与故障指示器在配电网中的作用极吃香"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【接线联调加分】能看懂配电终端供电电源、开关量输入与串口端子接线图"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【硬件初查加分】实验室复现客户退返终端供电/接口问题时需用万用表与示波器辅助查验"
            }
          ],
          "interviewFocus": [
            "通信排障思维：如果现场一台配电 DTU 无法向主站上传数据，你会按供电、SIM/网络、串口接线、规约参数怎样逐层排查？",
            "实习边界确认：暑期 8 周明确沟通是否以软件园三期总部联调与技术支持为主，避免长期外派偏远现场"
          ],
          "shiftWork": "总部技术支持常规白班（项目交付或客户紧急割接时需配合响应）",
          "travelLevel": "正式技术支持/售后实施岗出差频率高；暑期实习须在面试时明确限定在厦门总部跟岗"
        },
        {
          "roleId": "ee-test",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见 2027 独立暑期 JD · 参照四信历史高校校招「测试工程师（物联网/通信终端）」职责折算",
          "officialTitles": [
            "测试工程师助理（物联网通信与电力终端方向 · 参照校招折算）",
            "硬件功能与通信协议测试实习生"
          ],
          "internTasks": "协助四信通信/智慧电力测试团队执行工业级路由器、DTU/FTU 通信模块及工控网关的软硬件功能、串口/网络稳定性、高低温老化及电源波动测试，利用串口工具/抓包记录异常并提交缺陷报告。",
          "responsibilities": [
            "按照测试方案搭建配电物联网终端、工业网关与路由器的硬件及通信联调测试环境",
            "执行串口通信、网口吞吐、断电重启、电源纹波与长时间烤机稳定性测试并记录原始数据",
            "协助编写测试用例、整理规范测试报告并在缺陷系统中跟进研发修复验证"
          ],
          "skills": [
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "must",
              "detail": "【终端测试底线】理解嵌入式通信终端直流供电、RS485/以太网接口保护与隔离电路基础"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "must",
              "detail": "【通信终端核心】熟练使用串口调试助手、Modbus 主从模拟工具验证数据透传与帧校验"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "must",
              "detail": "【硬件验证底线】用万用表、示波器检测终端电源跌落、复位波形与串口电平质量"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【测试岗底线】清晰描述异常复现步骤、抓包日志与测试结论，输出结构化报告"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【缺陷定位加分】能在烤机丢包或死机时初步区分固件配置、天线信号还是硬件供电问题"
            },
            {
              "name": "安规与 EMC 测试基础",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【电力/工业场景加分】工业级与配网终端对浪涌、静电（ESD）与宽温电磁兼容要求高"
            },
            {
              "name": "C 语言与自动化脚本基础",
              "category": "软件与脚本",
              "level": "plus",
              "detail": "【自动化测试加分】会用简单脚本解析串口/网络压力测试日志能显著提升测试效率"
            }
          ],
          "interviewFocus": [
            "测试实操：给你一台刚下线的工业 RS485 转 4G DTU，你会设计哪些功能与边界异常测试用例（如断网重连、电源波动）？",
            "赛道预期确认：偏弱电通信与物联网终端测试，而非强电高压耐压测试，是否符合你的兴趣方向？"
          ],
          "shiftWork": "常规白班为主（版本发版或集中烤机节点偶有加班）",
          "travelLevel": "极少出差（固定在集美软件园三期研发测试实验室）"
        },
        {
          "roleId": "plc-debug",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立 PLC 编程岗 · 参照「四信工业（工业网关与 PLC 协议对接联调）」业务方向折算",
          "officialTitles": [
            "工业物联网网关与 PLC 协议联调助理（四信工业业务方向折算）"
          ],
          "internTasks": "协助四信工业/技术支持团队搭建工业网关与主流 PLC（西门子/三菱/Modbus 设备）之间的数据采集与边缘计算联调测试环境，验证寄存器点表采集、云平台上报及远程运维通道。",
          "responsibilities": [
            "协助配置工业物联网网关采集西门子、三菱或 Modbus 协议 PLC 的模拟点位数据",
            "核对工业现场设备与边缘网关之间的通信点表、触发报警规则及断网续传功能",
            "整理工业网关对接常见品牌 PLC 的标准配置案例文档供客户参考"
          ],
          "skills": [
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "must",
              "detail": "【工业网关核心】工业网关与下位机 PLC 对接高度依赖 Modbus-RTU/TCP、串口与工业以太网"
            },
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【联调适配底线】了解主流 PLC 数据区地址与通讯配置（注：四信不以编写复杂产线 PLC 控制为主业，而是做网关数据采集对接）"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【联调排错底线】排查波特率、站号、字节序或接线极性导致的网关采集失败"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【应用案例加分】编写不同型号 PLC 接入四信工业网关的图文实操指南"
            },
            {
              "name": "HMI 触摸屏与组态软件",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【云组态协同加分】理解上位机组态监控画面与变量绑定逻辑便于对接物联网云平台"
            }
          ],
          "interviewFocus": [
            "边界认知：四信工业网关侧重“PLC 数据采集与远程物联网通信”，而非大型非标装备 PLC 工艺逻辑开发，你如何看待这一结合点？",
            "协议基础：讲讲 Modbus-RTU 通信中常见的站号、功能码、CRC 校验及 RS485 终端电阻排查要点"
          ],
          "shiftWork": "常规白班工作制",
          "travelLevel": "实验室联调在集美总部为主（配合客户工业现场网关部署时偶有短差）"
        }
      ],
      "prosAndCons": {
        "pros": [
          "核心研发总部位于厦门集美软件园三期诚毅大街 370 号，紧邻厦门理工集美校区，具备零搬迁、极低通勤成本的天然地理优势",
          "国家级专精特新“小巨人”暨福建省制造业单项冠军产品企业，集团近 800–1000 人且研发技术工程占比达 60%，旗下「四信智慧电力」专攻配网 DTU/FTU 通信与监测",
          "在「技术支持 + 终端测试」两大探索方向上岗位真实存在且写字楼办公无工厂倒班，8 周暑期易产出规约联调与测试报告实证"
        ],
        "watchouts": [
          "核心基因偏弱电通信与物联网终端而非传统高低压开关柜或 PLC 装备制造；官网当前（2026-12-25）仅挂牌社招岗，未见 2028 届暑期公告，须春季主动瞄准「四信智慧电力/四信通信」投递并避开纯招投标/渠道销售岗",
          "职场社区反馈部分部门存在大小周/项目加班，且正式技术支持岗出差频率高；面试 8 周暑期时务必书面或口头确认“不外派长期出差、固定软三总部及具体工作制”"
        ]
      },
      "sources": [
        {
          "label": "四信集团官方网站首页（fourfaith.cn，2026-12-25 实测 HTTP 200，含通信/电力/工业产品线与事业集群架构）",
          "date": "2026-12-25",
          "sourceKind": "official-portal",
          "url": "https://www.fourfaith.cn/",
          "lead": null
        },
        {
          "label": "四信集团官网集团介绍（fourfaith.cn/about.html，2026-12-25 实测 HTTP 200，含 2008 年成立、国家级专精特新小巨人、单项冠军、60% 研发与技术工程人员占比及 700+ 项专利）",
          "date": "2026-12-25",
          "sourceKind": "official-portal",
          "url": "https://www.fourfaith.cn/about.html",
          "lead": null
        },
        {
          "label": "四信集团官网加入我们（fourfaith.cn/joinus.html，2026-12-25 实测 HTTP 200，含在招社招岗示例及官方招聘邮箱 sxsz@four-faith.com）",
          "date": "2026-12-25",
          "sourceKind": "official-portal",
          "url": "https://www.fourfaith.cn/joinus.html",
          "lead": null
        },
        {
          "label": "厦门大学历史校招简章、工商主体拆分与第三方职场口碑线索（2026-12-25 深挖整理）",
          "date": "2026-12-25",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "厦大就业网历史校招含测试工程师、技术支持工程师、硬件/嵌入式及邮箱 sxxz@four-faith.com（2027 有效性待复核）；天眼查/企查查见三主体（四信数字科技集团、四信通信约 170 人、四信智慧电力约 119 人，均位于软三诚毅大街 370 号）；Hotjob 未核验为四信 2027/2028 官方网申入口；BOSS/猎聘与社区见技术支持高出差及部分岗位大小周/加班反馈，待 2027 春季面试核实"
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "wain-xm",
      "name": "厦门唯恩电气（WAIN）",
      "fullName": "厦门唯恩电气有限公司（WAIN ELECTRICAL · 翔安工业重载连接器与新能源高压线束龙头）",
      "city": "厦门",
      "districts": [
        "厦门市火炬高新区（翔安）产业区山亭路 600 号 / 602 号（70,000㎡ 厦门总部研发、检测实验室与生产基地，另在江苏昆山设全资制造子公司）"
      ],
      "track": "电力电子/储能与配电",
      "companyType": "非上市民营制造业专精特新龙头（2005 年创立 · 参保约 1,000–1,200 人 · 第五批国家级专精特新“小巨人” / 2025 国家级“绿色工厂”）",
      "coreProducts": [
        "HA/HE/HD/HSB/HK 等工业矩形重载连接器、M 系列圆形连接器及总线 I/O 模块",
        "新能源汽车大电流高压连接器、储能高压连接系统及定制化电气线束总成",
        "覆盖注塑、五金、压铸、电镀、模具装配车间与环境/电性能综合可靠性检测实验室（38,000+ 料号）"
      ],
      "researchedAt": "2026-12-25",
      "lastTrackedAt": "2026-12-25",
      "recruitStatus2027": "open-campus",
      "trackingNote": "2026-12-25 候选转正入库 #33（P2 二梯队）：实测官网 wainconnector.com、/job、/contact 及校招岗位详情页（id=81 QE 工程师、id=82 新能源研发、id=83 采购、id=91 线束研发）均 HTTP 200；/job 共挂牌 12 岗（含 2026-09 发布的 6 个校园招聘全职岗，明文周末双休、公寓自助餐班车及 hr@wainconnector.com / 0592-7196106）。未见 2028 届暑期专批，核心边界为连接器/线束制造而非成套配电柜或 PLC 集成商，建议 2027 年 3–5 月借厦理春季双选会及邮件直投探测实验室/QE 助理位。",
      "trackingLogs": [
        {
          "date": "2026-12-25",
          "status": "open-campus",
          "summary": "候选深挖转正入库 #33（P2）：实测 wainconnector.com/job（HTTP 200，2026-09 批次 12 岗含 6 个校招全职岗）及详情页 /job/show?id=81/82/83/91，核实周末双休、hr@wainconnector.com、0592-7196106 与山亭路 600/602 号；未见 2028 届暑期专批，明确区分机电连接器制造与强电 PLC 集成。"
        }
      ],
      "internshipProfile": {
        "internType": "官网常设 2026-09 批次校园招聘全职岗（QE 工程师、研发工程师-新能源/线束、工艺工程师、销售工程师、采购专员，明确接受零基础电气/机械应届生培养）；未见独立 2028 届 8 周暑期专批",
        "summer2MonthOk": "暂未见官方暑期实习招募公告；但公司规模超千人、历史有赴厦门理工学院双选会记录且校招明确接受电气专业零基础培养，2027 年 3–5 月可在厦理春季双选会或发邮件至 hr@wainconnector.com 询问检测实验室/QE 质量或新能源连接器研发的 8 周暑期带教位",
        "durationReq": "未见官网硬性暑期实习时长条款；若进入检测实验室或 QE 制程质量组，8 周内可完成可靠性测试记录与 8D 异常分析沉淀，须面试确认是否接受 2 个月短周期",
        "weeklyDays": "官网校招详情页明文标注“周末双休、加班费/调休”；职能/研发/实验室以白班双休为主，但压铸/注塑/电镀等生产车间存在连续排班风险，实习必须提前确认工段",
        "openWindowRef": "参考 2026 实况：官网于 2026-09-09/16 集中发布校招职位并常年开放投递；争取 2027 暑期重点盯 2027 年 3–5 月厦门理工春季双选会及 5–6 月邮件直投",
        "conversionPolicy": "官网明示建有系统专业培训项目（从校园人转变为职场人）、年度调薪计划与跨国学习交流机会，校招通道规范透明",
        "stipendNote": "未见官方公开大三 8 周暑期实习日薪标准（待核实）；第三方厦理双选会线索参考本科校招约 7,000–10,000 元/月（未核验当届原文）；官网校招详情页明文标注享底薪+绩效+年终奖+全勤奖、五险一金、周末双休、精装豪华公寓、自助餐与班车接送（短期 8 周实习生是否同等享受公寓与班车须面试核实）",
        "summerFit": "negotiable",
        "windowGroup": "spring-main",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "中高匹配（P2 二梯队 · 翔安千人级国家级小巨人 + 国家级绿色工厂，贴合 QE 质量可靠性测试与新能源高压连接/线束分支，但不以 PLC/配电柜为主）",
        "reason": "厦门唯恩电气创办于 2005 年，参保千人以上，兼具第五批国家级专精特新“小巨人”与 2025 国家级“绿色工厂”背书。官网 2026-09 批次校招（QE 工程师、研发工程师-新能源/线束、采购专员等）均明文欢迎电气/机械专业应届生零基础培养，并公示周末双休、公寓、自助餐与班车。需要清醒定位的是：唯恩核心业务为高精密工业重载连接器与新能源大电流线束制造，而非成套配电柜或 PLC 自动化系统集成，最适合作为“电气产品可靠性测试/QE + 新能源高压连接”分支的务实二梯队备选。"
      },
      "internshipAndRecruit": {
        "channels": [
          "唯恩电气官网人才招聘专栏（https://www.wainconnector.com/job ，可直接在线投递简历/作品附件）",
          "官方校招/招聘邮箱：hr@wainconnector.com（官网明文要求主题注明“姓名-学校-专业-应聘岗位”）；招聘电话：0592-7196106（总机 0592-7227572）",
          "厦门理工学院就业网春季双选会名录及 BOSS 直聘 / 猎聘搜“厦门唯恩电气有限公司”"
        ],
        "program": "零基础应届生完整培养体系 + 年度调薪与跨国学习交流机制",
        "timelineNote": "2027 年 3–5 月盯紧厦门理工春季双选会与官网更新，5–6 月按格式向 hr@wainconnector.com 直投咨询 8 周暑期实习；面试必问三件事：① 是否进实验室/QE/研发而非注塑装配产线；② 是否执行白班周末双休；③ 短期实习生是否提供翔安公寓或集美方向班车。",
        "benefits": [
          "官网校招明文公示：周末双休、五险一金、加班费/调休、底薪+绩效奖金+年终奖+全勤奖",
          "生活配套（全职口径）：入住精装豪华公寓、自助餐、班车接送及带薪年假（短期实习享受标准待核实）",
          "系统专业的应届生入职培养体系与德/新/美/泰海外全资子公司跨国交流平台"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "官网校招岗（QE/新能源研发/线束研发等）明文标注周末双休，研发与检测实验室为标准白班；压铸、注塑、电镀等生产车间存在加班或倒班可能，须避开纯车间跟线",
        "travelLevel": "QE 质量、检测实验室与研发工程岗立足翔安山亭路 7 万㎡生产基地，极少出差；销售工程师与产品支持岗涉及国内/海外客户拜访",
        "certNote": "校招明文不要求工作经验与特种电工证；但 QE 工程师看重 8D/5Why/鱼骨图/FMEA 基础概念，新能源/线束研发看重 CAD/三维绘图与高电流绝缘防护意识。"
      },
      "matchedRoles": [
        {
          "roleId": "ee-test",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见 2028 届独立暑期 JD · 参照官网实测在招校招全职岗「QE 工程师（id=81，2026-09-09 发布）」及可靠性实验室职责折算",
          "officialTitles": [
            "QE 工程师（校园招聘全职 · 官网 id=81 · 电气/机械等专业零基础培养）",
            "连接器与高压线束可靠性检测实验室助理实习生"
          ],
          "internTasks": "协助 QE 团队与检测实验室跟进圆形/矩形重载连接器与新能源高压线束的制程质量监控、温湿度/盐雾/IP 防护/插拔寿命与耐压绝缘可靠性试验数据记录，并跟学用 5Why、鱼骨图和 8D 完成不良问题闭环。",
          "responsibilities": [
            "协助监控连接器成品组装与线束制程质量数据，及时记录、跟进并反馈现场异常",
            "跟学运用 QC 七大手法、5Why、鱼骨图、8D、SPC 与 FMEA 梳理产线不良根因并跟踪改善验证",
            "协助维护 CP、SIP 等质量标准文件、5M1E 变更试产记录及可靠性测试报告归档"
          ],
          "skills": [
            {
              "name": "质量工具与 8D/RCA 分析",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网 JD 明确要求】QE 校招明文要求了解 QC 七大手法、8D、5Why、SPC、FMEA 基础理论并落地跟学"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网 JD 明确要求】协助更新归档 CP/SIP 质量标准文件、试产数据记录与质量异常报告"
            },
            {
              "name": "安规与 EMC 测试基础",
              "category": "仪器测试",
              "level": "must",
              "detail": "【工业/新能源连接器核心】理解绝缘耐压、接触电阻、温升、IP 防护与电磁屏蔽测试基础概念"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【制程改善底线】能配合工艺、研发联动定位接触件压接不良、密封失效或导通异常"
            },
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "plus",
              "detail": "【工科底座】理解大电流压降、接触电阻发热及信号传输干扰等电学基础"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "plus",
              "detail": "【实验室检测加分】使用万用表、毫欧表或耐压仪协助完成连接器导通与电性能检验"
            }
          ],
          "interviewFocus": [
            "质量思维考察：如果一批新能源高压连接器在抽检中出现温升超标或接触电阻偏大，你会如何借助 5Why 与鱼骨图协助排查？",
            "岗位期望核对：了解 QE 偏制程质量管控与可靠性试验而非强电电网测试，是否愿意扎根工业连接器质量体系？"
          ],
          "shiftWork": "官网校招明文周末双休（常规白班，量产试产跟线阶段配合白班节奏）",
          "travelLevel": "极少出差（常驻厦门翔安火炬园山亭路基地）"
        },
        {
          "roleId": "equip-elec",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见 2028 届独立暑期 JD · 参照官网实测在招校招全职岗「研发工程师（新能源 · id=82）」「研发工程师（线束 · id=91）」折算",
          "officialTitles": [
            "研发工程师（新能源 · 校园招聘全职 · 官网 id=82）",
            "研发工程师（线束 · 校园招聘全职 · 官网 id=91 · 电气/机械专业可投）"
          ],
          "internTasks": "在研发主管指导下参与新能源大电流连接器及工业电气线束的 2D/3D 图纸绘制辅助、DFMEA/公差分析数据整理、研发文档与工程变更跟踪，以及试样阶段的基础电气技术问题复盘。",
          "responsibilities": [
            "协助开展新能源高压连接器与工业电气线束的概念设计资料整理、BOM 核对与设计规范学习",
            "跟学 DFMEA 失效分析、FEA 有限元仿真前处理数据核对与 2D/3D 图纸绘制归档",
            "协助跟进内外部工程变更（ECN）记录及研发试样阶段基础电气与结构问题 8D 复盘"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【线束研发底线】能读懂装备系统间电气连接定义、线束回路分配与接插件针脚定义"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【官网 JD 明确要求】线束与新能源研发校招明确要求了解或快速学习 CAD 绘制 2D 图纸"
            },
            {
              "name": "SolidWorks 机械识图基础",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【官网 JD 明确要求】连接器与线束强依赖机电结构配合，要求了解 NX/Creo/SolidWorks 等三维图纸"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【官网 JD 要求】负责研发工作计划、工程变更记录、仿真核对与试样验证文档归档"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【线束/连接选型加分】理解额定电流、载流量线径匹配、爬电距离与防护等级选型逻辑"
            },
            {
              "name": "质量工具与 8D/RCA 分析",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【官网 JD 点名】新能源研发校招直接列出需系统学习 DFMEA、8D、5Why 与鱼骨图复盘"
            }
          ],
          "interviewFocus": [
            "赛道区分：新能源大电流连接器/线束研发偏向“机电结构 + 电气载流与防护”，和强电配电柜设计的异同是什么？",
            "工具学习力：虽然本科以电气为主，但对 CAD/三维软件及 DFMEA 文档学习的接受度如何？"
          ],
          "shiftWork": "官网校招明文周末双休（研发标准白班制）",
          "travelLevel": "极少出差（立足翔安总部研发中心）"
        },
        {
          "roleId": "tech-support",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见 2028 届独立暑期 JD · 参照官网实测在招「销售工程师（校园招聘）」「产品经理（社招）」客户方案支持职责折算",
          "officialTitles": [
            "销售工程师 / 连接器产品应用支持助理（校园招聘全职折算）"
          ],
          "internTasks": "协助产品与销售团队整理工业重载连接器、新能源储能高压连接器及定制线束的技术选型参数表（从 38,000+ 料号中匹配工况），配合解答工业自动化/新能源客户选型与防护等级咨询。",
          "responsibilities": [
            "协助整理矩形/圆形/新能源连接器技术规格书、耐腐/防水/抗震工况选型对照表",
            "配合销售与产品经理对接机械制造、储能及机器人客户的基础技术需求传递与样件跟踪",
            "协助沉淀大客户应用方案 PPT 与常见连接选型避坑手册"
          ],
          "skills": [
            {
              "name": "客户沟通与现场抗压",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【应用销售底线】具备良好的工科技术表达、大客户沟通与跨部门协同能力"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【选型支持核心】能按电压电流、线径、IP 防护与电磁屏蔽工况准确推荐连接器型号"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【方案支持底线】规范整理客户技术需求清单、选型建议书与样品测试反馈"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【定制线束加分】看懂客户装备的信号与动力接口定义有助于准确报价与定制立项"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【海外布局加分】公司在德、新、美、泰均设全资子公司，懂英文规格书很加分"
            }
          ],
          "interviewFocus": [
            "技术向商务转化：面对一个储能或工业机器人客户的连接器选型需求，你会先确认哪几个电气与环境参数？",
            "岗位倾向：清晰表达自己更偏重技术选型/测试应用，还是纯商务销售拓展"
          ],
          "shiftWork": "常规白班双休（配合客户拜访或展会节点弹性调整）",
          "travelLevel": "低至中等（实习期以翔安总部支持为主；正式销售工程师岗需适应区域出差）"
        }
      ],
      "prosAndCons": {
        "pros": [
          "厦门翔安本土千人级制造业龙头（第五批国家级专精特新“小巨人” + 2025 国家级“绿色工厂”），官网校招明文公示周末双休、五险一金、精装公寓、自助餐与班车",
          "官网 2026-09 批次校招（QE 工程师、新能源研发、线束研发、采购等）明文接受电气相关专业零基础应届生培养，简历投递通道与电话完全公开透明",
          "若能切入检测实验室/QE 质量测试或新能源高压连接器研发，8 周内可沉淀可靠性试验与 8D 质量闭环实证"
        ],
        "watchouts": [
          "本质是精密工业连接器与线束制造大厂而非成套电气柜或 PLC 自动化系统集成商，公开列表未见面向本科应届/实习的独立 PLC 调试或设备电气岗",
          "位于翔安山亭路跨区较远，且官网公寓/班车福利以全职口径描述，8 周短期暑期实习生是否享受入住及班车、能否豁免生产车间倒班均须面试前确认"
        ]
      },
      "sources": [
        {
          "label": "厦门唯恩电气官方网站首页（wainconnector.com，2026-12-25 实测 HTTP 200，含 2005 创立、70,000㎡ 厦门生产基地、38,000+ 料号及产品体系）",
          "date": "2026-12-25",
          "sourceKind": "official-portal",
          "url": "https://www.wainconnector.com/",
          "lead": null
        },
        {
          "label": "厦门唯恩电气官网人才招聘列表（wainconnector.com/job，2026-12-25 实测 HTTP 200，2026-09 批次在招 12 岗含 6 个校园招聘全职岗）",
          "date": "2026-12-25",
          "sourceKind": "campus-notice",
          "url": "https://www.wainconnector.com/job",
          "lead": null
        },
        {
          "label": "厦门唯恩电气校招详情：QE 工程师（wainconnector.com/job/show?id=81，2026-12-25 实测 HTTP 200，含电气专业零基础培养、8D/FMEA、周末双休、公寓自助餐班车及 hr@wainconnector.com）",
          "date": "2026-12-25",
          "sourceKind": "campus-notice",
          "url": "https://www.wainconnector.com/job/show?id=81",
          "lead": null
        },
        {
          "label": "厦门唯恩电气校招详情：研发工程师（新能源）（wainconnector.com/job/show?id=82，2026-12-25 实测 HTTP 200，含 DFMEA/FEA/2D&3D 绘图及 hr@wainconnector.com / 0592-7196106）",
          "date": "2026-12-25",
          "sourceKind": "campus-notice",
          "url": "https://www.wainconnector.com/job/show?id=82",
          "lead": null
        },
        {
          "label": "厦门唯恩电气官网联系我们（wainconnector.com/contact，2026-12-25 实测 HTTP 200，含翔安山亭路 602 号及国内外分支机构）",
          "date": "2026-12-25",
          "sourceKind": "official-portal",
          "url": "https://www.wainconnector.com/contact",
          "lead": null
        },
        {
          "label": "厦理双选会汇总、国家级小巨人/绿色工厂公示及参保规模线索（2026-12-25 深挖整理）",
          "date": "2026-12-25",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "应届生求职网见厦门理工秋季双选会参会与 7–10K 参考薪资线索（未直连核验高校原文）；企查查/天眼查见参保约 1,000–1,200 人；厦门网（2023 第五批小巨人）与人民网（2025 国家级绿色工厂）公开报道；猎聘见高阶设备开发经理社招（10 年经验），短期暑期实习宿舍/班车政策待向 HR 确认"
        }
      ],
      "cities": [
        "厦门"
      ]
    },
    {
      "id": "qunfeng-qz",
      "name": "福建群峰机械",
      "fullName": "福建群峰机械有限公司（关联集团名称：群峰智能机械股份公司 · QUNFENG Machinery）",
      "city": "泉州",
      "districts": [
        "福建省泉州市南安市霞美镇滨江机械装备制造基地滨江大道 18 号（主研发制造基地，占地约 21.5 万㎡）",
        "福建省泉州市清蒙厂区（官网应聘须知同步列出乘车路线；投递时须核实实际入职厂区与签约主体名称）"
      ],
      "track": "高端装备与智能制造",
      "companyType": "非上市中型高新装备制造企业（国家级专精特新“小巨人” / 国家绿色工厂 / 国家火炬计划重点高新技术企业 · 主体参保约 335 人）",
      "coreProducts": [
        "全自动混凝土砌块/砖机成型生产线、加气混凝土砌块生产线及静压固废环保砖成套设备",
        "建筑垃圾与固废资源化综合利用成套智能装备、环卫机械及自动码垛系统",
        "机电液一体化整线电气控制系统（PLC/HMI/变频与伺服驱动/AI 视觉与激光在线质检集成）"
      ],
      "researchedAt": "2026-12-25",
      "lastTrackedAt": "2026-12-25",
      "recruitStatus2027": "watch",
      "trackingNote": "2026-12-25 候选转正入库 #34（P2 中等 · 补强泉州装备 PLC 样本）：实测官网 qunfeng.com、/xiaoyuanzhaopin.html、/shehuizhaopin.html、/yingpinxuzhi.html 及集团站 qunfenggroup.com 均 HTTP 200；校社招页面当前未列具体岗单，实测公开官方 HR 邮箱 hr@qunfeng.com / qfjob@163.com 及招聘电话 0595-22356798 / 22356796 / 18859790111（微信同号）。未见 2028 届暑期专批，南安基地须当地住宿且售后岗出差强，建议 2027 年 3–5 月直接致电或加 HR 微信询问厂内电气装配/测试助理跟岗。",
      "trackingLogs": [
        {
          "date": "2026-12-25",
          "status": "watch",
          "summary": "候选深挖转正入库 #34（P2）：实测 qunfeng.com 校招/社招/应聘须知页均 HTTP 200，拿到一手官方 HR 邮箱 hr@qunfeng.com、qfjob@163.com 及招聘微信同号 18859790111；页面未列实时岗单且未见 2028 届暑期公告，须避开销售邮箱 salecn@qunfeng.com 并重点争取厂内联调/测试助理。"
        }
      ],
      "internshipProfile": {
        "internType": "官网设校园招聘与社会招聘通道但无挂网实时岗单，历史上通过南安人社/泉州本地高校就业网（如闽南科技学院、华侨大学合作线索）及泉州人才网/猎聘常态招募电气设计与调试人才；未见 2028 届 8 周暑期专批",
        "summer2MonthOk": "未见公开 2028 届 8 周暑期专项；重工成套装备厂短期 8 周难以独立承担整线 PLC 编程或海外调试，更现实的切入点是 2027 年 3–5 月直接致电 0595-22356798 或微信联系 HR 18859790111，争取南安滨江基地“厂内电气总装辅助/出厂通电测试记录/跟师读图排故”的 8 周暑期跟岗",
        "durationReq": "未见官方暑期时长硬性规定；若企业要求连续 3–6 个月实习或强制出差驻场则与 8 周暑期冲突，必须在沟通阶段谈清",
        "weeklyDays": "电气设计与厂内调试通常不实行流水线两班/三班倒，以白班及项目交付节点加班为主；但第三方评价提示传统泉州重工民企可能存在单休/六天八小时或大小周，且整线试产/抢修时偶有临时值守（具体制度待与 HR 确认）",
        "openWindowRef": "2027 年 2–4 月关注春季补录及华侨大学/福州大学/闽南科技学院等春招双选会；2027 年 3–5 月为直接电话/邮件/微信联系 HR 探测暑期厂内跟岗的最佳窗口",
        "conversionPolicy": "官网强调“事业激励人才、机制培养人才”；若 8 周厂内测试/调试跟岗积累了扎实读图与排故证据，且能接受泉州南安常驻，2027 秋招可直接冲击其研发电气助理或厂内调试正式岗",
        "stipendNote": "官方未公开暑期实习日薪标准（待确认）；大型工业园通常配套员工宿舍与食堂，但 8 周短期实习生是否免费提供宿舍及收费标准均未核实，跨城赴南安前务必书面确认",
        "summerFit": "negotiable",
        "windowGroup": "spring-main",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "中高匹配（P2 · 泉州南安国家级重工小巨人，与南方路机/铁拓/泉工形成泉州装备 PLC 四强对照，但跨市住宿与出差属性需提前评估）",
        "reason": "福建群峰机械（南安霞美滨江基地）是国家级专精特新“小巨人”与国家绿色工厂，深耕混凝土砌块与固废资源化机电液成套产线，产品远销全球 100+ 国家和地区。其整线电气控制涵盖动力控制柜、主流 PLC、变频器/伺服驱动、液压电磁阀及 AI 视觉检测联调，对想深入工业自动化、电气设计及 PLC 调试的电气本科生专业对口度很高；但相比厦门同城企业，存在南安跨市无法走读、短期宿舍待定及售后调试出差强度高三大现实考量，定位为泉州片区 P2 主动对接标的。"
      },
      "internshipAndRecruit": {
        "channels": [
          "福建群峰机械官网校园招聘与应聘须知（https://qunfeng.com/xiaoyuanzhaopin.html 与 /yingpinxuzhi.html）",
          "官方实测 HR 投递邮箱：hr@qunfeng.com / qfjob@163.com（格式：姓名+应聘部门职务，切勿误投销售邮箱 salecn@qunfeng.com）；招聘电话：0595-22356798 / 22356796、HR 手机/微信同号：18859790111",
          "泉州人才网（qzrc.com）、智联/猎聘/前程无忧及华侨大学/闽南科技学院就业网春季双选会"
        ],
        "program": "建机与环卫研发中心梯队培养 + 厂内整机总装联调与技术服务体系",
        "timelineNote": "老牌重工民企官网更新较慢，2027 年 3–5 月直接拨打 0595-22356798 或添加 18859790111 咨询比干等网申更有效；沟通时明确表明“仅求厂内电气测试/接线核对/调试助理 8 周跟岗、暂不外派海外”，并同步问清宿舍、工作制（单休/双休）与签约主体。",
        "benefits": [
          "国家级专精特新“小巨人” + 国家绿色工厂，占地 21.5 万㎡ 现代化重工装备制造基地，能直面真实工业机电液整线场景",
          "与南方路机、铁拓机械、泉工股份同属泉州成套装备集群，厂内测试与 PLC 联调实战迁移价值极高",
          "园区规模大常规具备食堂/集体宿舍条件（注：实习生享受标准、具体五险一金与单双休制度须面试确认）"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "电气设计与厂内调试通常不实行流水线两班/三班倒，以白班及交付节点加班为主；但传统泉州重工民企可能涉及单休/大小周，出厂试产测试偶有临时加班（具体工作制待 HR 确认）",
        "travelLevel": "电气设计与厂内出厂测试立足泉州南安滨江基地（跨厦门须当地住宿）；售后及现场安装调试工程师出差比例极高且覆盖国内及东南亚/中东/非洲等海外市场",
        "certNote": "实习不强制持证；厂内整机通电联调涉及 380V 工业动力柜与高压液压执行机构，必须严守带教指导与安全断电上锁规程；海外技术支持正式岗重视英语或小语种能力。"
      },
      "matchedRoles": [
        {
          "roleId": "plc-debug",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见 2028 届独立暑期 JD · 参照第三方平台「电气调试工程师 / PLC 控制研发」及厂内整线联调职责折算",
          "officialTitles": [
            "厂内电气与 PLC 调试助理实习生（参照社招调试岗折算）",
            "砌块/固废成套产线出厂联调跟岗生"
          ],
          "internTasks": "在南安滨江总装车间跟随正式电气工程师参与砌块成型机与码垛线出厂前的通电检查、PLC I/O 点表核对、HMI 画面报警测试、变频器/伺服驱动参数核查，并整理 3–5 个典型传感器/排故记录与出厂测试标准表。",
          "responsibilities": [
            "协助开展混凝土砌块/固废成型生产线出厂前厂内单机及整线通电测试与老化验收记录",
            "跟随工程师核对主流 PLC（西门子/三菱/欧姆龙等）、HMI 触摸屏、变频器与液压电磁阀 I/O 联锁逻辑",
            "协助排查接线松动、限位开关误动作与传感器信号异常，记录标准排故闭环文档"
          ],
          "skills": [
            {
              "name": "主流 PLC 编程（西门子/三菱等）",
              "category": "PLC与自动化",
              "level": "must",
              "detail": "【重工产线核心】大型砌块/固废整线高度依赖主流 PLC 逻辑与安全联锁（企业主力品牌面试时确认）"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【厂内联调底线】8 周实习核心产出即完整读懂一套成套砖机电气控制柜原理图与端子接线"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【出厂调试底线】掌握从供电→继电器/保险→传感器→PLC 输入输出的逐段排查逻辑"
            },
            {
              "name": "机械识图与气动液压基础",
              "category": "产线设备运维",
              "level": "must",
              "detail": "【机电液装备核心】砖机与压机采用大量液压比例阀、电磁换向阀与气缸执行机构，懂机电液联动极关键"
            },
            {
              "name": "HMI 触摸屏与组态软件",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【人机联调加分】核对触摸屏手动调试页、参数设定与故障报警弹窗映射"
            },
            {
              "name": "变频器与电机调试",
              "category": "PLC与自动化",
              "level": "plus",
              "detail": "【驱动联调加分】熟悉振动电机、输送带变频器及双伺服驱动基础启停与故障复位"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【测试规范加分】用规范表格沉淀出厂通电测试项、I/O 核对表与排故案例"
            }
          ],
          "interviewFocus": [
            "实习定位务实度：明白 8 周暑期以厂内电气测试辅助、接线核对与跟师排故为主，不夸大为独立设计整线或外派海外",
            "机电液基础：一台液压成型机按下启动按钮后无动作，如何从电气急停、PLC 条件与液压电磁阀方向排查？"
          ],
          "shiftWork": "厂内白班为主（出厂试产交付节点偶有加班，须提前确认是否单休或大小周）",
          "travelLevel": "厂内联调实习固定在泉州南安滨江基地（注：正式现场调试岗出差频繁）"
        },
        {
          "roleId": "equip-elec",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见 2028 届独立暑期 JD · 参照第三方平台「电气工程师 / 电气设计」岗位要求折算",
          "officialTitles": [
            "电气设计助理实习生（成套建机与环保装备方向 · 折算）"
          ],
          "internTasks": "协助建机/环卫研发中心电气设计团队整理砌块机成套产线电气原理图、核对低压配电元器件与 BOM 物料清单、绘制简化信号流向图并辅助整理技术文档与装配指导书。",
          "responsibilities": [
            "协助使用 AutoCAD 或 EPLAN 维护和校对机电液成套设备电气原理图、柜内布局图与端子排表",
            "协助完成低压断路器、交流接触器、开关电源、伺服/变频器及传感器 BOM 选型核对",
            "跟进总装车间电气装配指导需求，收集现场改线反馈并同步更新图档归档"
          ],
          "skills": [
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【电气设计底线】准确理解大型工业装备动力主回路、急停安全回路与控制二次回路"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【行业通用工具】第三方社招明确常用 AutoCAD、EPLAN 完成成套设备原理图与接线表绘制"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【成套控制柜底线】根据大功率振动/搅拌电机负荷核算断路器、接触器与热保护选型"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【研发归档底线】准确整理 BOM 物料表、线号规范与电气技术说明书"
            },
            {
              "name": "EPLAN 电气设计软件",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【标准化加分】掌握 EPLAN 自动化端子表与 BOM 导出更贴合成套装备企业升级方向"
            },
            {
              "name": "电路与模数电基础",
              "category": "基础理论",
              "level": "plus",
              "detail": "【理论底座】扎实的三相交流配电、电拖控制与电磁抗干扰基础知识"
            }
          ],
          "interviewFocus": [
            "图纸规范意识：读懂一张非标重工设备控制柜图纸时，如何快速区分强电动力柜与弱电 PLC 控制区布线？",
            "发展意愿：是否接受在泉州南安基地长期发展，以及对画图与下车间核对装配的平衡态度"
          ],
          "shiftWork": "常规白班工作制（交付节点配合加班，具体单双休待确认）",
          "travelLevel": "极少出差（立足泉州南安滨江研发中心）"
        },
        {
          "roleId": "tech-support",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见 2028 届独立暑期 JD · 参照第三方平台「售后/海外安装调试工程师」职责折算",
          "officialTitles": [
            "售服电气技术支持助理（参考官网应聘须知售服技术员与第三方海外调试岗折算）"
          ],
          "internTasks": "在南安总部协助售后服务团队整理国内外建材厂客户常见电气/PLC/传感器故障案例库、维护双语基础排故手册，并配合出厂试产学习客户培训所需操作流程。",
          "responsibilities": [
            "协助整理国内外制砖与固废成套产线常见电气故障代码、远程排障话术与备件对照表",
            "配合售后技术工程师跟进远程技术支持记录与返厂电控部件检测归档",
            "协助完善面向国内及海外客户的设备电气安全操作与维护保养指南文档"
          ],
          "skills": [
            {
              "name": "客户沟通与现场抗压",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【售服底线】面对工地与建材厂客户停机催促需沉着沟通、有条理地引导远程排查"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【售后核心】快速定位现场传感器损坏、变频器报错或液压电磁阀未得电等常见异常"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【远程支持底线】能远程对照图纸编号指导客户现场电工测量端子电压与通断"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【海外市场加分】产品销往全球 100+ 国家和地区，英语或小语种能力对海外技术支持极为加分"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【知识沉淀加分】把零散维修经验整理为结构化故障排查手册与客户培训 PPT"
            }
          ],
          "interviewFocus": [
            "出差风险评估：清楚区分“8 周厂内跟岗”与“正式售后海外高强度驻场”，提前确认个人对出差的真实接受底线",
            "远程排故演示：客户在电话里反映码垛机频繁急停，你会按什么顺序让对方自查？"
          ],
          "shiftWork": "总部白班为主；客户现场交付与抢修期作息不规律",
          "travelLevel": "正式售后/海外调试岗出差极多（含东南亚、中东、非洲等）；暑期实习须明确限定厂内"
        }
      ],
      "prosAndCons": {
        "pros": [
          "泉州南安国家级专精特新“小巨人”与国家绿色工厂，机电液成套装备（PLC/变频/伺服/液压/AI 视觉集成）对电气工程本科生实战含金量高，与南方路机、铁拓、泉工组成泉州成套装备对照矩阵",
          "官网实测直连公开官方 HR 投递邮箱（hr@qunfeng.com / qfjob@163.com）及招聘电话/微信同号（18859790111），跳过黑盒网申直接电话/微信探测效率高",
          "厂内整机通电联调与接线核对非常适合基础有限的大三本科生在 8 周内拿到原理图+排故闭环+测试表三件套实证"
        ],
        "watchouts": [
          "地处泉州南安霞美镇滨江大道 18 号，无法从厦门走读且短期实习生是否免费提供宿舍未核实；同时存在单休/大小周及主体名称差异（福建群峰机械 vs 群峰智能机械），面试前须核清",
          "官网校社招页暂无具体实时岗单，且售后调试岗具强出差/海外属性；务必勿把销售邮箱 salecn@qunfeng.com 当作简历投递邮箱，且沟通实习时要锁定“厂内电气带教”防沦为纯打包杂工"
        ]
      },
      "sources": [
        {
          "label": "福建群峰机械有限公司中文官网首页（qunfeng.com，2026-12-25 实测 HTTP 200，含成套砌块/固废装备及服务热线 0595-22356789）",
          "date": "2026-12-25",
          "sourceKind": "official-portal",
          "url": "https://qunfeng.com/",
          "lead": null
        },
        {
          "label": "福建群峰机械官网校园招聘页（qunfeng.com/xiaoyuanzhaopin.html，2026-12-25 实测 HTTP 200，含招聘电话 0595-22356798/22356796、微信同号 18859790111 及 hr@qunfeng.com，无实时岗单）",
          "date": "2026-12-25",
          "sourceKind": "official-portal",
          "url": "https://qunfeng.com/xiaoyuanzhaopin.html",
          "lead": null
        },
        {
          "label": "福建群峰机械官网社会招聘页（qunfeng.com/shehuizhaopin.html，2026-12-25 实测 HTTP 200）",
          "date": "2026-12-25",
          "sourceKind": "official-portal",
          "url": "https://qunfeng.com/shehuizhaopin.html",
          "lead": null
        },
        {
          "label": "福建群峰机械官网应聘须知（qunfeng.com/yingpinxuzhi.html，2026-12-25 实测 HTTP 200，含 hr@qunfeng.com、qfjob@163.com、简历命名格式及南安滨江/清蒙双厂区乘车路线）",
          "date": "2026-12-25",
          "sourceKind": "official-portal",
          "url": "https://qunfeng.com/yingpinxuzhi.html",
          "lead": null
        },
        {
          "label": "群峰集团国际站官网（qunfenggroup.com，2026-12-25 实测 HTTP 200）",
          "date": "2026-12-25",
          "sourceKind": "official-portal",
          "url": "https://www.qunfenggroup.com/",
          "lead": null
        },
        {
          "label": "泉州/福建高校就业网及智联/猎聘/泉州人才网社招与工况线索（2026-12-25 深挖整理）",
          "date": "2026-12-25",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "mku.edu.cn（闽南科技学院转载南安人社招聘）、fit.edu.cn（福州理工线索）及福大/华大合作简介均未见 2028 届明确暑期简章；天眼查见主体员工约 335 人（与集团口径差异待核）；智联/51job/猎聘/qzrc.com 见电气工程师、主管电气、海外安装调试岗及重工民企单休/出差特征，具体实习宿舍与工作制待致电 HR 确认"
        }
      ],
      "cities": [
        "泉州"
      ]
    },
    {
      "id": "xuji-xiamen",
      "name": "许继（厦门）智能电力设备",
      "fullName": "许继（厦门）智能电力设备股份有限公司（中国电气装备集团 · 许继集团旗下央企子公司）",
      "city": "厦门",
      "districts": [
        "厦门市翔安区火炬高新区（翔安）产业区翔海路 6 号许继工业园"
      ],
      "track": "电力电子/储能与配电",
      "companyType": "国务院国资委监管央企二级子公司 / 国家级高新技术企业（2009 年成立，中国电气装备集团旗下许继集团与香港聚龙电力合资控股）",
      "coreProducts": [
        "10kV–220kV（覆盖至 550kV 以下）智能化中高压气体绝缘金属封闭开关设备（GIS / HGIS）",
        "35kV 及以下智能中压开关柜、断路器及智能化核心开关元器件",
        "面向国网/南网、发电、轨交与新能源的智能化变配电系统集成解决方案"
      ],
      "researchedAt": "2026-12-25",
      "lastTrackedAt": "2026-12-25",
      "recruitStatus2027": "open-campus",
      "trackingNote": "2026-12-25 首次建档巡检：中国电气装备集团官网（cee-group.cn）及加入我们页实测 HTTP 200，许继集团/许继电气 2027 届校招工作地含「厦门」（网申入口 campus.51job.com/xjzp2027 及 ideal.51job.com/CEE2027 均跳转 http），暂未见 2028 届 2027 暑期专项，2027 年 3–4 月盯紧集团春招与福建高校双选会。",
      "trackingLogs": [
        {
          "date": "2026-12-25",
          "status": "open-campus",
          "summary": "自主拓展新增入库 #35。实测母公司中国电气装备集团 cee-group.cn、gywm/jtjj.htm、xxgk/jrwm.htm 均 HTTP 200；公开渠道显示许继集团 2027 届校招将厦门列为工作地（统一邮箱 xjzp@xj.cee-group.cn，厦门本地历史招聘联络 yangli_xmxj@163.com / 0592-3671666），未见 2028 届独立暑期网申，后续于 2027-03 中旬复查春招宣讲与实习窗口。"
        }
      ],
      "internshipProfile": {
        "internType": "纳入中国电气装备集团 / 许继集团统一春秋季校园招聘体系（工作地点单列「厦门」），辅以本地高校就业网及社会招聘平台日常补充（官网暂未见独立大三 8 周暑期夏令营通道）",
        "summer2MonthOk": "暂未见面向大三本科生的独立 8 周暑期实习统招简章；但翔安翔海路 6 号基地体量稳定且与高校开展科研/拓岗联动，2027 年 3–5 月可通过福建高校春季双选会或直接联络厦门许继 HR（yangli_xmxj@163.com / 0592-3671666）试探 8 周工程设计、调试测试或投标技术支持助理跟岗",
        "durationReq": "未见统一 8 周硬性条款；中高压 GIS/开关柜工程设计与出厂联调流程严谨，若争取日常或暑期跟岗建议尽量预留 2 个月左右连续出勤时间",
        "weeklyDays": "公开渠道标注制造与研发职能常规为常白班标准工时制（项目集中交付或现场试验期间配合排班，具体实习出勤天数待与 HR 确认）",
        "openWindowRef": "参考 2025/2026：许继集团每年 9 月中旬启动大规模秋招（覆盖郑州、许昌、厦门、福州等地）、3–4 月开展春招补录；BOSS 直聘等社招通道常年挂出厦门许继投标资料/技术支持等岗位",
        "conversionPolicy": "央企正规双通道培养与绩效考核机制，通过集团校招网申、笔面试与测评后直签央企子公司正式合同（具体暑期实习直通秋招政策待当期确认）",
        "stipendNote": "未见公开的大三 8 周暑期实习日薪数字（待核实）；高校双选会公开厦门许继校招参考月薪：本科工程设计约 5,000–7,500 元/月、本硕产品设计约 7,500–10,000 元/月，配央企标准五险一金、企业年金、补充医疗保险、食堂福利、上下班班车及厦门人才补贴",
        "summerFit": "negotiable",
        "windowGroup": "spring-main",
        "evidenceStatus": "campus-inferred"
      },
      "fitForXmut": {
        "level": "高匹配（翔安火炬园央企中高压开关底座，与 ABB/施耐德/华电/明翰构成厦门配电“五强”完整图谱）",
        "reason": "许继（厦门）智能电力设备是厦门本地稀缺的国务院国资委央企（中国电气装备集团/许继集团）中高压智能开关装备制造基地，坐落于翔安火炬园翔海路 6 号（紧邻天马、联芯、麦克奥迪、明翰等翔安产业群）。公司核心业务覆盖 10kV–220kV GIS/HGIS 及 35kV 开关柜系统集成，专业需求直接锁定电气工程及其自动化、高电压与绝缘技术、电力电子与自动化；虽然研发设计正编向硕士与双一流有一定倾斜，但其「工程设计」「产品调试测试」「工程技术支持/标书方案」对应用型强电本科极为务实，且享央企企业年金、班车与食堂保障，极具长期发展价值。"
      },
      "internshipAndRecruit": {
        "channels": [
          "中国电气装备集团官网（https://www.cee-group.cn/）加入我们专栏及许继集团统一校招平台（campus.51job.com/xjzp2027，注：HTTP 重定向）",
          "许继集团统一校招邮箱 xjzp@xj.cee-group.cn；厦门许继历史本地招聘联络邮箱 yangli_xmxj@163.com / houyuting_xmxj@163.com（电话：0592-3671666 / 3671600）",
          "高校就业信息网（中南大学/山东大学/国聘平台等）、BOSS 直聘搜“许继（厦门）智能电力设备股份有限公司”"
        ],
        "program": "中国电气装备/许继集团统一校招笔面试体系 + 央企导师带教与工程实战培养",
        "timelineNote": "建议 2027 年 3–4 月重点关注福建高校春季电力装备双选会及“许继招聘”公众号，准备一份「中高压开关柜一次接线与二次防跳/继保识图笔记」联系厦门基地试探暑期调试/设计助理；若走秋招主战，2027 年 9 月中旬第一时间在许继校招门户勾选工作地点「厦门」。",
        "benefits": [
          "央企标准高比例五险一金 + 企业年金 + 补充医疗保险 + 雇主责任险（稳定性极强）",
          "园区提供食堂福利、上下班通勤班车及常白班作息，另有年度体检、高温与节日工会福利",
          "符合条件的本科及以上毕业生可叠加享受厦门市青年人才落户及生活住房补贴政策"
        ]
      },
      "workConditionSummary": {
        "shiftWork": "工程设计、研发及技术支持以常白班标准工时为主（无晶圆厂 12 小时两班倒）；出厂试验、总装调试或重点项目抢交期时需按试验台位排班",
        "travelLevel": "产品/工程设计与厂内出厂试验立足厦门翔安翔海路 6 号基地；工程技术支持与售后服务需适应变电站/电网客户现场配合出差",
        "certNote": "实习及校招阶段不强制提前持有高压电工证；但因涉及 10kV–220kV 高压 GIS 与中压开关设备试验，极看重《电力系统基础》《继电保护》《高电压技术》安全隔离常识与一二次原理图识读准确性。"
      },
      "matchedRoles": [
        {
          "roleId": "equip-elec",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立 2027 暑期专批 JD · 参照许继集团 2027 校招「产品设计 / 工程设计」及中南大学双选会厦门许继岗位要求折算",
          "officialTitles": [
            "工程设计岗（双选会参考本科 5,000–7,500 元/月 · 参照折算）",
            "产品设计 / 电气设计助理实习生（厦门许继）"
          ],
          "internTasks": "协助开关设备工程师开展 10kV–35kV 开关柜及 GIS 汇控柜二次控制原理图、端子排图与接线图校核，整理技术协议参数清单与物料 BOM 表，并配合装配车间核对二次线束走向。",
          "responsibilities": [
            "协助开展中高压开关设备及汇控柜电气二次原理图、端子接线图绘制与标准图库整理",
            "配合工程师核对客户技术协议、一次系统方案及元器件选型 BOM 清单",
            "协助记录试制装配及厂内调试过程中发现的图纸错漏与更改单归档"
          ],
          "skills": [
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "must",
              "detail": "【行业核心底线】理解 10kV–220kV 开关柜/GIS 汇控柜断路器分合闸、闭锁及微机继保配合逻辑"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【校招折算底线】能准确读懂电网一次主接线图及二次控制、信号与联锁原理图"
            },
            {
              "name": "AutoCAD / EPLAN 电气制图",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【工程设计核心】熟练使用 AutoCAD（或 EPLAN）绘制及修改标准化电气二次图纸与端子表"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【配柜设计底线】熟悉二次空开、继电器、转换开关、端子排及辅助触点等常用器件规格"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【央企规范底线】严谨整理工程设计说明书、技术协议偏离表与图档变更记录"
            },
            {
              "name": "EPLAN 电气设计软件",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【效率加分】掌握 EPLAN 跨页关联与自动生成线号/BOM 在大型成套开关厂非常实用"
            },
            {
              "name": "SolidWorks 机械识图基础",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【跨专业加分】高压 GIS 汇控柜与机构箱结构紧凑，能看懂三维机械配合与开孔图更佳"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【集团海外业务加分】能看懂 IEC 开关设备英文标准及海外项目技术规范"
            }
          ],
          "interviewFocus": [
            "强电基本功核查：中高压开关设备二次回路中“防跳回路”和“五防闭锁”的原理是什么？合闸线圈与分闸线圈一般使用什么电压等级控制电源？",
            "工程图档严谨性：在画二次原理图和端子排图时，如何避免现场接线接反或漏接？"
          ],
          "shiftWork": "常规常白班标准工时（重点项目出图或交付节点配合加班）",
          "travelLevel": "以厦门翔安翔海路 6 号基地办公室及装配车间为主，较少出差"
        },
        {
          "roleId": "ee-test",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立 2027 暑期专批 JD · 参照许继集团 2027 校招工程制造类「产品调试测试」职责折算",
          "officialTitles": [
            "产品调试测试工程师（许继集团 2027 校招工程制造类 · 参照折算）",
            "中高压开关出厂试验（FAT）与二次联调助理"
          ],
          "internTasks": "在试验区及装配调试线协助工程师开展中压开关柜与 GIS 汇控柜出厂通电检查、机械分合闸特性测试、耐压/绝缘电阻辅助记录与常规故障复现排查。",
          "responsibilities": [
            "协助开展开关设备二次回路通电动作试验、联锁逻辑核查及机械特性参数记录",
            "配合试验工程师使用万用表、示波器等仪器测录线圈电流/电压波形与保护动作信号",
            "协助整理出厂检验（FAT）测试报告、不合格项（NCR）清单并跟踪整改闭环"
          ],
          "skills": [
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "must",
              "detail": "【试验调试核心】熟悉断路器/隔离开关/接地开关二次控制与电气联锁动作验证逻辑"
            },
            {
              "name": "安规与 EMC 测试基础",
              "category": "仪器测试",
              "level": "must",
              "detail": "【出厂试验底线】掌握绝缘电阻、工频耐压试验安全距离、接地放电与电磁抗扰基础规范"
            },
            {
              "name": "示波器与万用表实操",
              "category": "仪器测试",
              "level": "must",
              "detail": "【产线试验必备】熟练使用万用表查线通断/对地绝缘，并会用示波器观察分合闸激励信号"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【联调排故底线】调试遇“拒分/拒合”或信号不上送时能立刻对照二次图纸追踪断点"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【试验闭环底线】具备有序排查电源极性、接插件虚接、辅助开关切换不到位的能力"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【央企验收加分】规范归档国网/南网监造所需的原始测试数据与出厂试验记录"
            },
            {
              "name": "质量工具与 8D/RCA 分析",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【质量改善加分】能用 5Why/鱼骨图协助分析调试阶段重复出现的接线或器件不良"
            },
            {
              "name": "Modbus / CAN / RS485 通信",
              "category": "通信协议",
              "level": "plus",
              "detail": "【智能站加分】智能开关设备涉及在线监测与测控装置 RS-485/通信规约联调"
            }
          ],
          "interviewFocus": [
            "出厂试验排故思路：如果开关柜上电后按下合闸按钮断路器不动作，你会按什么顺序安全排查？",
            "高压试验安全素养：进入工频耐压或局放测试区时必须遵守哪些基本安全隔离规则？"
          ],
          "shiftWork": "常规常白班（批量交货检验峰期随试验班组安排协调）",
          "travelLevel": "主要集中在翔安许继工业园试验车间与装配区，极少出差"
        },
        {
          "roleId": "tech-support",
          "jdSourceType": "campus-ref",
          "jdSourceLabel": "未见独立 2027 暑期专批 JD · 参照许继集团 2027 校招「工程技术支持 / 售后服务 / 前端技术支持」及厦门许继社招投标支持岗折算",
          "officialTitles": [
            "工程技术支持 / 前端技术支持 / 售后服务工程师（参照 2027 校招折算）",
            "中高压开关投标技术资料与方案支持助理"
          ],
          "internTasks": "协助工程技术支持与市场部门梳理电网/工业项目招标技术规范书、制作开关设备商务/技术投标响应偏离表与选型资料包，并在导师带领下记录现场安装调试问题闭环案例。",
          "responsibilities": [
            "协助整理电网及重点工程项目招标技术规范书，核对电气参数、主接线方案并制作技术应答文档",
            "协助收集整理现场调试及投运期间的常见故障处理案例库与客户培训教材",
            "配合研发与生产团队推进客户技术澄清及现场技术反馈单的内部流转闭环"
          ],
          "skills": [
            {
              "name": "中低压开关柜一次/二次回路与继保",
              "category": "基础理论",
              "level": "must",
              "detail": "【技术支持核心】准确理解电网对开关设备的额定电压、开断电流、温升与保护配合指标"
            },
            {
              "name": "客户沟通与现场抗压",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【央企服务底线】面向国网/南网及大型工程业主，具备清晰严谨的技术交流与抗压素养"
            },
            {
              "name": "技术文档与测试报告编写",
              "category": "工程与软实力",
              "level": "must",
              "detail": "【投标与支持核心】熟练编制标书技术响应表、产品选型方案与现场问题总结报告"
            },
            {
              "name": "电气原理图识读",
              "category": "电气制图与选型",
              "level": "must",
              "detail": "【方案对接底线】能对照客户一次系统图和二次接口需求确认成套供货边界"
            },
            {
              "name": "现场故障诊断与排故思维",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【现场服务加分】能在远程或现场协助判断安装接线、闭锁或辅助触点引发的投运异常"
            },
            {
              "name": "低压配电与元器件选型",
              "category": "电气制图与选型",
              "level": "plus",
              "detail": "【报价选型加分】熟悉开关柜及配套综保、互感器、避雷器等选型配套逻辑"
            },
            {
              "name": "英语读写与技术交流",
              "category": "工程与软实力",
              "level": "plus",
              "detail": "【国际业务加分】许继集团同步招收国际营销与国际商务支持，英文技术读写有助拓宽机会"
            }
          ],
          "interviewFocus": [
            "工程实践适应度：如何看待工程技术支持或售后服务在变电站现场配合调试的出差节奏？",
            "方案转化意识：在审核客户一次系统招标图时，你最先会核实哪几项关键电气参数？"
          ],
          "shiftWork": "常规常白班（现场抢修或投运关键期需配合工程工期）",
          "travelLevel": "厂内投标与技术文件整理阶段立足厦门；工程技术支持与售后服务正式阶段需适应全国变电站/项目现场出差"
        }
      ],
      "prosAndCons": {
        "pros": [
          "国务院国资委监管央企二级子公司（中国电气装备集团/许继集团旗下），位于厦门翔安火炬高新区翔海路 6 号，在厦门电力装备圈中兼具央企平台背书与企业年金/班车/食堂等高稳定性保障",
          "专业 100% 精准对口：主攻 10kV–220kV（及 550kV 以下）智能化 GIS/HGIS 与中压开关设备，与厦门理工《电力系统基础》《高电压技术》《继电保护》强电主课高度咬合",
          "与 ABB、施耐德、华电开关、明翰电气共同构筑厦门翔安/湖里中高压配电“五强”横向对比样本（外企 vs 本土民企小巨人 vs 央企电力装备）"
        ],
        "watchouts": [
          "暂未见独立面向大三在校生的 8 周暑期夏令营官网报名通道；校招主入口纳入中国电气装备/许继集团统一校招平台，大三暑期需主动依托福建春季双选会或直联厦门 HR 试探",
          "集团统一校招研发设计核心岗竞争较激烈（部分硕博及双一流偏好），双非应用型本科宜优先主攻工程设计、产品调试测试与工程技术支持赛道，并注意工程/售后岗的出差属性"
        ]
      },
      "sources": [
        {
          "label": "中国电气装备集团有限公司官方门户（cee-group.cn，实测 HTTP 200，许继厦门上级央企集团主页）",
          "date": "2026-12-25",
          "sourceKind": "official-portal",
          "url": "https://www.cee-group.cn/",
          "lead": null
        },
        {
          "label": "中国电气装备集团官网集团简介（cee-group.cn/gywm/jtjj.htm，实测 HTTP 200，含央企定位与产业布局）",
          "date": "2026-12-25",
          "sourceKind": "official-portal",
          "url": "https://www.cee-group.cn/gywm/jtjj.htm",
          "lead": null
        },
        {
          "label": "中国电气装备集团官网加入我们专栏（cee-group.cn/xxgk/jrwm.htm，实测 HTTP 200，指向集团 2027 校招统一入口）",
          "date": "2026-12-25",
          "sourceKind": "official-portal",
          "url": "https://www.cee-group.cn/xxgk/jrwm.htm",
          "lead": null
        },
        {
          "label": "许继集团 2027 届校招网申线索、高校双选会简章与厦门许继本地联络信息（51job HTTP 重定向、sdu.edu.cn、csu.edu.cn、ncss.cn、zhipin.com）",
          "date": "2026-12-25",
          "sourceKind": "unverified-lead",
          "url": null,
          "lead": "campus.51job.com/xjzp2027（实测 HTTPS 自动重定向至 http://campus.51job.com/xjzp2027/，载明许继集团 2027 届校招工作地含厦门、邮箱 xjzp@xj.cee-group.cn 及研发/工程设计/产品调试测试/技术支持岗）/ ideal.51job.com/CEE2027（重定向至 http）/ csu.edu.cn & sdu.edu.cn & ncss.cn（中南大学双选会载明工程设计 5–7.5K、产品设计 7.5–10K，翔海路 6 号、企业年金/班车/食堂及厦门 HR 邮箱 yangli_xmxj@163.com、houyuting_xmxj@163.com、0592-3671666）/ xjgc.com 本次实测 TLS 连接关闭，暂留作未核验线索"
        }
      ],
      "cities": [
        "厦门"
      ]
    }
  ],
  "skillsCatalog": {
    "schemaVersion": 2,
    "categories": [
      "电气制图与选型",
      "工程与软实力",
      "基础理论",
      "仪器测试",
      "产线设备运维",
      "PLC与自动化",
      "软件与脚本",
      "通信协议"
    ],
    "skills": [
      {
        "name": "电气原理图识读",
        "category": "电气制图与选型",
        "courses": [
          "电路",
          "电机学"
        ],
        "microTask": {
          "mode": "纸笔/读图",
          "task": "找一张三相异步电动机正反转加互锁控制电路图，用红蓝笔分别标出主回路（L1/L2/L3-KM-FR-M）与二次控制回路电流路径，并口述 KM 常闭互锁触点与 FR 热继电器触点的保护顺序。",
          "deliverable": "1 页手绘/电子标注控制回路路径图 + 5 行联锁动作说明"
        }
      },
      {
        "name": "低压配电与元器件选型",
        "category": "电气制图与选型",
        "courses": [
          "电路",
          "电机学"
        ],
        "microTask": {
          "mode": "纸笔/读图",
          "task": "假定一台 7.5 kW / 380 V 三相异步电机，对照施耐德或 ABB 低压元器件选型样本，计算额定电流并选出断路器、交流接触器与热继电器的典型型号与整定区间。",
          "deliverable": "1 份 4 器件选型核算清单（含电流估算公式与选型依据）"
        }
      },
      {
        "name": "技术文档与测试报告编写",
        "category": "工程与软实力",
        "courses": [
          "电力电子实验",
          "电机实验"
        ],
        "microTask": {
          "mode": "纸笔/读图",
          "task": "把最近一次《电力电子技术》或《电机学》实验原始数据整理成企业测试报告格式（测试目的、条件与仪表型号、实测对比表、异常波形分析与结论）。",
          "deliverable": "1 份标准结构 Markdown/PDF 测试报告模板与实测样例"
        }
      },
      {
        "name": "电路与模数电基础",
        "category": "基础理论",
        "courses": [
          "电路",
          "模拟电子技术",
          "数字电子技术"
        ],
        "microTask": {
          "mode": "Multisim仿真",
          "task": "在 Multisim 中搭建由运放 LM358 构成的同相比例放大器与电压比较器电路，分别测试输入过压保护翻转阈值与输出限幅状态。",
          "deliverable": "Multisim 电路图截图 + 阈值实测对比表"
        }
      },
      {
        "name": "现场故障诊断与排故思维",
        "category": "工程与软实力",
        "courses": [
          "电路",
          "电力电子技术",
          "电机学"
        ],
        "microTask": {
          "mode": "纸笔/读图",
          "task": "针对“电机通电不转且热继电器动作”与“开关电源无输出”两个经典情景，分别画出从输入电源→开关/熔断器→控制信号→功率负载的二分法排故树。",
          "deliverable": "2 张结构化故障排除决策树（含测量点与安全断电前提）"
        }
      },
      {
        "name": "AutoCAD / EPLAN 电气制图",
        "category": "电气制图与选型",
        "courses": [
          "工程制图",
          "电气 CAD 基础"
        ],
        "microTask": {
          "mode": "纸笔/读图",
          "task": "按 GB/T 4728 电气图形符号规范，整理常用断路器 QF、接触器 KM、热继电器 FR、中间继电器 KA 的文字符号与触点编号规则，练习绘制一页完整起保停回路。",
          "deliverable": "1 张规范符号与端子编号起保停图纸"
        }
      },
      {
        "name": "EPLAN 电气设计软件",
        "category": "电气制图与选型",
        "courses": [
          "电气 CAD 基础"
        ],
        "microTask": {
          "mode": "纸笔/读图",
          "task": "梳理 EPLAN 中“电位连接、线号自动命名、端子排表与 BOM 清单自动生成”的核心工作流，对比 AutoCAD 纯二维画图的工程差异。",
          "deliverable": "1 页 EPLAN 原理图→端子表→BOM 工程流程笔记"
        }
      },
      {
        "name": "示波器与万用表实操",
        "category": "仪器测试",
        "courses": [
          "电路实验",
          "电力电子实验"
        ],
        "microTask": {
          "mode": "学校实验课",
          "task": "在学校实验台测量直流电源纹波与 PWM 驱动信号时，实践并记录“交流耦合 + 20 MHz 带宽限制 + 接地弹簧最短路径”对测得峰峰值的影响（仅在学校有指导实验条件下操作）。",
          "deliverable": "示波器设置核查清单 + 长地线与短地线纹波对比记录"
        }
      },
      {
        "name": "设备点检保养（PM）与 OEE 改善",
        "category": "产线设备运维",
        "courses": [
          "自动控制原理",
          "工业自动化概论"
        ],
        "microTask": {
          "mode": "纸笔/读图",
          "task": "给出一组模拟产线 8 小时班次日志（停机 35 分钟、换型 25 分钟、良品率 97%），手算时间稼动率、性能稼动率与 OEE，并起草一份日点检 SOP 表格。",
          "deliverable": "OEE 手算推导页 + 1 份 5 项设备日点检表"
        }
      },
      {
        "name": "质量工具与 8D/RCA 分析",
        "category": "工程与软实力",
        "courses": [
          "工程实践",
          "产品测试方法"
        ],
        "microTask": {
          "mode": "纸笔/读图",
          "task": "模拟“配电箱样机温升超标 12 K”异常，按 8D（临时围堵 D3、5Why 根因分析 D4、永久纠正 D5）与鱼骨图（人机料法环测）写一份简明复盘报告。",
          "deliverable": "1 份完整的 8D + 5Why 案例复盘单"
        }
      },
      {
        "name": "主流 PLC 编程（西门子/三菱等）",
        "category": "PLC与自动化",
        "courses": [
          "自动控制原理",
          "PLC 控制技术"
        ],
        "microTask": {
          "mode": "纸笔/读图",
          "task": "为一个“双泵交替运行 + 故障自动切换 + 急停优先”系统分配模拟 I/O 点表（DI/DO），并写出对应的梯形图自锁/互锁/报警复位逻辑。",
          "deliverable": "I/O 地址分配表 + 梯形图逻辑与 5 条异常测试用例"
        }
      },
      {
        "name": "英语读写与技术交流",
        "category": "工程与软实力",
        "courses": [
          "专业英语"
        ],
        "microTask": {
          "mode": "纸笔/读图",
          "task": "下载一份 TI 或英飞凌 MOSFET/IGBT 英文 Datasheet，提取 Vds、Id、Rds(on)、Qg、结温与绝对最大额定值，写一段 3 句话的英文口头选型说明。",
          "deliverable": "英文参数对照摘要 + 60 秒英文技术口述稿"
        }
      },
      {
        "name": "C 语言与自动化脚本基础",
        "category": "软件与脚本",
        "courses": [
          "C 语言程序设计"
        ],
        "microTask": {
          "mode": "纸笔/读图",
          "task": "用 C 语言编写一个轻量级控制台工具：读取模拟测试采集的电压电流数组，自动计算均值、纹波峰峰值、效率及超限告警标志（符合 UTF-8 输出规范）。",
          "deliverable": "可编译运行的 C 源码与 1 组边界输入测试结果"
        }
      },
      {
        "name": "测试上位机基础（LabVIEW / C#）",
        "category": "软件与脚本",
        "courses": [
          "C 语言程序设计",
          "虚拟仪器与测试技术"
        ],
        "microTask": {
          "mode": "纸笔/读图",
          "task": "设计一份自动化产线测试上位机软件框图：包含仪器通信（VISA/串口）、参数下发、CSV 日志自动落盘与 Pass/Fail 判定状态机。",
          "deliverable": "上位机状态机框图 + 测试数据 CSV 字段规范"
        }
      },
      {
        "name": "机械识图与气动液压基础",
        "category": "产线设备运维",
        "courses": [
          "工程制图"
        ],
        "microTask": {
          "mode": "纸笔/读图",
          "task": "对照一份气动二位五通电磁阀+双作用气缸回路图，标出压缩空气 FRL 三联件、节流阀调速位置与磁性开关位置反馈如何接入 PLC DI 口。",
          "deliverable": "气电联控回路标注图 + 3 个常见气路卡阻排查点"
        }
      },
      {
        "name": "客户沟通与现场抗压",
        "category": "工程与软实力",
        "courses": [
          "工程伦理与沟通"
        ],
        "microTask": {
          "mode": "纸笔/读图",
          "task": "编写一份《现场设备异常受理单》模板：如何在电话/现场先稳住客户情绪，并在 5 分钟内问清“机型序列号、报警代码、负载状态与修改前操作”。",
          "deliverable": "标准化技术支持接单问询清单（6 步）"
        }
      },
      {
        "name": "中低压开关柜一次/二次回路与继保",
        "category": "基础理论",
        "courses": [
          "电路",
          "电力系统基础",
          "继电保护原理"
        ],
        "microTask": {
          "mode": "纸笔/读图",
          "task": "对照中压开关柜手车式断路器二次原理图，理清合闸回路、分闸回路与“防跳继电器（TBJ）”是如何防止开关发生反复跳合的。",
          "deliverable": "二次分合闸防跳动作时序说明"
        }
      },
      {
        "name": "安规与 EMC 测试基础",
        "category": "仪器测试",
        "courses": [
          "电力电子技术",
          "电磁兼容基础"
        ],
        "microTask": {
          "mode": "纸笔/读图",
          "task": "梳理开关电源常见 4 项安规/EMC 概念（电气间隙 vs 爬电距离、耐压 Hi-pot、共模/差模传导干扰、浪涌防护器件压敏/TVS 选型作用）。",
          "deliverable": "1 页电源板安规与 EMI 滤波器位置核对笔记"
        }
      },
      {
        "name": "SolidWorks 机械识图基础",
        "category": "电气制图与选型",
        "courses": [
          "工程制图"
        ],
        "microTask": {
          "mode": "纸笔/读图",
          "task": "读懂一张电控柜钣金装配三视图，核对主视图/俯视图/剖视图中的安装孔距公差、门板开孔尺寸及线槽走线空间是否与电气元器件干涉。",
          "deliverable": "电控柜布局校核检查表（5 项尺寸核对点）"
        }
      },
      {
        "name": "电力电子拓扑（整流/斩波/逆变）",
        "category": "基础理论",
        "courses": [
          "电力电子技术"
        ],
        "microTask": {
          "mode": "Multisim仿真",
          "task": "在 Multisim 搭建低压 24 V→12 V Buck 降压电路（含负载切换），对比开关管导通/关断两阶段电感电流斜率与电容纹波电压波形。",
          "deliverable": "Buck 仿真波形图 + 电感电流纹波理论公式回代核对"
        }
      },
      {
        "name": "Modbus / CAN / RS485 通信",
        "category": "通信协议",
        "courses": [
          "工业通信网络",
          "微机原理与接口"
        ],
        "microTask": {
          "mode": "纸笔/读图",
          "task": "手工解析一帧 Modbus-RTU 报文（如 01 03 00 00 00 02 C4 0B），拆出从站地址、功能码、寄存器起始地址、长度与 CRC16，并说明 RS-485 终端电阻 120 Ω 的作用。",
          "deliverable": "Modbus-RTU 帧解析卡片 + RS-485 A/B 线排查要点"
        }
      },
      {
        "name": "储能系统架构（BMS / PCS / EMS）",
        "category": "基础理论",
        "courses": [
          "电力电子技术",
          "储能系统导论"
        ],
        "microTask": {
          "mode": "纸笔/读图",
          "task": "画出工商业储能柜“电芯簇 → BMS（采样/均衡/继电器控制） → 双向 PCS（AC/DC 变换） → EMS（能量调度）”信号与功率流向框图。",
          "deliverable": "1 张储能 3S 系统能量流与通信流结构图"
        }
      },
      {
        "name": "变频器与电机调试",
        "category": "PLC与自动化",
        "courses": [
          "电机学",
          "电力拖动自动控制系统"
        ],
        "microTask": {
          "mode": "纸笔/读图",
          "task": "查阅一台通用低压变频器手册，整理出试车必设的 6 个基础参数（电机额定电压/电流/功率/频率、加减速时间、控制源端子 vs 面板）与过流报警区分。",
          "deliverable": "变频器开环调试 6 参数核对单"
        }
      },
      {
        "name": "电池充放电与环境可靠性测试设备",
        "category": "仪器测试",
        "courses": [
          "测试技术",
          "储能系统导论"
        ],
        "microTask": {
          "mode": "纸笔/读图",
          "task": "设计一份电芯/模组恒流恒压（CC-CV）充放电测试记录表，明确截止电压、截止电流、温升安全红线与高低温箱凝露防护检查步骤。",
          "deliverable": "电池可靠性试验安全核对单与数据模板"
        }
      },
      {
        "name": "功率分析仪与电子负载",
        "category": "仪器测试",
        "courses": [
          "电路实验",
          "电力电子实验"
        ],
        "microTask": {
          "mode": "纸笔/读图",
          "task": "梳理四线制开尔文（Kelvin）接法在测量大电流直流电源效率与电子负载压降时的接线原理，对比两线制压降误差来源。",
          "deliverable": "功率分析仪与电子负载四线制接线示意图与效率公式"
        }
      },
      {
        "name": "竞赛或电源实测项目经历",
        "category": "工程与软实力",
        "courses": [
          "电力电子技术",
          "综合课程设计"
        ],
        "microTask": {
          "mode": "Multisim仿真",
          "task": "即便暂无个人开发板，也可用 Multisim 完整复现一个闭环仿真专题（目标指标→拓扑选型→参数计算→仿真波形与偏差排查），用 STAR 法整理成 3 分钟面试讲述稿。",
          "deliverable": "1 份含仿真波形和问题复盘的简历项目说明卡片"
        }
      },
      {
        "name": "Altium Designer 硬件/PCB 基础",
        "category": "电气制图与选型",
        "courses": [
          "电子电路 CAD"
        ],
        "microTask": {
          "mode": "纸笔/读图",
          "task": "整理开关电源 PCB 布局 5 条铁律（功率大电流环路面积最小、驱动回路远离功率开关节点、开尔文采样走线、铺铜散热与安规间距检查）。",
          "deliverable": "1 页电源单板硬件设计自查 Checklist"
        }
      },
      {
        "name": "HMI 触摸屏与组态软件",
        "category": "PLC与自动化",
        "courses": [
          "PLC 控制技术"
        ],
        "microTask": {
          "mode": "纸笔/读图",
          "task": "为一套产线测试台规划 3 页 HMI 界面线框图（主监控手自动切换、IO 状态诊断页、历史报警弹窗页），标注每个按钮绑定的 PLC 变量类型。",
          "deliverable": "3 页 HMI 人机界面线框草图与变量绑定表"
        }
      }
    ]
  },
  "dailyReports": [
    {
      "batchId": "day-19",
      "day": 19,
      "date": "2026-12-25",
      "taskType": "mixed",
      "file": "daily-2026-12-25-day-19.md",
      "title": "Day 19 巡检收官与央企拓展战报：清零最后 3 家未巡检存量 × 新增「许继（厦门）智能电力设备（#35）」（2026-12-25）",
      "headline": "首轮巡检 100% 清零（华电开关 / 恒安集团 / 金龙客车）× 自主拓展央企「许继（厦门）智能电力设备（#35）」",
      "addedCompanies": [
        "xuji-xiamen"
      ],
      "updatedCompanies": [
        "huadian-xm",
        "hengan-qz",
        "kinglong"
      ],
      "content": "# Day 19 巡检收官与央企拓展战报：清零最后 3 家未巡检存量 × 新增「许继（厦门）智能电力设备（#35）」（2026-12-25）\n\n> **今日执行模式**：`mixed`（1 家新企业深挖 + 3 家最后未巡检存量重点追踪）｜ 本轮完成 Day 18 预留的最后 3 家存量企业（`huadian-xm` 厦门华电开关、`hengan-qz` 恒安集团、`kinglong` 金龙客车）首轮动态巡检，同时自主发掘并入库 **#35 许继（厦门）智能电力设备股份有限公司**（央企中高压开关底座），并向 `phase2Candidates` 补充 **3 家含实测 `https://` 直链的厦门高匹配企业**（华联电子 / 中创新航厦门 / 赛尔特电子）。全库至此推进至 **35 家企业**，且 **35 / 35（100%）已建立动态追踪记录**。\n\n---\n\n## 一、存量 3 家企业 2027 招聘动态首轮巡检（清零未巡检缺口）\n\n| 企业（城市 · 优先级） | 8 周适配 | 本轮状态 | 实测联网核查结论（2026-12-25） | 2027 暑期 / 校招节奏与下一步动作 |\n| :--- | :---: | :---: | :--- | :--- |\n| **厦门华电开关**（厦门湖里 · A） | `negotiable` | `open-campus` | 实测官网 `job.html`（第 1–4 页共 27 岗，全部标注 `2026-12-01`）、`news/923.html` 与 `news.html`（最新 `2026-11-27`）均 **HTTP 200**；当前在招 **9 类 27 届校招**（含「技术储备工程师」20 人及过程/产品质量、海外支持、低压研发等）+ **18 个社招岗**，无实习专批。 | 未见 2028 届暑期专批；**2027-04 上旬**复查官网及 Boss 直聘/实习僧，并主动邮件 `recruitment@huadianswg.cn` 协商 8 周助理跟岗。 |\n| **恒安集团（晋江/泉州基地）**（泉州晋江 · A） | `long-or-senior` | `watch` | 实测 `hengan.com/column/62/` 与北森 `hengan1.zhiye.com`（`/Campus`、`/Intern`）均 **HTTP 200**；直连北森 `GetJobAdPageList` 接口（`PortalType` 0–4）当前均返回 `Total=0`。高校端仍依托 `ncss.cn` 及多校就业网推进 2027 届「千帆计划」（生产管培生·设备方向参考 `5–7K/月`，部分口径 `6–10K/月`）。 | 未见 2028 届 8 周暑期夏令营；**2027-03 初**复查春招补录并尝试致信 `zhaopin@hengan.com` 确认晋江安海基地车间跟岗政策。 |\n| **金龙客车**（厦门集美 · B） | `long-or-senior` | `open-campus` | 实测官网「加入金龙」（`col15/index`）、`kinglong.hotjob.cn`（`getSLD` 解析至大易校招官网 `SU6aba2c13b6fae46f676c5cca`）及厦大嘉庚学院 `2026-10-27` 2027 校招简章（`career.xujc.com`）均 **HTTP 200**；校招技术研发、工艺/质量、国内/海外售后均覆盖电气工程与自动化本科。 | 未见面向外校自由投递的独立 8 周暑期网申；**2027-03 上旬**通过厦门理工院系实践基地通道与官方门户复查春招及实习安排。 |\n\n---\n\n## 二、自主拓展新企档案（#35）：许继（厦门）智能电力设备股份有限公司\n\n| 维度 | 核心画像与核验结论 |\n| :--- | :--- |\n| **企业定位与坐标** | **#35 `xuji-xiamen`**｜优先级 **A**｜厦门市翔安区火炬高新区（翔安）产业区 **翔海路 6 号许继工业园**｜国务院国资委监管央企 **中国电气装备集团 / 许继集团**旗下合资控股高新技术企业（2009 年成立） |\n| **核心产品与赛道** | 10kV–220kV（覆盖 550kV 以下）智能化中高压气体绝缘金属封闭开关设备（**GIS / HGIS**）、35kV 及以下智能开关柜与变配电系统集成解决方案 |\n| **8 周适配与窗口** | `summerFit: negotiable` ｜ `windowGroup: spring-main` ｜ `evidenceStatus: campus-inferred` ｜ `recruitStatus2027: open-campus`（全库 `matchedRoles` 严格标注 `campus-ref`） |\n| **匹配岗位（3 类）** | ① **电气设计 / 工程设计助理**（参照中南大学双选会厦门许继工程设计岗 `5–7.5K/月`、产品设计 `7.5–10K/月` 折算）；② **产品调试测试 / 出厂试验（FAT）助理**（参照集团 2027 校招工程制造类调试测试岗折算）；③ **工程技术支持 / 投标资料助理**（结合社招投标及集团前端技术支持职责） |\n| **核验通道与福利** | 实测 `cee-group.cn`、`gywm/jtjj.htm`、`xxgk/jrwm.htm` 均 **HTTP 200**；集团 2027 校招 `campus.51job.com/xjzp2027` 与 `ideal.51job.com/CEE2027` 重定向至 `http://`（依契约记入 `unverified-lead`），工作地单列 **厦门**；校招邮箱 `xjzp@xj.cee-group.cn`、厦门历史联络 `yangli_xmxj@163.com` / `0592-3671666`。央企标准高比例五险一金 + **企业年金** + 补充医疗 + 食堂与上下班班车。 |\n| **战略价值与避坑** | 与 **ABB、施耐德、华电开关、明翰电气** 共同完成厦门中高压配电「外企 × 民企小巨人 × 央企」三足鼎立布局；研发正编向硕博及双一流有所倾斜，双非应用型本科宜聚焦 **工程设计 / 产品调试测试 / 技术支持** 并留意工程售后出差属性。 |\n\n---\n\n## 三、候选池 `phase2Candidates` 优质增补（3 家实测可直达标的）\n\n除保留的 2 家泉州有条件观察标的（`torch-electron-qz` 火炬电子、`gold-stone-qz` 金石能源）外，今日从厦门专精特新与重点制造业发掘并实测补入 3 家高匹配候选：\n\n1. **厦门华联电子股份有限公司（`hualian-xm` · 厦门同翔高新城）**：国家企业技术中心及国家技术创新示范企业；实测校招页 `https://www.xmhl.com/job/4317.html`（HTTP 200）在招 **「硬件工程师（电源方向）」**，明文写明电力电子/电气自动化本科可接受优秀应届生，覆盖 DC-DC/正激反激拓扑、磁性器件、Altium Designer 与电源测试报告。\n2. **中创新航新能源（厦门）有限公司（`calb-xiamen` · 厦门翔安）**：实测 `https://www.calb-tech.com/Recruitment.html` 与 `https://calbjs.zhiye.com/campus/jobs`（HTTP 200），2027 届公开「设备工程师（厦门 2027 届）J14780」「工艺/质量工程师」含 OEE 提升与电气改造，可与海辰储能、厦门新能安构成厦门锂电/储能三强样本。\n3. **厦门赛尔特电子股份有限公司（`setfuse-xm` · 厦门翔安）**：实测 `https://www.setsafe.cn/Career-Opportunities/Job-and-Requirements.html`（HTTP 200），专注光伏/储能/EV 充电与数据中心电路安全保护元器件与模组，自建 CNAS/WTDP/CTF 实验中心并配班车宿舍，适合补强安规测试与 FAE 赛道。\n\n---\n\n## 四、明日自主安排建议\n\n1. **模式选择建议（`new-research` 或 `mixed`）**：由于全库 **35 / 35 家企业均已完成首轮巡检（最近一次巡检均在 12-21 至 12-25 之间）**，明日可切换为 `new-research`（转正今日新入库的 **厦门华联电子 `hualian-xm`** 与 **中创新航厦门 `calb-xiamen`**，同时顺手从泉州晋江/南安/洛江补充 1–2 家工控配电新候选），或继续 `mixed` 深挖华联电子并复核 12-21 首批巡检企业的节前补录动态。\n2. **大三寒假前学习重点**：围绕配电“五强”（ABB / 施耐德 / 华电 / 明翰 / 许继）共性刚需，优先巩固《电力系统基础》一次/二次回路识图与防跳闭锁逻辑，并结合 `skills_catalog.json` 完成 1 份标准控制柜二次回路识读与测试报告微任务。"
    },
    {
      "batchId": "day-18-muse-complement",
      "day": 18,
      "date": "2026-12-25",
      "taskType": "mixed",
      "file": "daily-2026-12-25-day-18.md",
      "title": "Day 18 互补巡检与候选深挖落地战报：巡检 6 企 × 转正 4 企 × 观察池 2 企（2026-12-25）",
      "headline": "互补巡检与候选深挖集中落地：转正 4 企（鼎熔岩/四信/唯恩/群峰）× 巡检 6 企（建霖/冠捷/中化/厦钨/汉印/德基申）",
      "addedCompanies": [
        "eastasia-mach-xm",
        "fourfaith-xm",
        "wain-xm",
        "qunfeng-qz"
      ],
      "updatedCompanies": [
        "runner-xiamen",
        "tpv-xiamen",
        "sinochem-quanzhou",
        "xiamen-tungsten",
        "hprt-xm",
        "dejishen-xm"
      ],
      "content": "# Day 18 互补巡检与候选深挖落地战报：巡检 6 企 × 转正 4 企 × 观察池 2 企（2026-12-25）\n\n> **今日执行模式**：`mixed`（互补巡检 + 候选深挖集中落地）｜ 本次将 `docs/muse-inbox-2026-12-25/` 批次报告（`batch1`、`batch2`、`batch3`、`batch4` 东亚机械、`batch4b` 群峰/金石）经过 **41 条 URL 逐条实测核验** 后正式落地：更新 **6 家存量企业** `2026-12-25` 动态巡检记录，按转正建议新建 **4 家企业档案（#31–#34）**，全库推进至 **34 家企业**（已动态巡检 **31 / 34 家**），其余 **2 家有条件观察池标的**保留在候选池并更新实测备注。  \n> **避让与数据诚实声明**：已严格避开原排独立巡检的 3 家存量企业（`hengan-qz` 恒安集团、`huadian-xm` 厦门华电开关、`kinglong` 金龙客车），未覆盖其档案；报告内所有 URL 均于 `2026-12-25` 实测连通性——不可达、证书异常或仅 HTTP 站点均按契约保留为 `unverified-lead`（`url: null`），4 家新入库企业岗位均严格标注 `campus-ref`，不冒充 2027 暑期独立 JD。\n\n---\n\n## 一、存量 6 家企业 2027 招聘动态巡检（2026-12-25）\n\n| 企业 | 8 周适配 | 当前巡检状态 | 本轮核查结论与避坑要点 | URL 实测核验结果（2026-12-25） | 建议下次复查 |\n| :--- | :---: | :---: | :--- | :--- | :--- |\n| **建霖家居（智能制造）**（集美 · B） | `long-or-senior` | `open-campus` | 未见 2028 届暑期专项与厦门电气日常实习；2027 届「未来引擎」存在**地域错位**（自动化 PLC 电控设计在漳州、厦门偏机器人储干/QA），当期截止态未核验。 | `runner-corp.com`、`runner.zhiye.com`（含 `/Campus`）**HTTP 200**；`jinlin.zhiye.com` 跳 `/404`（无效已排除） | 2027-02-20 |\n| **冠捷显示科技（厦门）**（翔安 · B） | `long-or-senior` | `watch` | 未见 2028 届暑期专项、2027 届补录及本科工程类日常直招（仅见外校高职 SMT/产线储干线索）；严防将两班倒产线技术员混淆为常白班工程师岗。 | `hr.tpv-tech.com`、`tpv-tech.com`、`tpv-tech.com/join.html` 均 **HTTP 200** | 2027-02-25 |\n| **中化泉州石化**（惠安 · B） | `long-or-senior` | `open-campus` | 2027 届秋招已于 2026-11 启动（本科生产运行岗含电气/自动化/测控、新苗计划限硕士，须 CET-4≥425 且长期倒班）；未见 2028 届暑期与公开日常实习，严防混淆直签、外包检维修与高校实践基地。 | `sinochem.hotjob.cn` **HTTP 200**；`job.sinochem.com`（自签证书失败/HTTP 403）与 `qpcc.com.cn`（缺证书链）保留 `unverified-lead` | 2027-03-01（秋招 2027-09-15） |\n| **厦门钨业 / 厦钨新能**（海沧/集美 · B） | `long-or-senior` | `open-campus` | 2027 届全球校招已启动（厦钨新能海沧基地本科电气/自动化与设备工程师最对口，母公司装备研发多限硕士）；2028 届暑期与日常实习未见，注意区分宁德/三明异地与未核实翔安布局。 | 新增实测 `campus.51job.com/cxtc2027/` **HTTP 200**；`cxtc.com`、`xtc-xny.zhiye.com`、`gesac.zhiye.com` 均 **HTTP 200**；`www.xtc-xny.com` 证书过期（`CERT_HAS_EXPIRED`）保留 `unverified-lead` | 2027-03 初 / 2027-04 中旬 |\n| **厦门汉印实业**（湖里/同安 · B） | `negotiable` | `watch` | 未见 2028 届暑期专项与官方日常测试/技术支持实习；北森校招岗届别及补录态未核验。核实确与厦理有产学研/运动会互动，但网传**「汉航班」无官方证据（存疑/未核实）**。 | `haningroup.com`、`hprt.com.cn/QiYeJieShao.html`、`hprt1.zhiye.com/Campus`、`/Social`、`job.xmut.edu.cn` 均 **HTTP 200** | 2027-03 上旬 |\n| **德基申（厦门）电气**（海沧东孚 · B） | `negotiable` | `watch` | 未见 2028 届暑期/日常实习、2027 届校招及 `xmut.edu.cn` 公开专场记录（「厦理专场配网技术储干」维持未核实）；官网仍仅挂牌社招全职岗，需春末致电 `0592-8053666` / `ca03@dgsl-e.com` 主动探测。 | `https://www.dgsl-e.com/` 仍报 TLS 错误；`http://www.dgsl-e.com/cn/category/207` **HTTP 200**（按规范保留 `unverified-lead`） | 2027-03 中旬 / 2027-05 初 |\n\n---\n\n## 二、候选深挖转正新企档案（`#31`–`#34`）\n\n按 `batch3`、`batch4`（东亚机械）与 `batch4b`（群峰/金石）转正建议，将 4 家明确建议转正入库的企业正式建档：\n\n| 序号 | 企业（城市 · 优先级） | 8 周适配 / 窗口 | 实测官网与一手联系入口 | 核心业务与电气匹配要点 / 避坑提醒 |\n| :---: | :--- | :---: | :--- | :--- |\n| **#31** | **鼎熔岩科技（原东亚机械 / 捷豹空压机）**（厦门同安 · A / P1） | `negotiable` / `spring-main` | `jaguar-compressor.com/recruit`（HTTP 200，社招挂牌设备主管 9–15K、IE 7–12K、研发/售前应用 8–15K，多岗欢迎优秀应届生）；`/recruit/41` 校招页暂空 | 2026-01-26 由“东亚机械”更名，检索须同时搜三词；同翔高新城 31.98 万㎡新基地 2026 年中竣工验收，同安西柯距厦理 15–18 km，永磁变频/电机/控制柜高度咬合。 |\n| **#32** | **厦门四信（四信数字科技）**（厦门集美 · A / P1） | `negotiable` / `spring-main` | `fourfaith.cn/about.html`、`/joinus.html`（均 HTTP 200，挂牌社招，实测邮箱 `sxsz@four-faith.com`；历史校招 `sxxz@four-faith.com` 待复核） | 集美软三诚毅大街 370 号紧邻厦理（零搬迁通勤）；厘清集团、四信通信与四信智慧电力三主体，主攻 DTU/FTU 配电物联网终端与网关；须避开纯高出差外派及确认工作制。 |\n| **#33** | **厦门唯恩电气（WAIN）**（厦门翔安 · B / P2） | `negotiable` / `spring-main` | `wainconnector.com/job`（HTTP 200，2026-09 批次 12 岗含 6 校招全职）及 `/job/show?id=81/82`（QE/新能源研发校招，明文周末双休、`hr@wainconnector.com`、`0592-7196106`） | 千人级国家级小巨人+绿色工厂；核心为重载连接器与高压线束而非成套配电柜/PLC 集成商，适合走 QE 可靠性测试/新能源连接分支；须核实短期实习生是否享公寓与班车。 |\n| **#34** | **福建群峰机械**（泉州南安 · B / P2） | `negotiable` / `spring-main` | `qunfeng.com/xiaoyuanzhaopin.html`、`/yingpinxuzhi.html`（均 HTTP 200，实测 HR 邮箱 `hr@qunfeng.com`/`qfjob@163.com`、电话 `0595-22356798`、微信同号 `18859790111`） | 泉州南安国家级机电液成套装备小巨人（补强泉州装备 PLC 四强样本）；校社招页无实时岗单，勿误投销售邮箱 `salecn@`；跨市须住宿且售后岗强出差，优先争厂内电气联调/测试助理。 |\n\n---\n\n## 三、暂留观察池标的深挖与实测结论（2 家）\n\n两家深挖评为“有条件转正入库（观察池）”的泉州企业继续保留在 `queue.json` 的 `phase2Candidates`，并同步写入实测结论：\n\n1. **福建火炬电子科技股份有限公司（`torch-electron-qz` · 暂列 P3 有条件观察池）**  \n   - **实测结果**：`https://www.torch.cn/` 与 `/join.php?nav=29`、`/join.php?nav=32&job_type=12/13` 均 HTTP 200（301 跳转 http），实测确认五天八小时工作制、免费午餐、酒店式双人公寓、校招邮箱 `xyzp@torch.cn` 及招聘电话 `0595-22353525`（杨女士）。  \n   - **暂不转正原因**：平台实力最强（603678，2025 年报营收 41.21 亿/员工 3,083 人，CNAS 实验室），但未见 2028 届暑期专批及已核验 2027 届高校简章，且 8 周暑期面临**泉州跨城住宿待定 + MLCC 无尘服/两班倒 + 涉密权限受限**四重阻力；待 2027 春季确认白班/宿舍或 2028 届秋招再转正。\n2. **福建省金石能源股份有限公司（`gold-stone-qz` · 暂列 P2-/P3 有条件观察池）**  \n   - **实测结果**：`https://www.g-solar.com/`、`/join-us.html`、`/join-us`、`/contact-us.html` 均 HTTP 200，但加入我们页仅静态宣传无实时岗单，联系页仅业务邮箱 `sales@goldstonesolar.com` / `services@goldstonesolar.com` 与 `400 6060 635`。  \n   - **暂不转正原因**：HJT/HBC 光伏整线小巨人，技术栈密度高（EPLAN + 西门子/倍福 + Profinet/EtherCAT），但未见 2028 届暑期与 2027 届校招岗单、社招多限 3–10 年且光伏现场交付出差强度极高；待 2027 年 3–5 月晋江引才/直联确认厂内不外派再转正。\n\n---\n\n## 四、后续接续计划\n\n- **待首轮巡检存量仅余 3 家**：`hengan-qz`（恒安集团）、`huadian-xm`（厦门华电开关）、`kinglong`（金龙客车），留给独立巡检任务完成，避免覆盖或重复。\n- **关键时间窗**：2027 年 2 月下旬起按各企业 `trackingNote` 中的复查日期（建霖 02-20、冠捷 02-25、中化 03-01、厦钨 03 初、汉印 03 上旬、德基申 03 中旬/05 初）复查春招双选会与暑期预热，并重点针对 **鼎熔岩、厦门四信、唯恩、群峰** 发起春季直联/邮箱摸底。"
    },
    {
      "batchId": "day-17",
      "day": 17,
      "date": "2026-12-24",
      "taskType": "mixed",
      "file": "daily-2026-12-24-day-17.md",
      "title": "Day 17 自主拓展与巡检战报：突破 30 企！转正「麦克奥迪电气」× 首轮巡检新能安 / 泉工 / 海为（2026-12-24）",
      "headline": "破 30 企里程碑：转正「麦克奥迪（厦门）电气（#30）」× 清巡未核查 A 级重点三企（新能安 / 泉工股份 / 海为科技）",
      "addedCompanies": [
        "motic-electric-xm"
      ],
      "updatedCompanies": [
        "xiamen-ampace",
        "quangong-qz",
        "haiwell-xm"
      ],
      "content": "# Day 17 自主拓展与巡检战报：突破 30 企！转正「麦克奥迪电气」× 首轮巡检新能安 / 泉工 / 海为（2026-12-24）\n\n> **今日自选模式**：`mixed`（拓展 + 巡检）｜ 12 月冬季保持以 `mixed` 为主力：将候选池电力装备上市龙头 **#30 麦克奥迪（厦门）电气**正式转正建档（全库达成 **30 企**里程碑），同时对此前尚未做过首轮动态巡检的 3 家 A 级重点企业——**厦门新能安（`need-3m`）**、**福建泉工股份（`negotiable`）**、**厦门海为科技（`negotiable`）**——完成官网实时核验，并顺手补充 **2 家**翔安/集美国家级专精特新“小巨人”入候选池，储备增至 **6 家**。  \n> **数据诚实声明**：所有官网与接口状态均于 `2026-12-24` 实测确认；麦克奥迪电气 3 条岗位均严格标注为 `campus-ref`（官网 `JobsInfo/` 当前无在招职位，不编造独立 2027 暑期 JD 或日薪）；泉工、海为第三方人才网检索线索因无直达有效职位页保持 `unverified-lead`。\n\n---\n\n## 一、存量 3 家 A 级未巡检企业 2027 招聘动态核查（2026-12-24）\n\n| 企业 | 8 周适配 | 当前巡检状态 | 今日实测核查结论与接口/官网细节 | 官方直达 / 线索核验 | 下次重点复查窗口 |\n| :--- | :---: | :---: | :--- | :--- | :--- |\n| **厦门新能安（Ampace）**（同安 · A） | `need-3m`（`rolling`） | `open-campus`（仅校招/补录在招） | **直查 Dayee 招聘接口实测**：`27 届校招`（`school.html`，`recruitType=1`）当前有 **41 岗**在线，本科可投含**厂房电气工程师**、**厂房运维工程师**、**制程质量工程师**、**储能交付工程师**及 **AIDC 解决方案售前技术工程师**（电源/硬件/系统测试等研发岗多标硕士及以上）；**`interns.html` 实习专区（`recruitType=12`）当前返回 0 岗**，日常招聘 `404` 岗仅 1 条非工科传播实习生，2028 届 2027 暑期尚未启动。 | **新增官方子入口直链**：`ampace.hotjob.cn/.../school.html` 与 `interns.html`（HTTP 200）；Boss/猎聘 3 月+线索维持 `unverified-lead` | 2027 年 3–5 月盯紧 `interns.html` 实习招募令与同安测试/设备岗 |\n| **福建泉工股份**（泉州台商区 · A） | `negotiable`（`rolling`） | `watch`（持续观察中） | **官网人才中心逐条核查**：`talent.html` 全页 **15** 个职位发布日期仍停留在 `2023-03-17/20`（标注“有效日期：不限”），属常年静态在招展位，含**经验不限「售后管培生」**（6–8K/月，机械/电气/自动化，厂内 3 个月安装调试培训）及 3 年以上「电气工程师」（10–15K/月）；未见面向 2028 届的 2027 暑期独立简章。 | `qzmachine.com/about/talent.html`、`about.html`、`contact.html`（均 HTTP 200）；`qzrc.com`/高校线索保留 `unverified-lead` | 2027 年 3–4 月携 EPLAN/博途课设直联 HR 电话 `19959869512` |\n| **厦门海为科技（Haiwell）**（集美/翔安 · A） | `negotiable`（`rolling`） | `watch`（持续观察中） | **官网招贤纳士第 1–2 页逐条核查**：页内共 **19** 个岗位（含测试工程师、硬件开发工程师、区域技术工程师、STM32 单片机、生产储备干部），发布日期均为 `2020-10` 至 `2022-03`，确认官网属于常年静态展示窗口，未见 2027 暑期独立网申公告；`xianganrc.com` / `haicangrc.com` 根站可达而原检索路径 404，保留 `unverified-lead`。 | `haiwell.com/job/` 第 1–2 页与简介页（均 HTTP 200）；第三方人才网维持 `unverified-lead` | 2027 年 3–5 月带海为免费 PLC/SCADA 仿真 Demo 致电 `0592-2230312` 转 `830` |\n\n---\n\n## 二、候选转正新企深挖：`#30` 麦克奥迪（厦门）电气（翔安火炬园）\n\n| 维度 | 核查详情 |\n| :--- | :--- |\n| **企业属性与地址** | **麦克奥迪（厦门）电气股份有限公司 / 电气科技有限公司 / 智能电气有限公司**（A 股创业板上市 `300341` · 北京亦庄投资控股实控 · 亚太地区规模最大的环氧绝缘件专业制造商，年产 130 万件，覆盖 `10kV–1,100kV` 全电压等级）｜ **厦门火炬高新区（翔安）产业区舫山南路 808 号** |\n| **厦理独家契合点** | 不仅与**厦门理工学院**建有校企联合培养/实践教学基地，更于 `2026-06-10` 牵头成立**厦门市固态变压器（SST）创新联合体**（厦门理工学院与厦大、科华、宏发等共同参与），主攻新型电力系统高频高压绝缘瓶颈；官网明文保障**免费工作餐、三路免费上下班通勤班车（含 19:00/20:30 加班车）、五险一金与年底双薪**。 |\n| **大三暑期 8 周可行性** | **须春季协商（`negotiable` / `spring-main` / `campus-inferred`）**：官网 `JobsInfo/` 当前（`2026-12-24`）显示“暂无招聘”，暂未见面向 2028 届的 2027 暑期统一网申；建议 `2027 年 3–4 月`依托厦理校企联合培养/SST 创新联合体渠道，或携带高压开关柜绝缘/仿真作业直投 `recruit@motic-electric.com` 争取 8 周试验/助理实习。 |\n| **对口岗位（3 条 `campus-ref`）** | ① **电气设计 / 仿真助理实习**（参照研发/仿真设计工程师：10kV–40.5kV 固封极柱/套管图纸、BOM、CAD 与电场有限元辅助建模）；② **产品测试 / DQE 质量助理实习**（参照 DQE 与电气性能测试：耐压、局放、机械强度试验数据与 8D 改善闭环）；③ **技术支持实习**（参照青蓝计划技术管培/客户技术对接：技术协议参数核对、认证资料整理与客户对接）。 |\n| **技能与课程契合** | 重点绑定强电与高压绝缘特色技能：`中低压开关柜一次/二次回路与继保`、`安规与 EMC 测试基础`、`质量工具与 8D/RCA 分析`、`AutoCAD / EPLAN 电气制图`、`SolidWorks 机械识图基础`、`英语读写与技术交流`。 |\n\n---\n\n## 三、候选池动态更新（补充 2 家至 6 家储备）\n\n转正 `麦克奥迪（厦门）电气（#30）` 后，围绕厦门翔安/集美新增发掘并实测 HTTP 200 补入 **2 家**国家级专精特新“小巨人”：\n- **厦门唯恩电气有限公司**（厦门翔安火炬园 · `wain-xm`）：国家级专精特新“小巨人”，工业重载连接器与新能源高压线束/连接系统龙头，官网 `https://www.wainconnector.com/job`（HTTP 200）实测在招 `2026-09` 批次 12 岗（含研发工程师(新能源)校招、QE 工程师校招、线束工艺/研发校招），且常赴厦门理工专场招聘。\n- **福建省四信数字科技集团有限公司（厦门四信）**（厦门集美软件园三期 · `fourfaith-xm`）：国家级专精特新“小巨人”暨福建省制造业单项冠军，紧邻厦门理工，旗下含**四信电力**与**四信工业**，主攻配网自动化通信终端（DTU/FTU/RTU）与工业控制网关，官网 `https://www.fourfaith.cn/joinus.html`（HTTP 200）。\n- 当前 6 家待研储备池：`torch-electron-qz`（火炬电子）、`eastasia-mach-xm`（东亚机械）、`qunfeng-qz`（群峰机械）、`gold-stone-qz`（金石能源）、`wain-xm`（唯恩电气）、`fourfaith-xm`（厦门四信）。\n\n---\n\n## 四、明日自主安排计划（Day 18）\n\n- 按 `mixed` 模式推进：**优先从候选池转正泉州代表「福建火炬电子（`torch-electron-qz`）」或「福建群峰机械（`qunfeng-qz`）」入库 `#31`**（提升泉州电气/精密制造样本占比），并**清空最后 2 家尚未首轮巡检的 A 级企业**（`huadian-xm` 厦门华电开关、`hengan-qz` 恒安集团），再搭 1 家最早入库 B 级企业（`kinglong` 金龙客车）完成动态核查。"
    },
    {
      "batchId": "day-16",
      "day": 16,
      "date": "2026-12-23",
      "taskType": "mixed",
      "file": "daily-2026-12-23-day-16.md",
      "title": "Day 16 自主拓展与巡检战报：转正「厦门爱维达电子」× 巡检天马 / 联芯 / 法拉（2026-12-23）",
      "headline": "候选转正「厦门爱维达电子（#29）」× A 级首轮巡检启动（天马微电子 / 联芯 / 法拉电子）",
      "addedCompanies": [
        "evada-xm"
      ],
      "updatedCompanies": [
        "tianma-xiamen",
        "uscxm",
        "fara-electronics"
      ],
      "content": "# Day 16 自主拓展与巡检战报：转正「厦门爱维达电子」× 巡检天马 / 联芯 / 法拉（2026-12-23）\n\n> **今日自选模式**：`mixed`（拓展 + 巡检）｜ 12 月冬季继续以 `mixed` 为主力：将候选池高价值电源/储能目标 **#29 厦门爱维达电子**转正落盘，并同步启动 A 级优先窗口企业首轮动态巡检：**天马微电子（厦门，`fit-8w`）**、**联芯集成电路（`short-4w`）**、**法拉电子（升级官网直链）**，同时补入泉州新能源装备小巨人 **福建省金石能源股份有限公司**，使候选池维持在 **5 家**储备。  \n> **数据诚实声明**：所有新增/升级链接均于 `2026-12-23` 实测 HTTP 200；爱维达电子 3 条岗位均标为 `campus-ref`（官网未单设 2028 届独立暑期实习 JD），不虚构暑期日薪或独立网申公告。\n\n---\n\n## 一、存量 3 家 A 级重点企业 2027 招聘动态巡检（2026-12-23）\n\n| 企业 | 8 周适配 | 当前巡检状态 | 今日核查结论与线索升级 | 官方直达 / 核验状态 | 下次重点复查窗口 |\n| :--- | :---: | :---: | :--- | :--- | :--- |\n| **天马微电子（厦门）**（翔安 · A） | `fit-8w`（`may-early`） | `open-campus`（仅校招/补录在招） | 官网首页 `tianma.cn` 已切换至新版 Moka 2027 届校招门户（共 **134** 岗在招，含厦门 `自动化岗`、`电路设计岗`、`MES 运营岗`、`产品管理岗`），社招门户 `99441` 590 岗持续更新至 `2026-12-22`；**校招站点未开启实习筛选与 2028 届 T-MAN 暑期专项**。 | **新增官方直达**：`tianma.cn` 与 `app.mokahr.com/campus-recruitment/tianma/170490`（HTTP 200） | 2027 年 3 月起关注 `170490` 暑期专项与厂务电气放岗 |\n| **联芯集成电路**（翔安 · A） | `short-4w`（`may-early`） | `open-campus`（仅校招/补录在招） | 实测官网「简历投递」与「薪酬福利」子页正常，当前维持 2027 届校招直投 `Jobs@uscxm.com`（本科可投设备工程师、制造课长，配六险一金、空调独卫公寓与免费班车）；**面向 2028 届的 4 周暑期项目暨提前批暂未启动**。 | **新增官方直达**：`uscxm.com/Chinese/Careers/dlyResume.asp` 与 `compensations.asp`（HTTP 200；挂接 `xmrc.com.cn` 外链本次 SSL 超时） | 2027 年 4 月底–5 月盯紧「联芯英才」公众号与 `Jobs@uscxm.com` |\n| **法拉电子**（海沧 · A） | `long-or-senior`（`autumn-watch`） | `open-campus`（仅校招/补录在招） | **已消除官网未核验线索**：实测海沧目前在招本科 `设备工程师`（20 人，明确要求掌握 **PLC 梯形图/ST** 与 **C#/LabVIEW 上位机**者优先）、本科 `工艺工程师`（20 人）及大专维护技工（60 人，夜班），投递邮箱 `farahr@faratronic.com.cn`；**暂未设大三 8 周独立暑期网申**。 | **已消除 1 条未核验线索**：升级为 `https://www.faratronic.com/jobs.html` 与 `contact.html`（HTTP 200） | 2027 年 3–4 月邮件直联 `farahr@faratronic.com.cn` 或厦理双选会 |\n\n---\n\n## 二、候选转正新企深挖：`#29` 厦门爱维达电子（海沧区）\n\n| 维度 | 核查详情 |\n| :--- | :--- |\n| **企业属性与地址** | **厦门市爱维达电子有限公司 / 爱维达（厦门）技术有限公司**（国家级高新技术企业 / 国家级专精特新重点“小巨人” / 中国 UPS 市场国内品牌前五）｜ **厦门市海沧区新阳路 10 号爱维达科技园** |\n| **核心产品与技术栈** | 模块化/高频/工频在线式 UPS 电源、5G 基站/通信电源、微模块数据中心（MDC）、光伏逆变器、并离网光储一体机及 IP66 储能变流器（PCS）。 |\n| **大三暑期 8 周可行性** | **须春季协商（`negotiable` / `spring-main` / `campus-inferred`）**：官网未单设大三 8 周暑期夏令营批，但公司与**厦门理工学院电气工程与自动化学院**签有“高效智能储能变流系统关键技术研发”等重大横向合作，且官网明文实行**五天八小时工作制**，适合 2027 春季依托横向通道或直投 `hr@evadaups.com` / `18060902417` 协商 8 周测试/硬件助理跟岗。 |\n| **对口岗位（3 条 `campus-ref`）** | ① **产品测试实习**（参照硬件工程师校招：UPS/储能 PCS 单板及功率器件应力测试与设计优化）；② **电气设计 / 硬件助理实习**（功率硬件开发、电感/变压器参数核算与原理图核对）；③ **技术支持实习**（售前微模块/UPS 方案与 PPT 编制 / 售后现场调试，注意售后校招岗需接受外派长期出差）。 |\n| **技能与课程契合** | 高频锁定电力电子主线技能：`电力电子拓扑（整流/斩波/逆变）`、`电路与模数电基础`、`示波器与万用表实操`、`功率分析仪与电子负载`、`Altium Designer 硬件/PCB 基础`、`储能系统架构（BMS / PCS / EMS）`。官网明确写有“具有逆变器、UPS 经验优先考虑”。 |\n\n---\n\n## 三、候选池动态更新（补充至 5 家）\n\n转正 `爱维达电子（#29）` 后，新发掘并实测 HTTP 200 补入 **1 家**泉州新能源专精特新龙头：\n- **福建省金石能源股份有限公司**（泉州晋江/鲤城/台商区 · 高端装备与智能制造）：国家级专精特新“小巨人”暨**高效太阳电池装备与技术国家工程研究中心**，主攻 GW 级 HBC 光伏电池整线智能装备，常态招募电气设计与非标自动化设备工程师，`https://www.g-solar.com/join-us.html`（HTTP 200）。\n- 当前 5 家待研储备池：`麦克奥迪（厦门）电气`、`福建火炬电子`、`厦门东亚机械`、`福建群峰机械`、`福建金石能源`。\n\n---\n\n## 四、明日自主安排计划（Day 17）\n\n- 按 `mixed` 模式推进：**从候选池转正「麦克奥迪（厦门）电气（`motic-electric-xm`）」或「福建火炬电子（`torch-electron-qz`）」入库 `#30`**（优先平衡厦泉配电与精密制造覆盖，达成 30 企里程碑），并**巡检下一批 3 家 A 级存量重点企业**：`xiamen-ampace`（厦门新能安，`need-3m`）、`intretech`（盈趣科技，`need-3m`，重点复核 `talent.intretech.com`）、`sanan-opto`（三安光电，厦泉双基地 `campus-ref`）。"
    },
    {
      "batchId": "day-15",
      "day": 15,
      "date": "2026-12-22",
      "taskType": "mixed",
      "file": "daily-2026-12-22-day-15.md",
      "title": "Day 15 自主拓展与巡检战报：转正「厦门明翰电气」× 巡检南方路机 / 宏发 / 施耐德（2026-12-22）",
      "headline": "候选转正「厦门明翰电气（#28）」× 清空 S 级巡检（南方路机 / 宏发股份 / 施耐德厦门）",
      "addedCompanies": [
        "minghan-xm"
      ],
      "updatedCompanies": [
        "nflg",
        "hongfa",
        "schneider-xiamen"
      ],
      "content": "# Day 15 自主拓展与巡检战报：转正「厦门明翰电气」× 巡检南方路机 / 宏发 / 施耐德（2026-12-22）\n\n> **今日自选模式**：`mixed`（拓展 + 巡检）｜ 12 月冬季继续以 `mixed` 为主力：将候选池头号目标 **#28 厦门明翰电气**转正落盘，并同步巡检 **南方路机（S）、宏发股份（S）、施耐德电气厦门（A）**——至此全库 **5 家 S 级重点企业已全部完成首轮实测巡检**，候选池也同步增补至 **5 家**（新入爱维达电子、东亚机械、群峰机械）。  \n> **数据诚实声明**：所有新增/升级链接均于 `2026-12-22` 实测 HTTP 200；明翰电气 3 条岗位均标为 `campus-ref`（官网未单设 2028 届独立暑期实习 JD），不冒充真实暑期日薪或独立网申公告。\n\n---\n\n## 一、存量 3 家 S/A 重点企业 2027 招聘动态巡检（2026-12-22）\n\n| 企业 | 8 周适配 | 当前巡检状态 | 今日核查结论与线索升级 | 官方直达 / 核验状态 | 下次重点复查窗口 |\n| :--- | :---: | :---: | :--- | :--- | :--- |\n| **南方路机**（泉州洛江 · S） | `negotiable` | `open-campus`（仅校招/补录在招） | **升级官网 2027 校招直链**：明确招收 2027 届（研发 40 人 5–15K/月、售后服务 25 人 4–6K/月+出差补贴，明文含电气工程及其自动化与看懂电路图要求），配七险一金、免费宿舍、福利食堂、周末双休与半年轮岗；**未设 2028 届独立暑期批**，仍须春季直联协商。 | **已消除 1 条未核验线索**：升级为 `https://www.nflg.com/hr/xiaoyuanzhaopin2027.htm`（HTTP 200） | 2027 年 3–4 月直联 `hr@nflg.com` 或厦理双选会 |\n| **宏发股份**（厦门集美/海沧 · S） | `fit-8w` | `open-campus`（仅校招/补录在招） | 智业官方校招页挂牌 2027 届产品设计/电气设计/设备技术/检测分析等厦门岗；**官方实习生专区当前明确显示「无任何在招职位」**，说明面向 2028 届的 2027 暑期及日常实习尚未放岗。 | **新增验证**：`https://hongfa.zhiye.com/intern`（HTTP 200，在招=0）与 `Campus`（HTTP 200） | 2027 年 3 月起每周复查 `intern` 专区与厦理专场 |\n| **施耐德电气（厦门）**（翔安 · A） | `need-3m` | `open-campus`（仅校招/补录在招） | 2027 秋招四大新星计划与 AI 星火实习专题页在线；但原暑期实习专页（`shixisheng.html`）仍停留在往期 `2026暑期实习生计划` 且导航条暂未挂出 2027 暑期链接，**2027 暑期尚未启动**。 | **新增验证**：`zhipin.com/zt/schneider/index.html` 与 `xingyipeixunsheng.html`（HTTP 200；`se.com` 探测返回 403/超时） | 2027 年 3 月起关注暑期页刷新与翔安日常 Intern |\n\n> **S 级巡检里程碑**：`科华数据`、`南方路机`、`ABB 厦门`、`海辰储能`、`宏发股份` 5 家 S 级企业均已建立实时 `lastTrackedAt` 与 `trackingLogs` 基线——截至 `2026-12-22`，除 ABB 维持常年滚动日常 Intern 外，其余均处于 2027 届校招通道阶段，**面向 2028 届的 2027 暑期专项均未提前抢跑**。\n\n---\n\n## 二、候选转正新企深挖：`#28` 厦门明翰电气（翔安火炬园）\n\n| 维度 | 核查详情 |\n| :--- | :--- |\n| **企业属性与地址** | **厦门明翰电气股份有限公司**（国家级高新技术企业 / 国家级专精特新“小巨人” / ABB 中低压产品联合制造商，旗下含全资子公司明翰自动化与雄山电力工程）｜ **厦门市翔安区火炬高新区洪溪路 9 号明翰工业园** |\n| **核心产品与技术栈** | 中压智能开关柜/断路器/环网柜/充气柜、低压智能开关柜、DTU/TTU 智能配网终端、微机继电保护装置、低碳综合能源管理系统、储能变流升压一体机/液冷储能舱，以及承装/修/试三级电力工程服务。 |\n| **大三暑期 8 周可行性** | **须春季协商（`negotiable` / `spring-main` / `campus-inferred`）**：官网未单设大三 8 周暑期夏令营批，但明文与**厦门理工学院**开展校企联合培养并高频参加本地双选会；且官网「电气设计」「售前技术支持」明确写有“优秀应届生亦可”，适合 2027 年 3–5 月双选会或直接联系 `15359290692`（微信同号）争取暑期跟岗。 |\n| **对口岗位（3 条 `campus-ref`）** | ① **电气设计实习**（成套开关柜图纸与标准化 · 优秀应届生亦可）；② **PLC / 配网自动化调试实习**（项目工程师 / DTU-TTU 工控与新品测试支持）；③ **技术支持实习**（售前中低压配电方案报价 · 优秀应届生亦可 / 售后 35kV 继保调试）。 |\n| **工况与避坑提醒** | 设计、项目与售前支持均常白班坐班；**售后继保调试工程师明确要求“能适应经常出差”**，投递时需区分坐班型设计与出差型现场继保岗。 |\n| **核心技能要求** | `中低压开关柜一次/二次回路与继保`、`电气原理图识读`、`AutoCAD / EPLAN 电气制图`、`低压配电与元器件选型`、`主流 PLC 编程（西门子/三菱等）`、`电路与模数电基础`、`现场故障诊断与排故思维`、`客户沟通与现场抗压`。 |\n\n---\n\n## 三、候选池扩容（储备至 5 家，均经 HTTP 200 校验）\n\n在将 `明翰电气` 转正为 `#28` 后，本次新发掘并核验 **3 家**未收录的厦泉高价值电气/工控企业入池：\n1. **厦门市爱维达电子有限公司**（厦门海沧 · 电力电子/储能与配电）：国家级专精特新“小巨人”，主攻 UPS/储能 PCS/逆变器，校招覆盖电源硬件与测试，`https://www.evadaups.com/joinus/38.html`\n2. **厦门东亚机械工业股份有限公司（捷豹空压机）**（厦门同安 · 高端装备与智能制造）：A 股上市（301028），永磁变频空压机龙头，招聘机电/电气/PLC/产线自动化研发岗，`https://www.jaguar-compressor.com/recruit`\n3. **福建群峰机械有限公司**（泉州南安 · 高端装备与智能制造）：国家级专精特新“小巨人”，机电液一体化制砖/固废产线 + AI 视觉质检装备，校招含电气与 PLC 控制，`https://www.qunfeng.com/xiaoyuanzhaopin.html`\n\n---\n\n## 四、明日自主安排计划（Day 16）\n\n- 按 `mixed` 模式推进：**将候选池中「麦克奥迪（厦门）电气」或「厦门爱维达电子」转正入库 `#29`**（优先考虑已核验清晰测试/电源校招的 `爱维达电子` 或 `麦克奥迪电气`），并**启动第二批 A 级（8 周/4 周窗口优先）企业动态巡检**：`tianma-xiamen`（天马微电子，`fit-8w` / `may-early`）、`uscxm`（联芯集成电路，`short-4w` / `may-early`）、`fara-electronics`（法拉电子，`A` 级，重点升级 2 条 `unverified-lead`）。"
    },
    {
      "batchId": "day-14",
      "day": 14,
      "date": "2026-12-21",
      "taskType": "mixed",
      "file": "daily-2026-12-21-day-14.md",
      "title": "Day 14 自主排班首战简报：新入库「厦门航天思尔特」× 巡检 3 家 S 级龙头（2026-12-21）",
      "headline": "自主排班首战（拓展+巡检）：新入库「厦门航天思尔特（集美）」× 巡检 3 家 S 级龙头（科华 / ABB / 海辰）",
      "addedCompanies": [
        "siert-xm"
      ],
      "updatedCompanies": [
        "kehua-data",
        "abb-xiamen",
        "hithium"
      ],
      "content": "# Day 14 自主排班首战简报：新入库「厦门航天思尔特」× 巡检 3 家 S 级龙头（2026-12-21）\n\n> **今日自选模式**：`mixed`（拓展 + 巡检）｜ 当前处于 12 月蓄水与早鸟监测期，本次在完成系统“永不空转”升级后，自主执行 **1 家新企深挖（`#27` 厦门航天思尔特）+ 3 家 S 级龙头首次动态巡检（科华数据、ABB 厦门、海辰储能）+ 补充 3 家滚动候选企业**。  \n> **数据诚实声明**：所有 URL 均经 2026-12-21 实时探测校验；因 `siert.net` HTTPS 存在 TLS 证书异常，思尔特来源均如实留存为 `unverified-lead`；思尔特 3 条岗位均标为 `campus-ref`，不冒充 2027 暑期独立网申 JD。\n\n---\n\n## 一、存量 3 家 S 级龙头 2027 招聘动态巡检（2026-12-21）\n\n| 企业 | 8 周适配 | 当前巡检状态 | 今日核查结论与变化 | 官方直达 / 核验情况 | 下次重点复查窗口 |\n| :--- | :---: | :---: | :--- | :--- | :--- |\n| **科华数据**（厦门湖里/翔安） | `fit-8w` | `open-campus`（仅校招/补录在招） | 2027 届秋招已进入尾声/补录期（含研发/测试/技术支持/供应链补录与科班计划）；**面向 2028 届的 2027 暑期实习尚未启动**（预计 2027 年 3–5 月开放）。 | **新增验证**：官方 Moka 校招门户 `https://app.mokahr.com/campus_apply/kehua/92510`（HTTP 200） | 2027 年 3 月起每周复查 |\n| **ABB（厦门工业中心）**（翔安） | `fit-8w` | `open-daily`（日常实习在招） | 2027 届秋招主窗口已收尾，春招通常 2–4 月补录；**厦门基地维持全年滚动日常 Intern**（多偏好 3 月+、每周 3–4 天），**2027 暑期专项尚未启动**（往年 4–6 月集中开放）。 | 官方申请指南 `https://careers.abb/china/zh/how-to-apply`（HTTP 200 正常） | 2027 年 2 月起关注日常 Intern 与 4 月暑期营 |\n| **海辰储能**（厦门同安） | `fit-8w` | `open-campus`（仅校招/补录在招） | 2027 届“未来星”校招自 2026 年 10 月启动后推进收尾/补录（主招同安总部研发/工艺/设备/质量，含半年首次晋升通道）；**面向 2028 届的 2027 暑期实习尚未启动**（预计 2027 年 3–5 月开放）。 | **新增验证**：官方 Moka 校招门户 `https://app.mokahr.com/campus-recruitment/hithium/70080`（HTTP 200） | 2027 年 3 月起每周复查 |\n\n> **关键行动提示**：截至 `2026-12-21`，三家 S 级龙头均**未提前抢跑开启面向 2028 届的 2027 暑期专项**，当前 2026 寒假至明年 2 月仍是打磨底线技能（电路/电力电子、示波器实操、原理图识读、AutoCAD/PLC 入门）与简历项目的黄金准备期。\n\n---\n\n## 二、自主拓展新企深挖：`#27` 厦门航天思尔特（集美灌口）\n\n| 维度 | 核查详情 |\n| :--- | :--- |\n| **企业属性与地址** | **厦门航天思尔特机器人系统股份公司**（中国航天科工集团旗下新三板挂牌 `835532` · 国家级专精特新“小巨人”）｜ **厦门市集美区灌口镇南塘路 7 号**（紧邻厦门理工学院） |\n| **核心业务与客户** | 焊接/喷漆/打磨/装配工业机器人系统集成、AGV/AMR 智能仓储物流、汽车焊装与机床上下料专机；客户覆盖 **ABB、中国中车、徐工、三一重工、江铃汽车、九牧、路达**。 |\n| **大三暑期 8 周可行性** | **无统招 · 可直联协商（`negotiable` / `rolling` / `campus-inferred`）**：暂未见统一 2027 暑期夏令营网申批，但地处集美且有高校实习补贴标准，适合 2027 年 3–5 月通过厦理/集大双选会或招聘平台直接对接协商。 |\n| **对口岗位（3 条 `campus-ref`）** | ① **PLC 调试实习**（电气调试/AGV 立库电气）；② **电气设计实习**（非标自动化制图/电控柜装配助理）；③ **技术支持实习**（售后调试与报警排查助理）。 |\n| **往年实习补贴与福利参考** | 高校公开简章载明：本科实习补贴约 **3500 元/月**、硕士约 **4000 元/月**，含商业保险与公司食堂包餐；转正享五险一金、加班/交通/高温/满勤补贴、宿舍/落户支持与年终奖。 |\n| **工况与避坑提醒** | 厂内白班为主，非标交付紧期易加班；售后与现场调试正式岗需高频出差；装配电工全职岗要求持电工操作证。 |\n| **核心底线技能** | `电气原理图识读`、`主流 PLC 编程（西门子/三菱等）`、`变频器与电机调试`、`AutoCAD / EPLAN 电气制图`、`低压配电与元器件选型`、`现场故障诊断与排故思维`、`客户沟通与现场抗压`。 |\n\n---\n\n## 三、滚动候选池补充与全库状态\n\n1. **新入库候选企业池（3 家，均经 HTTPS 实测可达）**：\n   - **厦门明翰电气股份有限公司**（厦门 · 智能配电/35kV 继保调试）：`https://www.minghan.com.cn/cn/Index.aspx`\n   - **麦克奥迪（厦门）电气科技有限公司**（厦门翔安 · 输配电绝缘件/测试与管培）：`https://www.motic-electric.com/`\n   - **福建火炬电子科技股份有限公司**（泉州鲤城 · 高端电容/设备与可靠性测试）：`https://www.torch.cn/`\n2. **全库当前概览**：已收录 **27 家**（`fit-8w` 5 家 / `short-4w` 1 家 / `need-3m` 3 家 / `negotiable` 8 家 / `long-or-senior` 10 家），累计动态巡检 **4 家**（含 3 家 S 级龙头 + `#27` 思尔特），覆盖 **83 条岗位**（真实实习 JD 19 · 校招折算 64）。\n\n---\n\n## 四、明日自主安排计划（Day 15）\n\n- 按 `mixed` 模式继续推进：**将候选池中「厦门明翰电气」转正深挖为 `#28`**（补强厦门配网继保/二次回路梯度对比）+ **巡检 3 家高优先级企业**（`hongfa` 宏发股份、`schneider-xiamen` 施耐德厦门、`fara-electronics` 法拉电子），持续清空未巡检存量并验证官方门户可达性。"
    },
    {
      "batchId": "day-13",
      "day": 13,
      "date": "2026-12-16",
      "taskType": "new-research",
      "file": "daily-2026-12-16-day-13.md",
      "title": "Day 13 二期收官双企简报：厦门汉印实业 × 德基申（厦门）电气（2026-12-16）",
      "headline": "二期收官双企：「厦门汉印实业（湖里/同安）」×「德基申（厦门）电气（海沧东孚）」",
      "addedCompanies": [
        "hprt-xm",
        "dejishen-xm"
      ],
      "updatedCompanies": [],
      "content": "# Day 13 二期收官双企简报：厦门汉印实业 × 德基申（厦门）电气（2026-12-16）\n\n> 本日按 `queue.json` `order` 顺位完成二期最后 2 家 `pending` 企业深挖：**#25 厦门汉印实业**（厦门湖里/同安 · 智能打印与物联硬件）× **#26 德基申（厦门）电气**（厦门海沧东孚 · 10kV/35kV 智能配网一二次设备），全库进度正式推进至 **26 / 26 企（100%）**，二期扩容队列全面收官！  \n> 调研原则：两家企业 2025/2026 公开官网及招聘门户均未单独设立面向 2028 届大三电气本科生的「8 周暑期夏令营」统一网申批，故本日新增 6 条匹配岗位（汉印 3 岗、德基申 3 岗）全部如实标注 `campus-ref`，分别依据汉印北森官方招聘门户（`hprt1.zhiye.com`）、汉印官网研发中心架构及德基申官网挂牌岗位与试验检测中心资料折算；同时因德基申官网仅支持 HTTP（HTTPS 报 TLS 错），其来源均如实留存为 `unverified-lead` 线索，绝不编造虚假直链。\n\n---\n\n## 一、今日双企实习门槛与可行性横向对比\n\n| 对比维度 | 厦门汉印实业（湖里总部 / 同安榕源路基地） | 德基申（厦门）电气（海沧东孚海投工业园） |\n| :--- | :--- | :--- |\n| **企业属性与赛道** | 国家级制造业单项冠军示范企业 / 国家级专精特新“小巨人” / 2025 国家企业技术中心（母体汉印股份近 2000 人、400+ 研发、800+ 专利） | 国家级高新技术企业 / 福建省专精特新中小企业 / 福建省科技小巨人领军企业（2011 年成立，注册资本 1.138 亿元，主供国网/南网） |\n| **大三暑假 2 个月可行性** | **未见统招 · 春季可协商（`negotiable`）**：北森官网（`hprt1.zhiye.com`）挂牌校招硬件/嵌入式/结构/管培与社招测试岗；可于 2027 年 4–5 月借厦门理工校招专场或 Boss 直聘/猎聘向 HR 争取测试部或工程部 8 周助理实习 | **未见统招 · 借校企通道春季协商（`negotiable`）**：官网明文点名与**厦门理工学院**开展校企融合与产学研合作，但官网目前仅挂社招全职岗；2027 年 3–5 月宜借学院/就业处渠道或致信 `ca03@dgsl-e.com` / 15880217926 争取 8 周绘图或试验助理名额 |\n| **JD 来源透明度** | 3 条岗位均标为 `campus-ref`（参照北森官方在招「测试工程师 J10093」「硬件工程师（校招）J10435」「管培生（业务）J10441」及官网测试部/工程部职责折算） | 3 条岗位均标为 `campus-ref`（参照官网「电气工程师（配电终端二次图纸与技术支持）」「售后服务部」及「试验检测中心 / DG-D200 DTU」公开指标折算） |\n| **双非/理工本科匹配度** | **中高匹配（偏弱电硬件测试与产线治具）**：贴合模数电、示波器、板级测试与 8D 客诉闭环，但主产品为打印机芯/条码/印花设备，强电属性弱 | **高匹配（偏强电配网一二次融合）**：深度聚焦 10kV/35kV 柱上断路器、环网柜及 FTU/DTU 继保测控，与《电路》《电力系统基础》《继电保护》主线高度契合 |\n| **最推荐电气本科岗位** | **产品测试实习（测试部板级/可靠性验证）**、**技术支持实习（打样/品质/售后 8D）**、**设备工程实习（试产与工装治具）** | **电气设计实习（配电终端二次图与配置方案）**、**技术支持实习（国网/南网配置讲解与故障预判）**、**产品测试实习（试验检测中心 FTU/DTU 与 EMC/耐压）** |\n| **拿 Offer / 面试底线** | **电路与模数电基础**、**示波器与万用表实操**、**电气原理图识读**、**技术文档与测试报告编写**、**现场排故与 8D 闭环** | **中低压开关柜一次/二次回路与继保**、**AutoCAD 制图与原理图识读**、**低压配电与元器件选型**、**安规与 EMC 测试（IEC61000-4-IV）**、**客户沟通** |\n| **最容易拉分的加分项** | 有电子产品板级测试或电源/Multisim 实测作品、懂 Altium Designer 基础、能用示波器测上电时序与纹波 | 梳理过 10kV 柱上断路器 + FTU 馈线自动化一次/二次连接图、了解配网开关防跳与通信规约 |\n| **工作环境与倒班/出差** | 研发/测试/工程白班为主，无四班三倒，但研发交付期及职场历史反馈存在大小周/加班讨论；业务管培（J10441）明确需接受海内外出差 | 工程与试验中心以白班为主，无四班三倒；官网明确注明需**适应短时间、临时出差与加班**（售后服务部有现场故障支援承诺） |\n| **食宿与薪酬机制** | 暑期独立日薪未公开（待核实）；校/社招架构为“基本薪资 + 绩效 + 年终奖/13 薪（视绩效）”，五险一金，部分园区配食堂/班车 | 暑期独立日薪未公开（待核实）；官网成熟「电气工程师」8–15K/月（本科储干市场参考 5–8K/月），高校简章与官网明示**五险一金、商业保险、包住（部分岗位）、免费班车、餐饮/交通/通讯/高温补贴** |\n\n---\n\n## 二、全库 26 / 26 企收官全景（8 周适配与底线技能终榜）\n\n1. **8 周暑期真实适配分布（全库 26 企）**：\n   - **`fit-8w`（明确支持暑期 8 周，5 家）**：科华数据、ABB（厦门工业中心）、海辰储能、宏发股份、天马微电子（厦门）。\n   - **`short-4w`（约 4 周短项目，1 家）**：联芯集成电路。\n   - **`need-3m`（需 3 个月以上，3 家）**：施耐德电气（厦门）、盈趣科技、厦门新能安（Ampace）。\n   - **`negotiable`（无统招须直联协商，由 5 家增至 7 家）**：南方路机、铁拓机械、福建泉工股份、厦门海为科技（Haiwell）、厦门华电开关、**厦门汉印实业**、**德基申（厦门）电气**。在厦门配电赛道形成“ABB / 施耐德（外企标杆）× 华电开关（岛内中压大厂）× 德基申（海沧配网小巨人）”的完整梯度对照。\n   - **`long-or-senior`（长期顶岗 / 春秋校招主力，10 家）**：法拉电子、三安光电、士兰集科/明镓、九牧集团、金龙客车、建霖家居、冠捷显示科技、中化泉州石化、厦门钨业/厦钨新能、恒安集团（晋江/泉州基地）。\n\n2. **拿实习 Offer 底线技能变化（26 企 · 80 条岗位：真实实习 JD 19 · 校招折算 61）**：\n   - **全库 100% 双核心（26/26 企）**：`电气原理图识读`（必备 26/26 企）与 `技术文档与测试报告编写`（覆盖 26/26 企，必备 21 企）。\n   - **第一梯队（24–25/26 企）**：`低压配电与元器件选型`（**25/26 企，96%**，必备 24 企）、`现场故障诊断与排故思维`（**25/26 企，96%**，必备 24 企）、`AutoCAD / EPLAN 电气制图`（**25/26 企，96%**，必备 15 企）及 `电路与模数电基础`（**24/26 企，92%**，必备 22 企）。\n   - **核心仪器与工控梯队**：\n     - `主流 PLC 编程（西门子/三菱等）` 覆盖 **21/26 企（81%）**（必备 12 企，在「PLC 调试」12 企中 100% 必备）；\n     - `示波器与万用表实操` 受汉印硬件测试与德基申试验检测拉动升至 **19/26 企（73%）**（必备 17 企，在「产品测试」18 企中占据绝对核心）；\n     - `Modbus / CAN / RS485 通信` 升至 **17/26 企（65%）**；\n     - `安规与 EMC 测试基础` 升至 **14/26 企（54%）**（汉印出口认证 + 德基申 DTU IEC61000-4-IV 电磁兼容双双纳入）；\n     - `客户沟通与现场抗压` 在技术支持全部 **13/13 企（100% 必备）**；\n     - `中低压开关柜一次/二次回路与继保` 升至 **10/26 企（38%）**，`质量工具与 8D/RCA 分析` 升至 **10/26 企（38%）**。\n\n---\n\n## 三、队列收官状态与后续动作建议\n\n- 至本日（`day-13`），`queue.json` 中一期 20 企与二期扩容 6 企合计 **26 / 26 企已全部调研入库**，`pending` 队列正式清零（当前 `phase2Candidates` 为空数组 `[]`）。\n- 后续若继续推进每日深挖，建议结合实际求职优先级补充下一批候选企业至 `queue.json`（如厦门/泉州储能集成、电网运维检测机构、低压成套/传感器企业等），或将重心转向基于现有 26 企底线技能的 `microTask` 实操演练与春季投递准备。"
    },
    {
      "batchId": "day-12",
      "day": 12,
      "date": "2026-12-15",
      "taskType": "new-research",
      "file": "daily-2026-12-15-day-12.md",
      "title": "Day 12 二期推进双企简报：恒安集团（晋江/泉州基地）× 厦门华电开关（2026-12-15）",
      "headline": "二期推进双企：「恒安集团（晋江/泉州基地）」×「厦门华电开关（湖里火炬园）」",
      "addedCompanies": [
        "hengan-qz",
        "huadian-xm"
      ],
      "updatedCompanies": [],
      "content": "# Day 12 二期推进双企简报：恒安集团（晋江/泉州基地）× 厦门华电开关（2026-12-15）\n\n> 本日按 `queue.json` `order` 顺位完成二期第 2 批共 2 家 `pending` 企业深挖：**#23 恒安集团（晋江/泉州基地）**（泉州 · 连续高速自动化产线）× **#24 厦门华电开关**（厦门湖里火炬园 · 中高压智能配电开关龙头），全库进度推进至 **24 / 26 企（92%）**。  \n> 调研原则：两家企业 2025/2026 公开渠道均未在官网单独设立面向 2028 届大三电气本科生的「8 周暑期夏令营」统一网申专区，故本日新增 5 条匹配岗位（恒安 2 岗、华电开关 3 岗）全部如实标注 `campus-ref`，分别参照双方官网校招简章/招聘页及高校就业网公开职责折算，绝不编造任何直链与暑期承诺。\n\n---\n\n## 一、今日双企实习门槛与可行性横向对比\n\n| 对比维度 | 恒安集团（晋江/泉州基地） | 厦门华电开关（厦门湖里火炬园 / 围里） |\n| :--- | :--- | :--- |\n| **企业属性与赛道** | 港股主板上市公司 / 恒生指数成分股 / 国内生活用纸与妇幼卫生用品龙头（1985 年创立，固定资产 380 亿元） | 中外合资国家级高新技术企业 / 国家级专精特新“小巨人” / 国网与南网核心供应商（2002 年成立，注册资本 3.5 亿元） |\n| **大三暑假 2 个月可行性** | **偏校招与长周期实训（`long-or-senior`）**：未见外校大三 8 周暑期统招网申；主力为「千帆计划」生产管培生（设备/电气方向）及泉州本地产教融合实训基地，仅可 2027 年 3–4 月尝试致信 `zhaopin@hengan.com` 协商晋江基地助理跟岗 | **未见统招 · 春季可主动直联协商（`negotiable`）**：官网 2026-12-01 公示均系 27 届校招与社招；但总部就在岛内马垄路 453 号且总经办「技术储备工程师」年招 20 人，第三方平台（实习僧/Boss）春夏偶释助理实习，4–5 月可直投 `recruitment@huadianswg.cn` 争取暑期短岗 |\n| **JD 来源透明度** | 2 条岗位均标为 `campus-ref`（参照官网招聘门户及 NCSS/高校公开「千帆计划」生产管培生简章与晋江智造自动化职责折算） | 3 条岗位均标为 `campus-ref`（参照官网 2026-09-08 校招公告与 2026-12-01 在招「技术储备工程师」「质量工程师」「海外支持工程师」及开关柜设计 JD 折算） |\n| **双非/理工本科匹配度** | **中匹配（晋江一线制造体量大，需评估倒班接受度）**：不卡 985/211，对电气/自动化本科敞开「生产管培生」，但基层期需深入车间机台操作与维保 | **高匹配（厦门岛内配电对标 ABB/施耐德）**：同样围绕 KYN 中压开关柜、断路器与 IEC/GB 标准，27 届校招大量收电气/电力系统本科（储备 20 人+质量/支持多人），本土通勤与成长通道对本地工科生友好 |\n| **最推荐电气本科岗位** | **设备工程实习（生产管培生·设备/TPM 运维）**、**PLC 调试实习（高速产线 PLC/ABB 机械手/SCADA）** | **电气设计实习（技术储备·开关柜一二次设计）**、**产品测试实习（质量部 FAT/出厂监督试验）**、**技术支持实习（海外支持/售前方案）** |\n| **拿 Offer / 面试底线** | **电气原理图识读**、**设备点检保养（PM）与 OEE 改善**、**现场排故与低压元件**、**主流 PLC 编程（西门子/三菱/欧姆龙）**、**HMI/变频伺服** | **中低压开关柜一次/二次回路与继保**、**电气原理图识读**、**AutoCAD 制图与配电选型**、**英语读写与技术交流（全校招明确要求）**、**质量工具 8D/PFMEA（质量线）** |\n| **最容易拉分的加分项** | **气动电磁阀与传感器排故经验**、**Modbus 与 SCADA/MES 数据采集认知**、对高速连续产线倒班的心理准备 | **KYN28“五防”联锁与断路器防跳回路吃透**、**EPLAN/SolidWorks 识图**、**CET-4/6 专业英语阅读（IEC/海外技术协议）** |\n| **工作环境与倒班/出差** | **【重点注意】** 24 小时连续高速产线模式下，生产管培生与车间运维基层轮岗期常涉**白/夜两班倒或三班倒**；且网申常标“全国”，务必锁定「福建晋江总部」 | 无流水线两班倒，研发/设计/质量常规**标准双休常白班**；技术储备轮岗现场攻坚及海外支持/销售岗明确要求适应**短期国内外项目出差** |\n| **食宿与薪酬机制** | 暑期独立日薪未公开（待核实）；高校简章公示「生产管培生」本科参考 **5–7K/月**（部分技术/区域口径 **5–10K/月**，年薪 8–12 万量级），配**年底双薪、五险一金、员工宿舍与厂区工作餐** | 暑期独立日薪未公开（待核实）；第三方平台本科应届参考 **4.5–8K/月**；官网 2026-09-08 公告明文公示**六险一金、补充医疗、年底双薪、年终分红、人才公寓、免费工作餐与交通通讯补贴** |\n\n---\n\n## 二、全库 24 / 26 企全景变化（含 8 周适配与技能底线更新）\n\n1. **8 周暑期真实适配分布（当前 24 企）**：\n   - **`fit-8w`（明确支持暑期 8 周，5 家）**：科华数据、ABB（厦门工业中心）、海辰储能、宏发股份、天马微电子（厦门）。\n   - **`short-4w`（约 4 周短项目，1 家）**：联芯集成电路。\n   - **`need-3m`（需 3 个月以上，3 家）**：施耐德电气（厦门）、盈趣科技、厦门新能安（Ampace）。\n   - **`negotiable`（无统招须直联协商，由 4 家增至 5 家）**：南方路机、铁拓机械、福建泉工股份、厦门海为科技（Haiwell）、**厦门华电开关**。华电开关是电力电子/配电赛道中第一家既在厦门岛内、又在官网年招 20 名电气/机械「技术储备工程师」的本地小巨人，春季非常值得携带开关柜识图作品主动敲门。\n   - **`long-or-senior`（长期顶岗 / 春秋校招主力，由 9 家增至 10 家）**：法拉电子、三安光电、士兰集科/明镓、九牧集团、金龙客车、建霖家居、冠捷显示科技、中化泉州石化、厦门钨业/厦钨新能、**恒安集团（晋江/泉州基地）**。\n\n2. **拿实习 Offer 底线技能变化（24 企 · 74 条岗位：真实实习 JD 19 · 校招折算 55）**：\n   - **全库 100% 双核心（24/24 企）**：`电气原理图识读`（必备 24 企，63 个岗位必备）与 `技术文档与测试报告编写`（必备 19 企 / 仅加分 5 企）。\n   - **第一梯队（22–23/24 企）**：`现场故障诊断与排故思维`（**23/24 企，96%**，必备 22 企）、`低压配电与元器件选型`（**23/24 企，96%**，必备 22 企）、`AutoCAD / EPLAN 电气制图`（**23/24 企，96%**，必备 14 企）及 `电路与模数电基础`（**22/24 企，92%**，必备 20 企）。\n   - **专项赛道增量（受恒安 + 华电开关拉动）**：\n     - `主流 PLC 编程（西门子/三菱等）` 增至 **20/24 企（83%）**，在「PLC 调试」12 企中继续保持 **12/12（100% 必备）**；\n     - `设备点检保养（PM）与 OEE 改善` 增至 **15/24 企（63%）**，在「设备工程」15 企中达到 **15/15（100%）**；\n     - `英语读写与技术交流` 升至 **15/24 企（63%）**（必备企由 4 家增至 **5** 家，主要反映华电开关对海外项目与校招英语的硬性要求）；\n     - `中低压开关柜一次/二次回路与继保` 升至 **9/24 企（38%）**，`质量工具与 8D/RCA 分析` 升至 **8/24 企（33%）**，`安规与 EMC 测试基础` 升至 **12/24 企（50%）**。\n\n---\n\n## 三、明日二期收官预告\n\n- 按 `queue.json` `order` 顺位，明日（`day-13`）将推进二期最后 2 家 `pending` 企业，完成全部 **26 / 26 企（100%）** 收官：\n  - **#25 厦门汉印实业**（厦门 · 高端装备与智能制造 · 厦门理工电气与智能制造专场合作硬件企业，查电气测试与技术支持实习入口）\n  - **#26 德基申（厦门）电气**（厦门 · 电力电子/储能与配电 · 厦门理工电气专场配网技术储干企业，查配电图纸设计与样品测试对比样本）"
    },
    {
      "batchId": "day-11",
      "day": 11,
      "date": "2026-12-14",
      "taskType": "new-research",
      "file": "daily-2026-12-14-day-11.md",
      "title": "Day 11 二期首发双企简报：福建泉工股份 × 厦门海为科技 Haiwell（2026-12-14）",
      "headline": "二期扩容首发双企：「福建泉工股份（泉州台商区）」×「厦门海为科技 Haiwell（集美/翔安）」",
      "addedCompanies": [
        "quangong-qz",
        "haiwell-xm"
      ],
      "updatedCompanies": [],
      "content": "# Day 11 二期首发双企简报：福建泉工股份 × 厦门海为科技 Haiwell（2026-12-14）\n\n> 本日正式将原 `phase2Candidates` 6 家二期候补企业转入 `queue.json` 主队列，并按 `order` 完成 **#21 福建泉工股份（泉州台商投资区 · 成套智能装备单项冠军）** × **#22 厦门海为科技 Haiwell（厦门集美/翔安 · 国产 PLC/HMI/SCADA 专精特新“小巨人”）** 双企深挖，全库进度推进至 **22 / 26 企（85%）**。  \n> 调研原则：两家企业 2025/2026 公开渠道均未见面向 2028 届大三电气本科生统一招收「8 周暑期夏令营」的独立简化公告，故本日新增 6 条匹配岗位（泉工 3 岗、海为 3 岗）全部如实标注 `campus-ref`，分别参照各自官网「人才中心 / 招贤纳士」公开职位职责及本地招聘平台在招信息折算，不编造任何直链与暑期条款。\n\n---\n\n## 一、今日双企实习门槛与可行性横向对比\n\n| 对比维度 | 福建泉工股份（泉州 · 台商投资区） | 厦门海为科技 Haiwell（厦门 · 集美软件园三期 / 翔安） |\n| :--- | :--- | :--- |\n| **企业属性与赛道** | 工信部第一批制造业单项冠军示范企业 / 国家级博士后科研工作站（始创 1979 年，控股德国策尼特 ZENITH） | 2026 年国家级专精特新“小巨人” / 2025 年厦门市未来产业骨干企业（2005 年成立，研发人员占比 50%+） |\n| **大三暑假 2 个月可行性** | **未见统招 · 须春季直联协商（`negotiable`）**：无独立 8 周暑期夏令营；官网设有常年岗位及「售后管培生」（3 个月厂内培训考核），建议 2027 年 3–4 月带 EPLAN/博途作品致电 HR 协商厂内跟岗 | **未见统招 · 就近可直联协商（`negotiable`）**：无统一暑期专批；研发总部就在集美软件园三期 C03 栋（紧邻厦门理工），建议春季先用官网免费 PLC/SCADA 做出小 Demo 再致电 0592-2230312 转 830 或 Boss 直聊协商暑期实习 |\n| **JD 来源透明度** | 3 条岗位均标为 `campus-ref`（参照官网人才中心「电气工程师」「售后管培生」公开 JD 折算，技术栈披露极细） | 3 条岗位均标为 `campus-ref`（参照官网招贤纳士「区域技术工程师」「测试工程师」「硬件开发工程师」及本地「技术支持工程师」职责折算） |\n| **双非/理工本科匹配度** | **高匹配（泉州成套装备 PLC 三强之一）**：与南方路机、铁拓机械同台对比，对省内应用型工科生务实友好；官网管培生不卡经验 | **高匹配（通勤主场+零硬件门槛）**：集美区就近优势明显，官网免费提供全套 PLC/Cloud SCADA 软件与「海为学院」教程，大三学生无个人硬件板卡也能在电脑上完成作品 |\n| **最推荐电气本科岗位** | **电气设计实习（EPLAN/Pro Panel 电柜）**、**PLC 调试实习（西门子博途 S7-1200/1500）**、**售后管培/技术支持** | **PLC 调试实习（PLC/HMI/SCADA 应用）**、**技术支持实习（热线/案例/测试协助）**、**产品测试实习（板级/EMC 验证）** |\n| **拿 Offer / 面试底线** | **电气原理图识读**、**EPLAN / Pro Panel（点名要求）**、**西门子 TIA Portal（S7-1200/1500）& HMI**、**低压选型与 IEC/GB 规范**、**现场排故与抗压** | **主流 PLC 编程逻辑**、**HMI 与 SCADA 组态**、**Modbus / RS485 工业通信**、**电气原理图识读**、**示波器/万用表实操（测试线）**、**客户沟通与文档编写** |\n| **最容易拉分的加分项** | **EPLAN Smart Wiring / BOM 自动导出**、**工业网络系统集成（Profinet）**、液压电磁阀控制认知、**英语海外调试沟通** | **提前用海为免费软件做 1 个 Modbus 组态 Demo**、**EMC（浪涌/静电）测试整改常识**、CAD 电柜绘图、英文手册读写 |\n| **工作环境与出差真相** | 无流水线两班倒；研发电气参考标准 8 小时双休制；**「售后管培生」在 3 个月厂内考核后明确要求适应国内及海外高频出差** | 无流水线两班倒；官网明文公示 **5 天 8 小时（8:30–17:15，午休 1 小时）**，技术支持部门设有周六 8:30–17:15 轮值；集美总部少出差，需避开「全国驻点区域技术」 |\n| **食宿与薪酬机制** | 暑期独立日薪未公开（待核实）；官网明文标注：不限经验「售后管培生」**6–8K/月**（海外另有外派补贴）、「生产管培生」**3–6K/月**、「电气工程师（3 年+）」**10–15K/月**；配**免费宿舍（空调/热水器/网络/独立卫浴）**、食堂及五险一金 | 暑期独立日薪未公开（待核实）；本地平台初级技术支持参考 **4–6K/月**（研发/测试面议）；官网及本地平台显示配**五险一金**、**岛内上下班免费通勤班车**、法定带薪年假、年终奖及中秋博饼/尾牙福利 |\n\n---\n\n## 二、全库 22 / 26 企全景变化（含 8 周适配与技能底线更新）\n\n1. **8 周暑期真实适配分布（当前 22 企）**：\n   - **`fit-8w`（明确支持暑期 8 周，5 家）**：科华数据、ABB（厦门工业中心）、海辰储能、宏发股份、天马微电子（厦门）。\n   - **`short-4w`（约 4 周短项目，1 家）**：联芯集成电路。\n   - **`need-3m`（需 3 个月以上，3 家）**：施耐德电气（厦门）、盈趣科技、厦门新能安（Ampace）。\n   - **`negotiable`（无统招须直联协商，由 2 家增至 4 家）**：南方路机、铁拓机械、**福建泉工股份**、**厦门海为科技（Haiwell）**。二期首发两企均为典型本地工控/装备实干型企业，不靠统一网申夏令营选人，而是更看重春天带作品直联沟通。\n   - **`long-or-senior`（长期顶岗 / 春秋校招主力，9 家）**：法拉电子、三安光电、士兰集科/明镓、九牧集团、金龙客车、建霖家居、冠捷显示科技、中化泉州石化、厦门钨业/厦钨新能。\n\n2. **拿实习 Offer 底线技能变化（22 企 · 69 条岗位：真实实习 JD 19 · 校招折算 50）**：\n   - **全库 100% 双核心（22/22 企）**：`电气原理图识读`（必备 22 企）与 `技术文档与测试报告编写`（必备 17 企 / 仅加分 5 企）。\n   - **第一梯队稳固高位**：`现场故障诊断与排故思维` 升至 **21/22 企（95%，全必备）**；`电路与模数电基础`（必备 20 企 / 仅加分 1 企）、`低压配电与元器件选型`（必备 20 企 / 仅加分 1 企）与 `AutoCAD / EPLAN 电气制图`（必备 13 企 / 仅加分 8 企）同样齐达 **21/22 企（95%）**。\n   - **工控与通信线继续抬升**：受泉工（西门子 TIA Portal + EPLAN）与海为（PLC/HMI/SCADA + Modbus）双双入库拉动：\n     - `主流 PLC 编程（西门子/三菱等）` 升至 **19/22 企（86%）**（必备企由 9 增至 **11** 家，在「PLC 调试」11 企中 **11/11 全必备**）；\n     - `Modbus / CAN / RS485 通信` 升至 **13/22 企（59%）**；\n     - `HMI 触摸屏与组态软件` 升至 **11/22 企（50%）**（在「PLC 调试」11 企中 **11/11 全覆盖**）；\n     - `EPLAN 电气设计软件` 由 4 家升至 **5/22 企（23%）**，且泉工成为首个将该项列为 `must` 的企业。\n   - **测试与服务线稳步扩容**：`示波器与万用表实操` 升至 **16/22 企（73%）**，`安规与 EMC 测试基础` 升至 **11/22 企（50%）**，`客户沟通与现场抗压` 升至 **10/22 企（45%）**。\n\n---\n\n## 三、明日二期深挖预告\n\n- 按 `queue.json` `order` 顺位，明日（`day-12`）将推进二期接下来 2 家 `pending` 企业：\n  - **#23 恒安集团（晋江/泉州基地）**（泉州 · 高端装备与智能制造 · 查连续高速自动化产线设备维护、PLC 控制及泉州高校实训合作）\n  - **#24 厦门华电开关**（厦门 · 电力电子/储能与配电 · 与 ABB/施耐德横向对比本地中高压开关柜设计、质量测试与技术支持门槛）"
    },
    {
      "batchId": "day-10",
      "day": 10,
      "date": "2026-11-29",
      "taskType": "new-research",
      "file": "daily-2026-11-29-day-10.md",
      "title": "Day 10 一期收官双企简报：中化泉州石化 × 厦门钨业 / 厦钨新能（2026-11-29）",
      "headline": "一期 20 企收官双企：「中化泉州石化（惠安央企）」×「厦门钨业 / 厦钨新能（海沧/集美）」",
      "addedCompanies": [
        "sinochem-quanzhou",
        "xiamen-tungsten"
      ],
      "updatedCompanies": [],
      "content": "# Day 10 一期收官双企简报：中化泉州石化 × 厦门钨业 / 厦钨新能（2026-11-29）\n\n> 本日按 `queue.json` 顺序完成一期最后 2 家企业深挖，全库进度推进至 **20 / 20 企（100% 收官）**：**#19 中化泉州石化（泉州惠安 · 流程工业与能源央企）** × **#20 厦门钨业 / 厦钨新能（厦门海沧/集美/同安 · 省属国资新能源材料与硬质合金产业集团）**。  \n> 调研原则：两家企业 2025/2026 公开渠道均未查到面向 2028 届大三电气本科生统一招收「8 周暑期夏令营」的独立简化简章，故本日新增 6 条匹配岗位（中化 3 岗、厦钨 3 岗）全部如实标注 `campus-ref`，分别参照 2026/2027 届官方校园招聘简章（蚌埠学院/常州大学/太原科大中化专场、川大/西电/NCSS 厦钨及金鹭简章）与公开在招要求折算，不编造任何直链与暑期条款。\n\n---\n\n## 一、今日双企实习门槛与可行性横向对比\n\n| 对比维度 | 中化泉州石化（泉州 · 惠安） | 厦门钨业 / 厦钨新能（厦门 · 海沧/集美/同安） |\n| :--- | :--- | :--- |\n| **企业属性与赛道** | 央企二级/三级核心实体（中国中化控股旗下，1500 万吨/年炼油 + 100 万吨/年乙烯，员工近 2300 人） | 省属国有控股上市集团（厦门钨业 SH 600549 + 科创板厦钨新能 SH 688778 + 厦门金鹭/虹鹭） |\n| **大三暑假 2 个月可行性** | **秋招正式编制导向（`long-or-senior`）**：未见面向大三的独立 8 周暑期夏令营；官方校招指南明确“通常安排已录用毕业生尽早实习”，主力是大四秋招（9–11 月）直签正式工 | **秋招与校企实践基地导向（`long-or-senior`）**：未见统一大三 8 周电气暑期夏令营；日常职能实习偏 3–4 天/周·2–3 月+，大三短期切入须借厦门理工实践基地或春季直联海沧/集美 HR |\n| **JD 来源透明度** | 3 条岗位均标为 `campus-ref`（参照 2026/2027 届「生产运行岗（电气/自动化/测控）」本科校招及「技术储备岗」硕士简章折算） | 3 条岗位均标为 `campus-ref`（参照厦门钨业/厦钨新能/厦门金鹭 2026/2027 届全球校招及海沧电气自动化公开岗位折算） |\n| **双非/理工本科匹配度** | **中高匹配（泉州央企正式工标杆）**：不卡 985/211 死线，本科「生产运行岗」成规模直招电气工程及其自动化与自动化，签三方即正式央企编制（非劳务派遣） | **高匹配（厦门本地多基地+校缘）**：厦门金鹭集美厂（天阳路）与虹鹭（连胜路）紧邻厦门理工且建有校企实践基地；「电气自动化 / 设备 / 生产运营储干」对本科生友好 |\n| **最推荐电气本科岗位** | **生产运行岗（电气运行与变电站维护）**、**生产运行岗（DCS/ESD 仪表自动化）** | **电气自动化工程师（海沧厦钨新能 PLC/DCS/SCADA）**、**设备工程师 / 生产运营储干**、**产线电气设计与技改** |\n| **拿 Offer / 面试底线** | **中低压开关柜一次/二次回路与继保**、**电气原理图识读**、**主流 PLC / HMI 组态**、**现场排故与设备 PM**、**CET-4 ≥ 425 分（硬门槛）** | **主流 PLC 编程（西门子/三菱等）**、**电气原理图识读**、**变频器与电机调试**、**Modbus/OPC UA 工业通信**、**AutoCAD/EPLAN 制图**、**设备 PM/OEE 与气动机械识图** |\n| **最容易拉分的加分项** | **防晃电措施与高压倒闸规程**、4–20mA 仪控与 PID 认知、机泵变频节能、规范交接班与试验报告 | **EPLAN 自动生成 BOM 与线号**、**Profinet/OPC UA 对接 MES 经验**、**LOTO 停电挂牌上锁规范**、8D/5Why 故障根治 |\n| **工作环境与倒班真相** | 惠安泉惠石化园区 7×24 小时连续生产，本科「生产运行岗」明确要求接受**长期生产倒班（多为四班三倒）**及危化品职业禁忌体检；长白班「技术储备岗」倾向硕士 | 实体与岗位差异大：厦门金鹭校招明确标注 **5 天 7.5 小时工作制**；厦钨新能海沧正极材料与烧结车间产线设备/生产储干在跟产或改造期可能跟班/倒班，且须防分流至三明/宁德/雅安等外地基地 |\n| **食宿与薪酬机制** | 暑期独立日薪未公开（待核实）；公开校招参照本科「生产运行岗」综合年薪 **8–13 万**（参考月薪 8–11K，含倒班/夜班津贴+年底双薪），配**七险二金**、餐补、泉州/惠安免费班车及倒班宿舍 | 工程类短期暑期日薪未公开（第三方日常参考 100–200 元/天）；厦钨新能本科校招/社招参考月薪 **7–12K**（13 薪+年终奖），配**七险二金**、免费厂车、单身公寓（金鹭标明可做饭带阳台及平均 **13 天春节假**） |\n\n---\n\n## 二、一期 20 家全库收官全景洞察（100% 里程碑）\n\n1. **8 周暑期真实适配分布（一期 20 企完整盘点）**：\n   - **明确支持暑期 8 周（`fit-8w`）5 家**：科华数据、ABB（厦门工业中心）、海辰储能、宏发股份、天马微电子（厦门）。这是 2028 届大三本科生 **2027 年 3–5 月春招暑期投递的最优先核心池**。\n   - **4 周短项目（`short-4w`）1 家**：联芯集成电路（5 月夏令营暨提前批约 4 周附直通卡，拉满 8 周需面试协商）。\n   - **需 3 个月以上（`need-3m`）3 家**：施耐德电气（厦门）、盈趣科技、厦门新能安（Ampace）（适合能接受 3 个月连贯实习或大三下+暑期衔接的同学）。\n   - **无统一简章须协商（`negotiable`）2 家**：南方路机、铁拓机械（泉州洛江两家装备制造厂，需春季直联 HR 或校内宣讲谈短期跟做）。\n   - **长期顶岗 / 春秋校招主力（`long-or-senior`）9 家**：法拉电子、三安光电、士兰集科/明镓、九牧集团、金龙客车、建霖家居、冠捷显示科技、中化泉州石化、厦门钨业/厦钨新能。这 9 家均在厦泉拥有雄厚制造/央国企实体，更适合作为**2027 年 9 月起大四秋招正式转正主场**（或通过院系实习基地通道切入）。\n2. **「拿实习 Offer 底线」技能榜（一期 20 企 63 条岗位：真实实习 JD 19 · 校招折算 44）**：\n   - **全库 100% 双核心（20/20 企）**：`电气原理图识读`（必备 20 企 / 岗位提及 54 次）与 `技术文档与测试报告编写`（必备 15 企 / 仅加分 5 企）。\n   - **95% 第一梯队（19/20 企）**：`现场故障诊断与排故思维`（必备 19 企）、`低压配电与元器件选型`（必备 19 企）、`电路与模数电基础`（必备 18 企）、`AutoCAD / EPLAN 电气制图`（必备 12 企 / 仅加分 7 企，且在「电气设计」18 企中 18/18 全覆盖）。\n   - **三大强专业实操分水岭**：\n     - **控制与自动化线**：`主流 PLC 编程（西门子/三菱等）` 覆盖 **17/20 企（85%）**（在「PLC 调试」9 企中 9/9 必备，`HMI 触摸屏与组态软件` 9/9 覆盖）；`Modbus / CAN / RS485 通信` 达 **11/20 企（55%）**；`变频器与电机调试` 升至 **7/20 企（35%）**。\n     - **研发测试验证线**：`示波器与万用表实操` 覆盖 **15/20 企（75%）**（在「产品测试」14 企中 14/14 全必备），`安规与 EMC 测试基础`（10/20，50%）与 `C 语言与自动化脚本基础`（10/20，50%）成为最常见拉分加分项。\n     - **产线运维与强电线**：`设备点检保养（PM）与 OEE 改善` 覆盖 **14/20 企（70%）**（在「产线设备」14 企中 14/14 全覆盖），`机械识图与气动液压基础`（14/20，70%）与 `中低压开关柜一次/二次回路与继保`（8/20，40%）支撑起配电、晶圆厂务及流程工业强电运维赛道。\n   - **通用职场门槛**：`英语读写与技术交流` 在收官双企加入后升至 **12/20 企（60%）**（必备 4 企 / 仅加分 8 企），尤其是外企（ABB/施耐德）与大型央企（中化泉州石化）直接把 CET-4 作为网申硬门槛。\n\n---\n\n## 三、一期收官与二期启用建议\n\n- 至此，**《厦泉电气 2027 暑期/日常实习情报雷达 v2》一期队列（20/20 企）全部调研入库并完成数据聚合**。\n- `data/queue.json` 中已预置 **6 家二期候补企业（`phase2Candidates`）**，可直接补全「泉州成套装备/PLC 厂内联调」「厦门本地工控 PLC 厂商」「中高压配电本土对比样本」及「厦门理工专场电气中小企业」拼图：\n  1. `quangong-qz`（福建泉工股份 · 泉州 · 装备/PLC/售后）\n  2. `haiwell-xm`（厦门海为科技 Haiwell · 厦门 · 国产 PLC/HMI/SCADA 原厂）\n  3. `hengan-qz`（恒安集团晋江/泉州基地 · 泉州 · 高速产线设备/PLC）\n  4. `huadian-xm`（厦门华电开关 · 厦门 · 中高压开关柜测试/支持/设计）\n  5. `hprt-xm`（厦门汉印实业 · 厦门 · 曾赴厦理工专场的硬件测试/支持）\n  6. `dejishen-xm`（德基申（厦门）电气 · 厦门 · 厦理工电气专场配网设计/测试）\n- 如需继续扩充雷达，建议将上述 6 家 `phase2Candidates` 审定并转入二期 `items` 队列推进。"
    },
    {
      "batchId": "day-9",
      "day": 9,
      "date": "2026-11-28",
      "taskType": "new-research",
      "file": "daily-2026-11-28-day-9.md",
      "title": "Day 9 双企实习门槛对比简报：建霖家居（集美）× 冠捷显示科技（厦门·翔安）（2026-11-28）",
      "headline": "双企深挖：「建霖家居（智能制造·集美）」×「冠捷显示科技（厦门·翔安）」",
      "addedCompanies": [
        "runner-xiamen",
        "tpv-xiamen"
      ],
      "updatedCompanies": [],
      "content": "# Day 9 双企实习门槛对比简报：建霖家居（集美）× 冠捷显示科技（厦门·翔安）（2026-11-28）\n\n> 本日按 `queue.json` 顺序完成第 17、18 家企业深挖，全库进度推进至 **18 / 20 企（90%）**：**#17 建霖家居（智能制造 · 厦门集美上市健康与智能家居龙头）** × **#18 冠捷显示科技（厦门 · 翔安火炬区大型显示终端研发制造基地）**。  \n> 调研原则：两家企业当前公开渠道均未查到面向 2028 届大三本科生的统一「8 周暑期夏令营」专项简化简章，故 8 条匹配岗位（建霖 4 岗、冠捷 4 岗）均如实标注 `campus-ref`，分别参照官方 2027 届校招简章/双选会（天工就业网、厦门理工 2027 届双选会等实测公告）与公开岗位要求折算，不编造任何直链与暑期简章。\n\n---\n\n## 一、今日双企实习门槛与可行性横向对比\n\n| 对比维度 | 建霖家居（智能制造 · 集美） | 冠捷显示科技（厦门 · 翔安） |\n| :--- | :--- | :--- |\n| **企业属性与赛道** | A 股主板上市民企（SH 603408，2026 H1 营收 28.28 亿）；智能厨卫、净水、智能电控中心与阿匹斯智能装备 | CEC 控股全球显示器市占第一龙头（AOC/Philips 等）；液晶电视、显示器、电源板与 SMT/AOI 产线 |\n| **大三暑假 2 个月可行性** | **偏长期/应届校招导向（`long-or-senior`）**：以「未来引擎」春秋校招与零星社招/日常实习为主，未见独立 8 周暑期夏令营；大三仅做 8 周须春季（3–5 月）直联集美 HR 协商 | **偏长期岗位实习或应届校招（`long-or-senior`）**：公开实习主力为面向高职/产教融合院校的半年+「岗位实习」（一线产线技术员/SMT）；大三本科暑期短实习须春季自行对接研发测试部门协商 |\n| **JD 来源透明度** | 4 条岗位均标为 `campus-ref`（参照 2027 届「未来引擎—研发类/智造营运类」本科简章及智能制造电控/QA 岗位折算） | 4 条岗位均标为 `campus-ref`（参照 2027 厦门理工双选会、2026 校招简章及集团研发测试/SMT/自动化/售后矩阵折算） |\n| **双非/理工本科匹配度** | **中高匹配（集美主场）**：总部就在集美天凤路 69 号（另有灌口厂区），紧邻厦门理工且常赴明理园宣讲；校招明确列「电气类、自动化类、机器人」本科 | **中高匹配（翔安大厂矩阵）**：位于翔安翔海路 1 号（紧邻天马/联芯），2026-10 已赴厦门理工 2027 届双选会；但必须严防「本科常白班工程岗」与「高职两班倒技工岗」混淆 |\n| **最推荐电气本科岗位** | **自动化 PLC 电控/机器人储干**、**QA（电控/CNAS 可靠性测试）**、**智能产线设备维护（智造营运）** | **测试工程师（硬件/电源/可靠性/安规）**、**自动化设备/机器人应用工程师**、**CQE/售后技术支持** |\n| **拿 Offer / 面试底线** | **电气原理图识读**、**AutoCAD/EPLAN 制图**、低压配电选型、电路基础、**主流 PLC 编程 + HMI 组态**、**示波器与万用表实操**、**现场排故**、设备 PM/OEE | **电路与模数电基础**、**示波器与万用表实操**、**电气原理图识读**、**测试报告编写**、**主流 PLC + AutoCAD**、**设备 PM/OEE**、**客户沟通与现场抗压** |\n| **最容易拉分的加分项** | 涉水家电**安规/漏电耐压与 EMC 测试**、**8D/DOE 质量工具**、SolidWorks 机械识图、气动与电磁阀、Modbus/MES 对接 | **反激/LLC 电源拓扑与电源测试**、**安规与 EMC 测试基础**、**CET-4 英文规格书读写**、**8D/FMEA**、C#/LabVIEW 测试治具与上位机 |\n| **工作环境与倒班真相** | 研发类（智能电控、QA）为标准双休常白班；灌口/集美车间制造与设备岗随产线排期运转。注意部分「自动化/PLC 电控设计」2027 校招曾标于漳州基地 | 两极分化极明显：本科研发测试、自动化工程师与质量岗为五天八小时常白班（含节点值班）；SMT 与产线一线技术员多为恒温车间两班倒。部分纯设备/安规专岗在福清基地 |\n| **食宿与薪酬机制** | 短期暑期日薪未公开（待核实）；2027 本科校招 **6,000–8,000 元/月**（13 薪+年终奖），配入职五险一金、餐补、厦漳前 3 月生活补贴及集美区人才补贴 | 高职/产线岗位实习参考 **5,000–6,500 元/月**（同工同酬）；厦门理工双选会本科岗开薪 **6,000–10,000 元/月**，配大食堂、4–6 人间空调宿舍、班车及六险一金 |\n\n---\n\n## 二、全库 18 家企业最新聚合洞察（90% 进度里程碑）\n\n1. **8 周暑期真实适配分布（18 企全景）**：\n   - 当前 **18 / 20** 企中：**明确支持暑期 8 周（`fit-8w`）5 家**（科华、ABB、海辰、宏发、天马）、**4 周短项目（`short-4w`）1 家**（联芯）、**需 3 个月+（`need-3m`）3 家**（施耐德、盈趣科技、厦门新能安）、**须协商（`negotiable`）2 家**（南方路机、铁拓机械）、**长期/顶岗及春秋招为主（`long-or-senior`）7 家**（法拉、三安、士兰、九牧、金龙客车、建霖家居、冠捷显示科技）。\n   - **规律印证**：大三暑期能稳稳只做 8 周的依然高度集中在**有成熟暑期训练营的头部电力电子/储能/面板厂（5 家 `fit-8w`）**；大型离散/电子代工制造业（法拉、九牧、金龙、建霖、冠捷）普遍把重心放在大四校招转正或 6 个月+ 顶岗实习，非常适合作为**大四秋/春招本地主场**，大三暑期如想切入必须春季直联 HR 谈「测试/电控助理」。\n2. **「拿实习 Offer 底线」技能榜（18 企 57 条岗位：真实实习 JD 19 · 校招折算 38）最新变化**：\n   - **双料 100% 全覆盖王牌**：`电气原理图识读`（18/18，100%，必备 18 企 / 岗位提及 48 次）与 `技术文档与测试报告编写`（18/18，100%，必备 15 企 / 仅加分 3 企）成为唯二覆盖全部 18 家企业的技能。\n   - **94% 第一梯队（17/18 企）**：`电路与模数电基础`（必备 17 企）、`现场故障诊断与排故思维`（必备 17 企）、`低压配电与元器件选型`（必备 17 企）、`AutoCAD / EPLAN 电气制图`（必备 10 企 / 仅加分 7 企，且在「电气设计」16 企中 100% 覆盖）。\n   - **产线与测试实操双双走高**：`主流 PLC 编程（西门子/三菱等）` 升至 **15/18（83%）**（在「PLC 调试」7 企中 7/7 必考、`HMI 触摸屏与组态软件` 7/7 覆盖）；`示波器与万用表实操` 升至 **14/18（78%）**（在「产品测试」14 企中 14/14 全必备）；`设备点检保养（PM）与 OEE 改善` 升至 **12/18（67%）**（在「产线设备」12 企中 12/12 覆盖）。\n3. **明日收官队列预告（第 19、20 企 · 一期最后两家）**：**#19 中化泉州石化（泉州惠安大型流程工业央企，重点扒电气运行维护/继电保护与仪表自动化及正式用工口径）** × **#20 厦门钨业 / 厦钨新能（厦门新能源电池正极材料龙头，重点扒工厂设备电气与自动化控制岗并区分不同实体基地）**。"
    },
    {
      "batchId": "day-8",
      "day": 8,
      "date": "2026-11-27",
      "taskType": "new-research",
      "file": "daily-2026-11-27-day-8.md",
      "title": "Day 8 双企实习门槛对比简报：厦门新能安（同安）× 金龙客车（集美）（2026-11-27）",
      "headline": "双企深挖：「厦门新能安（Ampace·同安）」×「金龙客车（大金龙·集美）」",
      "addedCompanies": [
        "xiamen-ampace",
        "kinglong"
      ],
      "updatedCompanies": [],
      "content": "# Day 8 双企实习门槛对比简报：厦门新能安（同安）× 金龙客车（集美）（2026-11-27）\n\n> 本日按 `queue.json` 顺序完成第 15、16 家企业深挖，全库进度推进至 **16 / 20 企（80%）**：**#15 厦门新能安（Ampace · 同安储能与高新动力锂电龙头）** × **#16 金龙客车（大金龙 · 集美省属国有新能源整车骨干）**。  \n> 调研原则：两家企业当前公开渠道均未查到面向 2026/2027 届的统一「大三 8 周暑期夏令营」专项简化简章，故 7 条匹配岗位（新能安 4 岗、金龙 3 岗）均如实标注 `campus-ref`，分别参照官方 2027 届校招简章（厦大管院/厦大嘉庚学院等实测公告）与公开岗位要求折算，不编造任何直链与暑期简章。\n\n---\n\n## 一、今日双企实习门槛与可行性横向对比\n\n| 对比维度 | 厦门新能安（Ampace · 同安） | 金龙客车（大金龙 · 集美） |\n| :--- | :--- | :--- |\n| **企业属性与赛道** | CATL × ATL 合资头部锂电企业（储能、数据中心 UPS/BBU、无人机/电动工具/电摩动力） | 省属国有大型骨干车企（大中型新能源客车、L4 自动驾驶巴士与自主“三电”系统） |\n| **大三暑假 2 个月可行性** | **偏 3 个月+（`need-3m`）**：官网 `ampace.hotjob.cn` 常年开“实习生招聘”，但日常实习偏好每周 3–4 天、连续 3 个月+；大三仅做 8 周需春季直聊协商 | **偏长期/校招轮岗或高校基地（`long-or-senior`）**：主渠道为校招入职「半年车间轮岗实习」及本地高校工程实践基地，少见公开自由网申的 8 周暑期专批 |\n| **JD 来源透明度** | 4 条岗位均标为 `campus-ref`（参照 2027 校招电源&电子/智能制造/「“芯”跃计划」及测试设备社招线索折算） | 3 条岗位均标为 `campus-ref`（参照 2027 校招技术研发/国内及海外售后/工艺与质量简章折算） |\n| **双非/理工本科匹配度** | **高匹配**：虽核心研发偏硕博，但同安「“芯”跃计划」明确面向本科招测试技术、设备技术、工艺与认证储备干部 | **中高匹配（集美主场）**：总部就在集美区金龙路 9 号（紧邻厦门理工），研发/售后/工艺/质量均明确招「电气工程及其自动化」本科生 |\n| **最推荐电气本科岗位** | **测试技术/硬件与系统测试**、**智能设备/厂房运维**、**电气设计（控制柜/线束）**、**PLC/测试上位机联调** | **新能源三电与下线电检测试**、**整车高低压电气设计**、**国内/海外售后服务技术支持** |\n| **拿 Offer / 面试底线** | 电路与模数电、**示波器与万用表实操**、**电气原理图识读**、测试报告、**现场排故**、AutoCAD 与主流 PLC | 电路基础、**电气原理图识读**、**示波器与万用表**、**AutoCAD 制图**、低压配电选型、售后排故与沟通抗压 |\n| **最容易拉分的加分项** | 充放电与环境可靠性设备、AS9100/安规认证、**C#/Python 测试上位机**、Modbus/CAN 通信、MSA/8D | **车载 CAN（J1939/UDS）通信**、**8D 质量分析工具**、BMS/三电高压互锁概念、外语读写（海外售后岗） |\n| **工作环境与倒班真相** | 实验室常白班为主；「设备技术/厂房运维」随产线节奏存在车间作业及倒班可能；涉高压锂电测试安规极严 | 研发/工艺岗常白班，但校招入职含半年车间轮岗；「国内/海外售后」工作地点为全国/驻外，出差强度极高 |\n| **食宿与薪酬机制** | 第三方日常实习线索约 **100–200 元/天**（待核实）；同安本科「芯跃计划」校招 **7,000–9,000 元/月**，配**免费公寓式单人宿舍**、自助食堂与班车 | 短期实习日薪未公开（待核实）；官方校招全员配**免费精装集体宿舍、免费工作餐、免费通勤班车**、六险一金与企业年金 |\n\n---\n\n## 二、全库 16 家企业最新聚合洞察（80% 进度里程碑）\n\n1. **8 周暑期真实适配分布（16 企全景）**：\n   - 当前 **16 / 20** 企中：**明确支持暑期 8 周（`fit-8w`）5 家**（科华、ABB、海辰、宏发、天马）、**4 周短项目（`short-4w`）1 家**（联芯）、**需 3 个月+（`need-3m`）3 家**（施耐德、盈趣科技、厦门新能安）、**须协商（`negotiable`）2 家**（南方路机、铁拓机械）、**长期/顶岗及春秋招为主（`long-or-senior`）5 家**（法拉、三安、士兰、九牧、金龙客车）。\n   - **同安储能双强对照**：**海辰储能**（`fit-8w` + `spring-main`）更适合大三暑期 8 周直接突围答辩转正；**厦门新能安**（`need-3m` + `rolling`）虽然对连续实习时长要求更长，但其「“芯”跃计划」本科通道与单人公寓配套同样极具吸引力，春季可同步双线投递对比。\n2. **「拿实习 Offer 底线」技能榜（16 企 49 条岗位：真实实习 JD 19 · 校招折算 30）最新变化**：\n   - **三大 100% 全覆盖技能稳居榜首**：`电气原理图识读`（16/16，100%，必备 16 企 / 岗位提及 40 次）、`低压配电与元器件选型`（16/16，100%，必备 16 企）、`技术文档与测试报告编写`（16/16，100%，必备 13 企 / 仅加分 3 企）。\n   - **第二梯队升至 94%（15/16 企）**：`电路与模数电基础`（必备 15 企）、`现场故障诊断与排故思维`（必备 15 企）、`AutoCAD / EPLAN 电气制图`（必备 8 企 / 仅加分 7 企，且在「电气设计」15 企中保持 100% 覆盖）。\n   - **仪器测试与通信协议明显走强**：`示波器与万用表实操` 随着新能安、金龙入库升至 **12/16（75%）**，并在「产品测试」12 家企业中维持 **12/12（100%）全必备**；`主流 PLC 编程` 升至 **13/16（81%）**（在「PLC 调试」5 企中 5/5 必考且 `HMI 触摸屏与组态软件` 5/5 覆盖）；`Modbus / CAN / RS485 通信` 升至 **7/16（44%）**（涵盖储能 BMS/PCS 与新能源客车三电 CAN 总线）。\n3. **明日队列预告**：**#17 建霖家居（智能制造 · 厦门集美上市制造企业，重点扒自动化设备电气与测试工程岗）** × **#18 冠捷显示科技（厦门翔安大型电子制造厂，重点扒测试工程与产线自动化设备岗）**。"
    },
    {
      "batchId": "day-7",
      "day": 7,
      "date": "2026-11-26",
      "taskType": "new-research",
      "file": "daily-2026-11-26-day-7.md",
      "title": "Day 7 双企实习门槛对比简报：铁拓机械（泉州洛江）× 盈趣科技（厦门海沧）（2026-11-26）",
      "headline": "双企深挖：「铁拓机械（泉州洛江）」×「盈趣科技（厦门海沧）」",
      "addedCompanies": [
        "ttm-quanzhou",
        "intretech"
      ],
      "updatedCompanies": [],
      "content": "# Day 7 双企实习门槛对比简报：铁拓机械（泉州洛江）× 盈趣科技（厦门海沧）（2026-11-26）\n\n> 本日按 `queue.json` 顺序完成第 13、14 家企业深挖，全库进度推进至 **14 / 20 企（70%）**：**#13 铁拓机械（泉州洛江·北交所上市筑养路智能装备厂）** × **#14 盈趣科技（厦门海沧·UDM 智能制造与 ITTS 自动化测试大户）**。  \n> 调研原则：两家企业均未发布统一独立的「大三 8 周暑期夏令营」专项网申简章，故 6 条匹配岗位均如实标注 `campus-ref`（分别参照铁拓机械研发三部/客服部公开岗位职责与仰恩大学 2026-11 访企拓岗实录，以及盈趣科技硬件测试/自动化电控与厦门理工合作通道资料折算）。\n\n---\n\n## 一、今日双企实习门槛与可行性横向对比\n\n| 对比维度 | 铁拓机械（泉州洛江） | 盈趣科技（厦门海沧） |\n| :--- | :--- | :--- |\n| **企业属性与赛道** | 北交所上市民企（BJ 873706/920706，国家级制造业单项冠军/小巨人） | A 股上市民企（SZ 002925，国家级智能制造标杆 / UDM 消费电子与汽车电子） |\n| **大三暑假 2 个月可行性** | **须协商（`negotiable`）**：无独立 8 周暑期网申，依托高校实践教学基地与官网邮箱直投（`tietuo@fjttm.com`），需春季直联 HR 协商 | **偏 3 个月+（`need-3m`）**：有日常实习渠道但多倾向每周 4–5 天、连续 3–6 个月；大三仅做 8 周需借**厦门理工实践教学基地**或 HR 直聊协商 |\n| **JD 来源透明度** | 3 条岗位均标为 `campus-ref`（参照官网研发三部电气/客服部售后职责与仰恩访企实录折算） | 3 条岗位均标为 `campus-ref`（参照海沧硬件测试 EVT/DVT、ITTS 自动化测试及厦门攸信电控职责折算） |\n| **双非工科匹配度** | **高匹配**：与南方路机同在洛江，看重踏实工程能力，对福建应用型工科生极接地气 | **高匹配（主场优势）**：厦门理工「实践教学基地 + 双百计划」合作企业，2026 年 11 月刚进校光电学院 2027 届双选会 |\n| **最推荐电气本科岗位** | **研发三部电气工程师（电气设计）**、**PLC/HMI 联调实习**、售后调试（需接受高频出差） | **硬件测试工程师（产品测试）**、**自动化项目助理/电控调试（PLC+上位机）**、电气/硬件助理 |\n| **拿 Offer / 面试底线** | 电气原理图识读、**AutoCAD 制图**、低压配电选型、**PLC + HMI 逻辑**、故障排查与服务日志 | 电路与模数电基础、**示波器与万用表实操**、电气原理图识读、**PLC + 上位机（C#/LabVIEW）**、测试报告 |\n| **最容易拉分的加分项** | **SolidWorks/Inventor 三维识图**（官网点名）、变频器/称重仪表通信、英文手册阅读（海外售后） | **安规/EMC 基础**、**C 语言/Python/C# 测试脚本**（对接 ITTS 系统）、AD/PCB 基础 |\n| **工作环境与倒班真相** | 无流水线两班倒；研发岗参考周末双休，厂内装配调试及售后现场需配合项目节点 | 无半导体厂 12 小时两班倒，以常白班为主；试产爬坡与设备交付期会有阶段性加班 |\n| **食宿与薪酬机制** | 实习日薪未见公开披露（待核实）；同级校招本科月薪参考 4.5K–8K，配职工食堂、宿舍支持及篮球场/健身房 | 公开日常实习参考 **150–200 元/天**（技术岗面议）；海沧园区**免费工作餐**、运动馆/咖啡厅，符合条件协调宿舍与六险一金 |\n\n---\n\n## 二、全库 14 家企业最新聚合洞察（70% 进度里程碑）\n\n1. **8 周暑期真实适配分布（14 企全景）**：\n   - 当前 **14 / 20** 企中：**明确支持暑期 8 周（`fit-8w`）5 家**（科华、ABB、海辰、宏发、天马）、**4 周短项目（`short-4w`）1 家**（联芯）、**需 3 个月+（`need-3m`）2 家**（施耐德、盈趣科技）、**须协商（`negotiable`）2 家**（南方路机、铁拓机械）、**长期/顶岗及春秋招为主（`long-or-senior`）4 家**（法拉、三安、士兰、九牧）。\n   - **今日策略收获**：泉州洛江形成 **南方路机 × 铁拓机械**「成套装备 PLC/HMI 联调双样本」，两家均适合 2027 年 3–4 月主动邮件/直联协商暑期坑位；厦门海沧新增 **盈趣科技**，虽因日常实习偏 3–6 个月落入 `need-3m`，但凭借厦门理工“实践教学基地 + 双百计划”校友基础，通过校企渠道把 8 周谈成“暑期全勤+秋季衔接”的成功率明显高于普通外部校招。\n2. **「拿实习 Offer 底线」技能榜（14 企 42 条岗位：真实实习 JD 19 · 校招折算 23）最新变化**：\n   - **三大 100% 覆盖技能继续领跑**：`电气原理图识读`（14/14，100%，必备 14 企 / 岗位提及 34 次）、`低压配电与元器件选型`（14/14，100%，必备 14 企）、`技术文档与测试报告编写`（14/14，100%，必备 11 企 / 加分 3 企）。\n   - **第二梯队升至 93%（13/14 企）**：`电路与模数电基础`（必备 13 企）、`现场故障诊断与排故思维`（必备 13 企）与 `AutoCAD / EPLAN 电气制图`（必备 6 企 / 仅加分 7 企）。\n   - **PLC 升至 86%（12/14 企）且「PLC 调试」达 4 企样本**：`PLC 控制与自动化调试实习生` 聚齐 **南方路机 × 九牧集团 × 铁拓机械 × 盈趣科技** 4 家样本，`主流 PLC 编程`、`电气原理图识读`、`现场故障诊断` 均 **4/4 必备**，`HMI 触摸屏与组态软件` 达 **4/4（100%）**；`示波器与万用表实操` 也随盈趣入库升至 **10/14（71%）**（在产品测试岗 10/10 全必考）。\n3. **明日队列预告**：**#15 厦门新能安（Ampace · 宁德时代与 ATL 合资储能/小动力电池企业，重点扒测试/设备/自动化岗）** × **#16 金龙客车（厦门集美 · 新能源整车三电测试与整车电气/售后技术支持）**。"
    },
    {
      "batchId": "day-6",
      "day": 6,
      "date": "2026-11-25",
      "taskType": "new-research",
      "file": "daily-2026-11-25-day-6.md",
      "title": "Day 6 双企实习门槛对比简报：士兰集科/士兰明镓（厦门）× 九牧集团·智能工厂（泉州）（2026-11-25）",
      "headline": "双企深挖：「士兰集科 / 士兰明镓（海沧）」×「九牧集团·智能工厂（南安）」",
      "addedCompanies": [
        "silan-xiamen",
        "jomoo"
      ],
      "updatedCompanies": [],
      "content": "# Day 6 双企实习门槛对比简报：士兰集科/士兰明镓（厦门）× 九牧集团·智能工厂（泉州）（2026-11-25）\n\n> 本日按 `queue.json` 顺序完成第 11、12 家企业深挖，全库进度推进至 **12 / 20 企**：**#11 士兰集科 / 士兰明镓（厦门海沧·功率半导体与第三代半导体晶圆制造）** × **#12 九牧集团·智能工厂（泉州南安·5G 智能灯塔工厂与黑灯工厂）**。  \n> 调研原则：严格区分真实实习 JD 与校招折算——士兰明镓已公开 `生产实习生` 真实简章（`real-intern-jd`，明确 12 小时白夜两班倒），测试与厂务标为 `campus-ref`；九牧暂未见大三独立 8 周暑期统招，3 条岗位均参照国家大学生就业服务平台「电气设计百川生」及春/秋招简章如实标注 `campus-ref`。\n\n---\n\n## 一、今日双企实习门槛与可行性横向对比\n\n| 对比维度 | 士兰集科 / 士兰明镓（厦门海沧） | 九牧集团·智能工厂（泉州南安） |\n| :--- | :--- | :--- |\n| **企业属性与赛道** | A 股上市 IDM 半导体大厂子公司（SH 600460，12 吋功率/MEMS + 化合物/8 吋 SiC 线） | 全球卫浴与数智制造领军民企（5G 智能灯塔工厂 / 绿色黑灯工厂标杆） |\n| **大三暑假 2 个月可行性** | **较少大三 8 周研发暑期夏令营**（以春秋校招 + 12 小时两班倒「生产实习生」及毕业前留用为主；`long-or-senior`） | **较少大三 8 周暑期统招**（以「百川计划」春秋招 + 合作院校订单班为主，需春季主动对接 HR 或走内推；`long-or-senior`） |\n| **JD 来源透明度** | `fab-equip` 含真实 `生产实习生` JD（`real-intern-jd`）+ 校招设备工程师对照；测试与厂务 `campus-ref` | 3 条岗位均标为 `campus-ref`（参照 NCSS「电气设计百川生」与「生产技术·电气/自动化」校招折算） |\n| **双非工科匹配度** | **中高匹配**：校招本科设备（80人）+ 测试设备（8人）明确招电气/自动化/测控，但投递需附成绩单与四六级 | **中高匹配**：泉州南安智能工厂明确招本科电气/自动化，CAD 与 PLC 基础是核心硬通货 |\n| **最推荐电气本科岗位** | 校招重点冲「设备工程师」「测试设备工程师」「厂务电气」；谨慎评估「生产实习生」班制 | **「电气设计百川生」**、**「生产技术（电气/自动化方向·PLC 调试）」**、自动化设备运维 |\n| **拿 Offer / 面试底线** | 电路与模数电基础、电气原理图识读、PM/SOP 意识、**成绩单 + 英语四六级**、接受无尘服与轮班 | **电气原理图识读 + AutoCAD/EPLAN + 低压配电选型**、现场故障诊断、**PLC 基础（官方明确优先）** |\n| **最容易拉分的加分项** | PLC 控制逻辑、ATE/示波器测试与 C 脚本（测试岗）、高低压/UPS 继保（厂务岗） | **西门子 S7-1200/1500 PLC 实操**、变频器/伺服调试、HMI 组态与 Modbus/Profinet 通信 |\n| **工作环境与倒班真相** | 生产实习生明确 **8:00–20:00 / 20:00–8:00 两班倒、月休 4–6 天**且穿无尘服；设备岗多涉轮班/On-call | 自动化与电气设计岗偏白班为主，产线技改/设备联调或突发异常需深入车间现场加班 |\n| **食宿与薪酬机制** | 实习参考 3,000–6,000 元/月；校招本科设备岗 9.5K–10.5K/月；配免费 2–3 人间独卫空调宿舍与餐补 | NCSS「电气设计百川生」本科校招 6.5–7.5K/月；南安工厂配本科标双公寓及**南安—泉州—厦门周末免费班车** |\n\n---\n\n## 二、全库 12 家企业最新聚合洞察（60% 进度里程碑）\n\n1. **8 周暑期真实适配分布（12 企格局进一步清晰）**：\n   - 当前 **12 / 20** 企中：**明确支持暑期 8 周（`fit-8w`）5 家**、**4 周短项目（`short-4w`）1 家**（联芯）、**需 3 个月+（`need-3m`）1 家**（施耐德）、**须协商（`negotiable`）1 家**（南方路机）、**长期/顶岗及春秋招为主（`long-or-senior`）4 家**（法拉、三安、士兰、九牧）。\n   - **关键提醒**：半导体制造（三安、士兰）与本地大制造基地（法拉、九牧）往往**不办大规模大三 2 个月研发夏令营**；士兰明镓在本地高校发布的真实实习简章属于 **12 小时两班倒产线「生产实习生」**，大三同学若瞄准工程师级发展，应优先把精力放在 **8 周/4 周可转正窗口**（科华、海辰、ABB、宏发、天马、联芯），同时为大四秋招（士兰 9.5K–10.5K 本科设备岗 / 九牧电气设计百川生）提前补齐成绩单、四六级与 PLC/CAD 技能树。\n2. **「PLC 调试」补齐泉州第二样本，「拿实习 Offer 底线」技能榜（12 企 36 条岗位）最新变化**：\n   - **三大 100% 必考底线继续领跑**：`电气原理图识读`（12/12，100%，岗位提及 28 次）、`低压配电与元器件选型`（12/12，100%）、`技术文档与测试报告编写`（12/12，100%）。\n   - **第二梯队 92% 覆盖（11/12 企）**：`电路与模数电基础`（必备 11 企）、`现场故障诊断与排故思维`（必备 11 企）与 `AutoCAD / EPLAN 电气制图`（必备 4 企 / 加分 7 企）。\n   - **PLC 权重跃升至 83%（10/12 企）**：随着**九牧集团**补齐泉州智能工厂样本，`PLC 控制与自动化调试实习生` 形成 **南方路机 × 九牧集团** 双样本，`主流 PLC 编程（西门子/三菱等）` 与 `变频器与电机调试`、`HMI 触摸屏与组态软件` 在该岗位均达 **2/2（100%）**；九牧 NCSS 真实校招 JD 也明确把 **「掌握 CAD、PLC 基础者优先」** 写入电气设计岗要求。\n3. **明日队列预告**：**#13 铁拓机械（泉州洛江·北交所上市筑养路装备厂，对比南方路机与九牧看厂内联调与电控要求）** × **#14 盈趣科技（厦门海沧·智能制造与电子产品测试大户，补充海沧测试与自动化样本）**。"
    },
    {
      "batchId": "day-5",
      "day": 5,
      "date": "2026-11-24",
      "taskType": "new-research",
      "file": "daily-2026-11-24.md",
      "title": "Day 5 双企实习门槛对比简报：三安光电（厦门/泉州）× 联芯集成电路（厦门）（2026-11-24）",
      "headline": "双企深挖：「三安光电（厦门/泉州）」×「联芯集成电路（翔安 12 寸晶圆厂）」",
      "addedCompanies": [
        "sanan-opto",
        "uscxm"
      ],
      "updatedCompanies": [],
      "content": "# Day 5 双企实习门槛对比简报：三安光电（厦门/泉州）× 联芯集成电路（厦门）（2026-11-24）\n\n> 本日按 `queue.json` 顺序完成第 9、10 家企业深挖，全库进度正式过半（**10 / 20 企**）：**#9 三安光电（厦门/泉州双基地·光电与化合物半导体芯片）** × **#10 联芯集成电路（厦门翔安·台资背景 12 寸晶圆代工大厂）**。  \n> 调研原则：严格区分真实实习 JD 与校招折算——联芯设有官方「暑期实习生项目暨校招提前批」，设备岗标为 `real-intern-jd`、厂务电力细则标为 `campus-ref`；三安光电暂无成规模大三独立暑期专项网申，3 条岗位均已如实标注 `campus-ref`，不编造暑期日薪。\n\n---\n\n## 一、今日双企实习门槛与可行性横向对比\n\n| 对比维度 | 三安光电（厦门 / 泉州南安） | 联芯集成电路（厦门翔安） |\n| :--- | :--- | :--- |\n| **企业属性与赛道** | A 股上市民企（SH 600703），全球 LED 龙头及 SiC/GaN 化合物半导体平台 | 台资/外资 12 寸晶圆代工大厂（UMC 联华电子全资子公司） |\n| **大三暑假 2 个月可行性** | **较少独立大三暑期网申**（以日常/毕业顶岗见习及 7–8 月秋招提前批为主；大三暑期需春季联系 HR 协商） | **支持暑期专项实习**（每年 5 月启动投递，7 月下旬–8 月下旬约 **4 周**；若需满 2 个月可在面试时协商衔接日常实习） |\n| **JD 来源透明度** | 3 条岗位均标为 `campus-ref`（参照校招设备/厂务/测试及技术员见习折算） | 设备岗 `real-intern-jd` + 厂务电力 `campus-ref`（厂务细则参照校招 Facilities 折算） |\n| **双非工科匹配度** | **中高匹配**：跨厦泉两地招收大量工科本科，但产线技术员/工程师层级分化明显 | **高匹配（极度友好）**：12 寸晶圆厂重设备与厂务运维，双非工科本科生只要踏实抗压、专业对口录取率很高 |\n| **最推荐电气本科岗位** | 厂务电气/动力岗（强电对口）、半导体设备工程岗、芯片电性测试岗 | **设备工程师实习生（EE·暑期提前批）**、**厂务电力/电气工程师（Facilities）** |\n| **拿实习 Offer 底线** | 电路与模数电基础、电气原理图识读、PM/SOP 意识、低压配电常识、**接受洁净室与轮班/On-call** | 电路与电气原理图识读、PM/SOP 安全红线、**英语界面/SOP 阅读与性格测评**、明确接受无尘服与未来倒班 |\n| **最容易拉分的加分项** | 高低压开关柜/UPS 继保（厂务）、PLC 控制逻辑（设备）、数据处理脚本（测试） | 高低压双电源/UPS 继保（厂务）、PLC/气动真空基础（设备）、**英文自我介绍与抗压稳定性表达** |\n| **工作环境与倒班真相** | 技术员多两班倒/四班三运转；工程师长白班为主但需轮流值班或 On-call；均需进无尘室 | 暑期 4 周以跟白班导师为主；**转正后一线 EE 前期大概率倒班（做二休二/四班两运转）或 On-call** |\n| **食宿与转正机制** | 见习阶段约 5,000–6,000 元/月；泉州提供免费 4 人间公寓、餐补约 14 元/天、夜班津贴约 24 元/晚 | 官方暑期提供「丰厚津贴」+ 优秀直拿 **「秋招直通卡」**；配空调独卫宿舍、餐补与免费班车 |\n\n---\n\n## 二、全库 10 家企业进度过半后的关键变化\n\n1. **半导体/面板 3 企齐聚（天马 × 三安 × 联芯），「厂务电气」与「产线设备」成为电气本科在厦泉的第三大主战场**：\n   - 相比科华/施耐德/ABB 的研发测试与设计岗，晶圆厂与面板厂对**双非工科本科生门槛更友好、校招容量更大**；\n   - 其中**联芯集成电路**每年 5 月左右通过 `Jobs@uscxm.com` 启动的暑期实习暨提前批（邮件标题格式：`暑期实习+学校+科系+年级+姓名`），虽官方默认 4 周，但带**「秋招直通卡」**，是明年春季最值得重点抢投的靶标之一。\n2. **「拿实习 Offer 底线」技能榜（10 企 30 条岗位）新变化**：\n   - **三巨头 100% 全覆盖**：`电气原理图识读`（10/10，必备 23 次）、`低压配电与元器件选型`（10/10，必备 10 次）、`技术文档与测试报告编写`（10/10，必备 9 次）；\n   - `设备点检保养（PM）与 OEE 改善` 升至 **8/10 企（80%）**、`英语读写与技术交流` 升至 **7/10 企（70%）**——外企/台资晶圆厂（ABB、施耐德、天马、联芯）普遍把英文 SOP/界面阅读作为硬性筛选环节；\n   - **高低压供配电常识**（`中低压开关柜一次/二次回路与继保` 达 **5/10 企**）在半导体厂务（天马、三安、联芯）和配电外企（ABB、施耐德）形成交叉复用，大三学好供配电与继保一举两得。\n3. **明日中午队列预告**：**#11 士兰集科 / 士兰明镓（厦门海沧·功率半导体晶圆制造，对比联芯与三安看化合物/功率晶圆厂差异）** × **#12 盈趣科技（厦门海沧·智能制造与电子产品测试大户）**。"
    },
    {
      "batchId": "day-4",
      "day": 4,
      "date": "2026-11-23",
      "taskType": "new-research",
      "file": "daily-2026-11-23.md",
      "title": "Day 4 双企实习门槛对比简报：法拉电子 × 天马微电子（厦门）（2026-11-23）",
      "headline": "双企深挖：「法拉电子（海沧）」×「天马微电子（翔安）」",
      "addedCompanies": [
        "fara-electronics",
        "tianma-xiamen"
      ],
      "updatedCompanies": [],
      "content": "# Day 4 双企实习门槛对比简报：法拉电子 × 天马微电子（厦门）（2026-11-23）\n\n> 本日按 `queue.json` 顺序完成第 7、8 家企业深挖：**#7 法拉电子（厦门海沧·薄膜电容龙头）** × **#8 天马微电子（厦门翔安·央企控股显示面板大厂）**，正式切入「半导体/光电与精密制造」赛道。  \n> 调研原则：严格核验 2025/2026 公开实习生招聘信息；法拉电子因未设成规模独立暑期实习网申，所有岗位均已如实标注 `campus-ref`（参照校招初级岗折算），不编造实习日薪或虚构实习 JD。\n\n---\n\n## 一、今日双企实习门槛与可行性横向对比\n\n| 对比维度 | 法拉电子（厦门海沧） | 天马微电子（厦门翔安） |\n| :--- | :--- | :--- |\n| **企业属性与赛道** | A 股上市民企（SH 600563），全球薄膜电容龙头（电力电子/储能上游） | 央企中航工业旗下（SZ 000050），翔安大型面板产线（光电/半导体制造） |\n| **大三暑假 2 个月可行性** | **较少独立暑期网申**（多为大四毕业前顶岗/见习转正；大三暑期需春季发简历至 `farahr@faratronic.com.cn` 或双选会直联 HR 协商） | **支持暑假约 2 个月（7–8 月）**（3–5 月春招及暑期专项网申，4–6 月面试）；日常/顶岗多要求 3～6 个月 |\n| **JD 来源透明度** | 3 条岗位均标注 `campus-ref`（参照官网设备/工艺质量初级岗折算） | 3 条岗位均为 `real-intern-jd`（参考 2025/2026 暑期/日常实习公开要求） |\n| **最推荐电气本科岗位** | 产线设备维护/自动化岗、电气技改岗、薄膜电容电性能测试岗 | **厂务电气实习生（Facility，强电最对口）**、设备工程实习生、显示电测实习生 |\n| **拿实习 Offer 底线** | 电路与电容基础、电气原理图识读、示波器/万用表实操、设备点检（PM）与产线排故意愿 | 电路与供配电基础、电气原理图识读、设备 PM 与安全（LOTO）意识、**无色盲色弱（体检必查）**、AI 面试过关 |\n| **最容易拉分的加分项** | **官网明确点名：PLC（梯形图/ST）与上位机（C#/LabVIEW）优先** | 中低压高低压开关柜/继保（厂务岗）、PLC 逻辑（设备岗）、简短英文自我介绍（AI 面试） |\n| **工作环境与倒班真相** | 工艺/质量实验室常白班为主；部分分厂设备岗涉及跟班/倒班 | **产线设备与电测多需穿无尘服进洁净室 + 白夜班两班倒**；厂务电气工程岗偏白班、运行值班岗需轮班 |\n| **食宿与转正机制** | 1 对 1 导师制；免费两人间宿舍 + 免费三餐 + 班车（毕业顶岗税后约 4,000+ 元/月） | T-Plan 导师制 + 暑期答辩 **Offer 直通车**；配宿舍/餐补/班车/夜班津贴，转正六险一金 |\n\n---\n\n## 二、全库 8 家企业累计后的关键规律更新\n\n1. **大三暑期 2 个月实操路径分化更清晰（8 家中 7 家明确支持暑期，1 家需直联协商）**：\n   - **可直接走公开暑期网申（明年 3–5 月集中投）**：科华数据、ABB 厦门、海辰储能、宏发股份、施耐德电气（偏 6–9 月）、**天马微电子（厦门）**；\n   - **较少办独立暑期网申、必须春季直联 HR / 校内双选会主动开口问**：南方路机（泉州）、**法拉电子（海沧）**。\n2. **「拿实习 Offer 底线」技能榜进一步巩固（8 企 25 条岗位）**：\n   - `电气原理图识读` 保持 **8/8 企 100% 覆盖**，依然是电气本科生投实习的第一刚需；\n   - `电路与模数电基础` 升至 **7/8 企**（法拉、天马全部门均列为底线）；\n   - `技术文档与测试报告编写` 保持 **8/8 企 100% 覆盖**；\n   - `示波器与万用表实操`（7/8 企）和 `现场故障诊断与排故思维`（7/8 企）成为测试与设备两大主线的共同底座；\n   - `设备点检保养（PM）与 OEE 改善` 覆盖率跃升至 **6/8 企（75%）**——切入制造/面板/半导体赛道后，懂一点 **PM 点检、SOP 规范、LOTO 上锁挂牌安全规程** 明显提升了设备与厂务岗面试通过率。\n3. **明日中午队列预告**：**#9 三安光电（厦门/泉州跨双基地·光电芯片设备与厂务动力）** × **#10 联芯集成电路（厦门翔安晶圆厂·半导体设备与厂务电力）**，将横向对比光电芯片厂 vs 12 寸晶圆代工厂对双非电气本科生的门槛差异。"
    },
    {
      "batchId": "day-3",
      "day": 3,
      "date": "2026-11-22",
      "taskType": "new-research",
      "file": "daily-2026-11-22-batch3-intern.md",
      "title": "纯实习生版升级 + 新增双企简报：宏发股份 × 施耐德电气（厦门）（2026-11-22）",
      "headline": "按实习视角新增双企：「宏发股份（集美/海沧）」×「施耐德电气（翔安）」",
      "addedCompanies": [
        "hongfa",
        "schneider-xiamen"
      ],
      "updatedCompanies": [],
      "content": "# 纯实习生版升级 + 新增双企简报：宏发股份 × 施耐德电气（厦门）（2026-11-22）\n\n> 本次完成两项关键动作：\n> 1. **全库 100% 切换为“本科实习生视角”**（参考 2025–2026 真实实习招聘），对前 4 家（科华、南方路机、ABB、海辰）全部回炉核验实习时长、每周天数、暑假 2 个月可行性、转正政策与 JD 来源透明度；\n> 2. **新增 #5 宏发股份（厦门）与 #6 施耐德电气（厦门）**，全库已达 **6 / 20 家企业、19 条实习岗位（其中 15 条基于真实实习生 JD）**。\n\n---\n\n## 一、新增双企实习门槛横向对比\n\n| 对比维度 | 宏发股份（厦门集美 / 海沧） | 施耐德电气（厦门翔安开关设备） |\n| :--- | :--- | :--- |\n| **暑期可行性与时长** | **支持暑假 1.5～3 个月（7–8 月）**；日常 3 个月+，每周 3–5 天 | **暑期项目约 3 个月（6–9 月，需看期末周衔接）**；日常 3～6 个月，每周 3–5 天 |\n| **最推荐大三本科实习岗** | 电气测试/可靠性试验实习生、自动化产线电气设计实习生、TPM 设备实习生 | 开关柜/UPS 出厂电气测试实习生、过程质量实习生、商业/技术支持实习生 |\n| **拿实习 Offer 底线** | 电路与磁路基础、示波器/万用表、电气原理图识读、AutoCAD 基础、踏实动手意愿 | 电路基础、电气原理图识读、万用表测试、**英文读写（SOP/图纸/界面）**、细节文档闭环 |\n| **最容易拉分的加分项** | 三菱/西门子 PLC 基础、SolidWorks 机械看图、自动化测试脚本 | **8D / RCA 根因分析**、Lean 精益改善常识、1 分钟英文自我介绍、STAR 项目复盘 |\n| **实习食宿与氛围特色** | 离厦门理工极近，**常包免费工作餐 + 4 人间公寓宿舍 + 班车**，务实制造文化 | 老牌 500 强外企，**Work-Life Balance 口碑极佳**，Intern-to-Fulltime 转正机制成熟 |\n\n---\n\n## 二、6 家企业滚动汇总后的“大三投 2027 暑期实习”最清晰结论\n\n1. **6 家企业全部支持大三暑期实习（2～3 个月）且均带转正通道**，但投递方式有别：\n   - **有标准春季网申/暑期项目（明年 3–5 月盯官网）**：科华数据、ABB 厦门、海辰储能、宏发股份、施耐德电气；\n   - **需主动直联 HR / 校内宣讲**：南方路机（泉州）。\n2. **大三上末～寒假最值得优先补齐的 Top 5「拿实习 Offer 底线」技能**（不再被正式员工高门槛吓到）：\n   - `电气原理图识读`（6/6 企 100% 覆盖）\n   - `电路与模数电基础`（5/6 企）\n   - `示波器与万用表实操`（4/6 企，测试岗必问示波器测纹波/继电器弹跳）\n   - `AutoCAD / EPLAN 电气制图`（5/6 企，设计/设备岗核心敲门砖）\n   - `英语读写与 1 分钟英文自我介绍`（4/6 企，冲击 ABB/施耐德外企的必备通行证）\n3. **明日中午 12:00 定时任务预告**：**#7 法拉电子（厦门·薄膜电容龙头）** × **#8 天马微电子（厦门翔安·面板设备工程大户）**。"
    },
    {
      "batchId": "day-2",
      "day": 2,
      "date": "2026-11-22",
      "taskType": "new-research",
      "file": "daily-2026-11-22-test-run.md",
      "title": "每日自动化试运行简报：ABB 厦门工业中心 × 海辰储能（2026-11-22）",
      "headline": "升级「2027 暑期/日常实习生专用雷达」（参考 2025–2026 实习信息复核前 4 企）",
      "addedCompanies": [
        "abb-xiamen",
        "hithium"
      ],
      "updatedCompanies": [],
      "content": "# 每日自动化试运行简报：ABB 厦门工业中心 × 海辰储能（2026-11-22）\n\n> 本次为定时任务 **「厦泉电气企业每日深挖雷达」** 首次权限校准试运行，新增 **#3 ABB（厦门工业中心）** 与 **#4 海辰储能（厦门同安）**，全库已覆盖 **4 / 20 家企业、12 条真实岗位、全部 5/5 探索方向**。\n\n---\n\n## 一、新增双企核心画像对比\n\n| 维度 | ABB（厦门工业中心·翔安） | 海辰储能（厦门·同安） |\n| :--- | :--- | :--- |\n| **企业性质与主线** | 顶尖跨国电气外企（中低压开关柜 MNS/UniGear、断路器、互感器） | 储能独角兽灯塔工厂（电芯、模组、液冷储能系统 BMS/PCS/EMS） |\n| **匹配你的探索岗位** | **设备电气（开关柜一次/二次）**、**设备维护（工厂）**、**海外技术/销售支持** | **电气设计**、**设备工程师（产线）**、**实验室测试**、**储能技术支持（AE）** |\n| **最鲜明的硬门槛** | **英语（口语/手册/邮件）** + **EPLAN 规范制图** + **IEC/GB 开关柜继保标准** | 制造设备岗看 **PM/OEE/PLC/机械识图 + 接受两班倒**；测试岗看 **CNAS/TUV 规范与数据严谨度** |\n| **实习与转正通道** | 日常实习（Intern）转正通道清晰；Power U / E Next 系统培训生 | **明确鼓励提前 3 个月以上实习，优异者可直通转正并抵扣试用期** |\n| **倒班与出差提醒** | 项目/工程无倒班；售后方向需海内外出差 | 制造设备岗通常需配合 24 小时产线**两班倒/白夜班**；研发与测试岗无倒班但节奏较快；AE 高频出差 |\n\n---\n\n## 二、4 家企业（科华 + 南方路机 + ABB + 海辰）滚动统计出的核心变化\n\n1. **五大岗位已全部破零（5/5 全覆盖）**：ABB 工厂维护与海辰同安产线设备首次补齐了「设备工程师」板块，让你一眼看清“工厂设备岗（PM/OEE/机械气动/倒班）”与“研发电气设计/硬件测试（坐班/电路拓扑/画图测试）”的本质分界。\n2. **全库 100%（4/4 家）共同点**：\n   - `电气原理图识读`、`低压配电与元器件选型`、`现场故障诊断与排故思维`、`技术文档与测试报告编写`、`客户沟通与现场抗压`。\n3. **快速攀升至 75%（3/4 家）的硬技能分水岭**：\n   - `AutoCAD / EPLAN 电气制图`（南方路机 + ABB + 海辰）\n   - `主流 PLC 编程（西门子/三菱等）`（南方路机 + ABB + 海辰）\n   - `英语读写与技术交流`（科华海外 + ABB 硬门槛 + 海辰海外 AE）\n4. **下一批预告（明日中午 12:00 自动队列）**：**#5 宏发股份（厦门·全球继电器龙头）** × **#6 施耐德电气（厦门·外企配电对比 ABB）**。"
    },
    {
      "batchId": "day-1",
      "day": 1,
      "date": "2026-11-22",
      "taskType": "new-research",
      "file": "daily-2026-11-22.md",
      "title": "Day 1 深度调研与双企对撞简报（2026-11-22）",
      "headline": "雷达建站首发：厦门「科华数据」× 泉州「南方路机」",
      "addedCompanies": [
        "kehua-data",
        "nflg"
      ],
      "updatedCompanies": [],
      "content": "# Day 1 深度调研与双企对撞简报（2026-11-22）\n\n> 本日深挖企业：**科华数据（厦门）** × **南方路机（泉州）**  \n> 调研方式：公开官网校招信息、高校就业网简章、公开岗位 JD 与面经交叉核验（所有未披露项均明确标注“待核实”，不虚构数据）。\n\n---\n\n## 一、核心看点：两家本地龙头直接划出“两条清晰的技能路线”\n\n第一天故意挑了**厦门电力电子龙头（科华数据）**和**泉州高端装备龙头（南方路机）**同台对比，差异一眼就看得清清楚楚：\n\n| 对比维度 | 科华数据（厦门） | 南方路机（泉州） |\n| :--- | :--- | :--- |\n| **核心赛道** | 电力电子：UPS、储能变流器 PCS、光伏逆变器、充电桩 | 高端装备：沥青/混凝土搅拌站、机制砂与固废成套产线 |\n| **最对口你的岗位** | **电气产品测试（硬件测试）**、**技术支持 / FAE** | **设备电气设计（智控）**、**PLC 调试**、**售后技术支持** |\n| **核心硬技能栈** | 示波器（纹波测试）、功率分析仪/电子负载、模数电、Buck/Boost/逆变拓扑、安规/EMC、Modbus/CAN | AutoCAD/EPLAN 电气制图、西门子 S7-1200/1500 等 PLC、HMI 触摸屏组态、变频器与电机调试、控制柜 BOM 选型 |\n| **与你当前大三课程匹配度** | **极高**：已学的电力电子、电路、电机学直接就能上手准备测试岗 | **半匹配（需补课）**：电路与电机基础通用，但需寒假/大三下重点补 AutoCAD/EPLAN 与西门子 PLC |\n| **出差与倒班常态** | 无产线倒班；硬件测试极少出差，技术支持/FAE 高频国内/海外出差 | 无产线倒班；智控研发坐班为主偶尔出差，PLC 现场调试与售后需高频出差 |\n| **厦门理工投递友好度** | 高（湖里火炬园 + 翔安基地本地龙头，本科可投测试/支持岗） | 高（明确重视厦门理工等省内工科院校，宣讲会常现场初试） |\n\n---\n\n## 二、Day 1 立刻浮现的 3 条“共性红线”（不管选哪家都绕不开）\n\n1. **电气原理图识读（2/2 家 100% 必考）**：不管是看科华的功率/控制板图纸，还是看南方路机的成套控制柜图纸，面试官几乎都会先确认“给你一张图纸你能不能看懂”。\n2. **现场故障定位与排故思维（2/2 家 100% 必考）**：科华常问“UPS 开机跳闸怎么一步步查”或“项目里烧板子怎么定位”；南方路机常问“设备信号异常/停机怎么排查”。\n3. **可讲透的动手项目经历**：两家都明确看重电赛、电源/单片机/控制类实操经历，而且不看名头大小，看你能不能讲清自己定位并解决了什么具体问题。\n\n---\n\n## 三、待后续核实事项（诚实留痕）\n- 两家企业 **2027 届暑期实习** 的具体网申开放日期与实习日薪标准，目前尚未发布官方 2027 暑期批次公告，待 2027 年春季官方招聘通道开放后补齐。\n- 下一轮（Day 2）计划深挖：**ABB（厦门工业中心）** × **海辰储能（厦门）**，重点补充“外企配电标准 + 储能大厂设备/测试岗”数据。"
    }
  ],
  "skillCategories": [
    "电气制图与选型",
    "工程与软实力",
    "基础理论",
    "仪器测试",
    "PLC与自动化",
    "通信协议",
    "产线设备运维",
    "软件与脚本"
  ],
  "skillStatsOverall": [
    {
      "name": "电气原理图识读",
      "category": "电气制图与选型",
      "companyCount": 35,
      "companyPct": 100,
      "mustCompanyCount": 34,
      "plusCompanyCount": 1,
      "roleCount": 5,
      "roleIds": [
        "ee-test",
        "equip-elec",
        "tech-support",
        "plc-debug",
        "fab-equip"
      ],
      "mustRoleCount": 85,
      "plusRoleCount": 5,
      "totalRoleMentions": 90,
      "evidences": [
        {
          "companyId": "kehua-data",
          "companyName": "科华数据",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】能看懂基本控制板/功率板原理图，定位测试点"
        },
        {
          "companyId": "kehua-data",
          "companyName": "科华数据",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】能读懂中低压控制与电源原理图"
        },
        {
          "companyId": "kehua-data",
          "companyName": "科华数据",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】能看懂整机强弱电基本接线与配电图"
        },
        {
          "companyId": "nflg",
          "companyName": "南方路机",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【实习底线】面试高频必查：能读懂常见电机启停、自锁互锁与控制柜原理图"
        },
        {
          "companyId": "nflg",
          "companyName": "南方路机",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【实习底线】能按原理图对照查控制柜端子和 I/O 信号"
        },
        {
          "companyId": "nflg",
          "companyName": "南方路机",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【实习底线】能看懂基本强弱电控制图纸"
        },
        {
          "companyId": "abb-xiamen",
          "companyName": "ABB（厦门工业中心）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】能看懂基本强弱电控制与配电原理图"
        },
        {
          "companyId": "abb-xiamen",
          "companyName": "ABB（厦门工业中心）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】能看懂基础产线电气原理图"
        },
        {
          "companyId": "hithium",
          "companyName": "海辰储能",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】能看懂自动化产线基础电气原理图"
        },
        {
          "companyId": "hithium",
          "companyName": "海辰储能",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】能准确识读储能/工业电气原理图"
        },
        {
          "companyId": "hithium",
          "companyName": "海辰储能",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【实习底线】能看懂储能集装箱基本电气一次/二次框图"
        },
        {
          "companyId": "hongfa",
          "companyName": "宏发股份",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】能读懂自动化非标产线控制回路图纸"
        },
        {
          "companyId": "hongfa",
          "companyName": "宏发股份",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】能看懂车间自动化机台基础电气图纸"
        },
        {
          "companyId": "schneider-xiamen",
          "companyName": "施耐德电气（厦门）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】能看懂开关柜与配电模块基础电气图纸"
        },
        {
          "companyId": "schneider-xiamen",
          "companyName": "施耐德电气（厦门）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】能读懂基本配电系统图与控制图"
        },
        {
          "companyId": "fara-electronics",
          "companyName": "法拉电子",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】能读懂自动化产线电气控制回路与元器件图纸"
        },
        {
          "companyId": "fara-electronics",
          "companyName": "法拉电子",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】能准确读懂并核对产线电气控制柜原理图"
        },
        {
          "companyId": "tianma-xiamen",
          "companyName": "天马微电子（厦门）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】能看懂自动化机台基础电气与控制信号图纸"
        },
        {
          "companyId": "tianma-xiamen",
          "companyName": "天马微电子（厦门）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】能读懂厂区高低压一次/二次配电系统图"
        },
        {
          "companyId": "sanan-opto",
          "companyName": "三安光电（厦门/泉州）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】能看懂半导体产线机台基础强弱电与控制信号图纸"
        },
        {
          "companyId": "sanan-opto",
          "companyName": "三安光电（厦门/泉州）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】能读懂厂务高低压一次/二次配电接线图"
        },
        {
          "companyId": "uscxm",
          "companyName": "联芯集成电路",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【实习底线】能看懂精密机电设备的电气控制与传感器信号回路"
        },
        {
          "companyId": "uscxm",
          "companyName": "联芯集成电路",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】能读懂厂务高低压一次/二次配电系统图"
        },
        {
          "companyId": "silan-xiamen",
          "companyName": "士兰集科 / 士兰明镓",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【校招折算底线】能看懂半导体精密机台控制柜图纸与传感器接线逻辑"
        },
        {
          "companyId": "silan-xiamen",
          "companyName": "士兰集科 / 士兰明镓",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】能读懂工业厂房高低压配电系统图与二次控制回路"
        },
        {
          "companyId": "jomoo",
          "companyName": "九牧集团（智能工厂）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】能读懂非标自动化设备电柜图纸与传感器/执行器接线图"
        },
        {
          "companyId": "jomoo",
          "companyName": "九牧集团（智能工厂）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招 JD 底线】能读懂并整理工厂自动化设备及配电控制回路原理图"
        },
        {
          "companyId": "jomoo",
          "companyName": "九牧集团（智能工厂）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】能看懂产线设备强弱电供电与安全互锁回路"
        },
        {
          "companyId": "ttm-quanzhou",
          "companyName": "铁拓机械",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 折算底线】能读懂成套装备主回路、动力配电与控制面板接线原理图"
        },
        {
          "companyId": "ttm-quanzhou",
          "companyName": "铁拓机械",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】能对照图纸快速核对控制柜 I/O 点表与外部传感器接线"
        },
        {
          "companyId": "ttm-quanzhou",
          "companyName": "铁拓机械",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】能独立读懂成套设备控制图纸定位故障分支"
        },
        {
          "companyId": "intretech",
          "companyName": "盈趣科技",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】能看懂硬件单板原理图与测试夹具接线接口定义"
        },
        {
          "companyId": "intretech",
          "companyName": "盈趣科技",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】能读懂非标测试治具与产线控制柜电控接线图"
        },
        {
          "companyId": "intretech",
          "companyName": "盈趣科技",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】能读懂控制系统电气图或电子硬件功能模块原理图"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 折算底线】能读懂自动化产线与设备电控柜一次/二次电气原理图"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 折算底线】熟练识读设备电控原理图或储能/厂房配电系统图"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】能对照控制柜图纸排查 PLC 输入输出信号接线与继电器联锁"
        },
        {
          "companyId": "kinglong",
          "companyName": "金龙客车",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】能看懂整车高低压电气原理图与线束接线定义"
        },
        {
          "companyId": "kinglong",
          "companyName": "金龙客车",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】能准确读懂整车电源分配、起动控制及三电高压互锁原理图"
        },
        {
          "companyId": "kinglong",
          "companyName": "金龙客车",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】售后一线必须能快速对照全车电气图查线找故障点"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 折算底线】能准确读懂非标自动化产线与控制柜一次/二次控制原理图"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【现场调试底线】能顺着图纸查清传感器 PNP/NPN 接线、电磁阀与 PLC I/O 映射"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【硬件测试底线】对照电控原理图查找测试点位并协助定位元器件失效位置"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【设备运维底线】能对照车间设备电控柜图纸快速定位开关、继电器及执行元件"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 要求】能看懂电源与显示驱动电路原理图，查找测试节点并排查故障"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 要求】能读懂电子制造设备电控柜原理图与传感器接线图"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 要求】熟练识读自动化非标改造控制柜电气原理图与 I/O 分配"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【技术支持底线】对照主板/电源板原理图指导维修站或配合实验室查故障"
        },
        {
          "companyId": "sinochem-quanzhou",
          "companyName": "中化泉州石化",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【运行维护底线】能准确识读配电系统一次主接线图、二次控制回路与电机启停联锁图"
        },
        {
          "companyId": "sinochem-quanzhou",
          "companyName": "中化泉州石化",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【机柜间接线底线】能看懂仪控机柜供电分配、安全栅及电磁阀联锁控制回路图"
        },
        {
          "companyId": "sinochem-quanzhou",
          "companyName": "中化泉州石化",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【技术管理底线】能读懂大型工矿企业全厂供配电单线图与电机控制原理图"
        },
        {
          "companyId": "xiamen-tungsten",
          "companyName": "厦门钨业 / 厦钨新能",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【自动化调试底线】能顺着产线电控柜图纸快速核对强弱电接线、安全回路与 PLC 点位"
        },
        {
          "companyId": "xiamen-tungsten",
          "companyName": "厦门钨业 / 厦钨新能",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【设备运维底线】能读懂车间专机与温控/动力配电柜电气原理图并定位异常点"
        },
        {
          "companyId": "xiamen-tungsten",
          "companyName": "厦门钨业 / 厦钨新能",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【电气设计底线】熟练读懂动力配电回路、窑炉温控柜与自动化控制柜原理图"
        },
        {
          "companyId": "quangong-qz",
          "companyName": "福建泉工股份",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 折算底线】能读懂成套装备主回路动力配电、液压泵站启停及安全互锁控制原理图"
        },
        {
          "companyId": "quangong-qz",
          "companyName": "福建泉工股份",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【联调底线】能对照电控图纸在现场快速定位 PLC DI/DO 模块、继电器与执行机构接线"
        },
        {
          "companyId": "quangong-qz",
          "companyName": "福建泉工股份",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网管培底线】能看懂成型机成套电控柜原理图并指导客户方电工查线"
        },
        {
          "companyId": "haiwell-xm",
          "companyName": "厦门海为科技（Haiwell）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 折算底线】能独立读懂工控演示箱与常规电控柜强弱电原理图"
        },
        {
          "companyId": "haiwell-xm",
          "companyName": "厦门海为科技（Haiwell）",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【排故加分】能看懂客户发来的控制柜原理图，判断是外部接线干扰还是产品问题"
        },
        {
          "companyId": "haiwell-xm",
          "companyName": "厦门海为科技（Haiwell）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【测板底线】能读懂工控主板、接口隔离板与电源电路原理图定位测试探点"
        },
        {
          "companyId": "hengan-qz",
          "companyName": "恒安集团（晋江/泉州基地）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【产线运维底线】能读懂高速包装/复合机台电控柜主回路与安全联锁二次原理图"
        },
        {
          "companyId": "hengan-qz",
          "companyName": "恒安集团（晋江/泉州基地）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【技改底线】能对照多页复杂产线电控图纸定位 PLC 模块地址、伺服使能与安全回路"
        },
        {
          "companyId": "huadian-xm",
          "companyName": "厦门华电开关",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 折算底线】能独立读懂断路器分合闸控制、防跳回路与综保接入二次图"
        },
        {
          "companyId": "huadian-xm",
          "companyName": "厦门华电开关",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【排故加分】执行“拒分/拒合”缺陷分析时须对照二次原理图核查控制链路"
        },
        {
          "companyId": "huadian-xm",
          "companyName": "厦门华电开关",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【方案与售后底线】需读懂一次单线图、技术参数表及现场二次控制图以便远程或现场指导"
        },
        {
          "companyId": "hprt-xm",
          "companyName": "厦门汉印实业",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【硬件调试底线】测试与板级排故需对照硬件原理图核查供电轨、接口保护与电平转换"
        },
        {
          "companyId": "hprt-xm",
          "companyName": "厦门汉印实业",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【整机支持底线】看懂打印模组供电接口、光电传感器与主控板接线才能准确指导调试"
        },
        {
          "companyId": "hprt-xm",
          "companyName": "厦门汉印实业",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【工程治具底线】读懂自动测试治具、气动压合工装与流水线电控柜接线原理图"
        },
        {
          "companyId": "dejishen-xm",
          "companyName": "德基申（厦门）电气",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 核心底线】独立识读配电终端二次控制、防跳、电压电流互感器采样及航插接线图"
        },
        {
          "companyId": "dejishen-xm",
          "companyName": "德基申（厦门）电气",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【售后排查底线】协助远程或现场核查开关分合闸线圈、航空插头及 FTU 接线故障点"
        },
        {
          "companyId": "dejishen-xm",
          "companyName": "德基申（厦门）电气",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【接线核查加分】试验台架搭接测试工装前对照接线图自查保护端子与极性"
        },
        {
          "companyId": "siert-xm",
          "companyName": "厦门航天思尔特",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】能准确识读非标自动化设备电气原理图与二次回路"
        },
        {
          "companyId": "siert-xm",
          "companyName": "厦门航天思尔特",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】熟悉强弱电控制回路、端子号与二次接线识读"
        },
        {
          "companyId": "siert-xm",
          "companyName": "厦门航天思尔特",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】能对照现场图纸定位供电与控制信号故障"
        },
        {
          "companyId": "minghan-xm",
          "companyName": "厦门明翰电气",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 折算底线】能读懂开关柜断路器控制、互锁及保护二次原理图"
        },
        {
          "companyId": "minghan-xm",
          "companyName": "厦门明翰电气",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 折算底线】能对照工控与配电自动化图纸核查接线与接口信号"
        },
        {
          "companyId": "evada-xm",
          "companyName": "厦门爱维达电子",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【硬件底线】能看懂电源控制板、功率级母线及驱动隔离电路原理图"
        },
        {
          "companyId": "motic-electric-xm",
          "companyName": "麦克奥迪（厦门）电气",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开岗位折算底线】能读懂中高压输配电设备一次接线图与绝缘结构装配图"
        },
        {
          "companyId": "motic-electric-xm",
          "companyName": "麦克奥迪（厦门）电气",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【方案对接底线】能看懂客户提供的开关柜主接线及结构安装接口需求"
        },
        {
          "companyId": "eastasia-mach-xm",
          "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【产线设备底线】能读懂数控机床、空压机试车台及车间自动化专机控制柜原理图"
        },
        {
          "companyId": "eastasia-mach-xm",
          "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【核心产品底线】能读懂 380V 三相空压机主回路、变频器外围接线与保护控制电路图"
        },
        {
          "companyId": "fourfaith-xm",
          "companyName": "厦门四信（四信数字科技）",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【接线联调加分】能看懂配电终端供电电源、开关量输入与串口端子接线图"
        },
        {
          "companyId": "wain-xm",
          "companyName": "厦门唯恩电气（WAIN）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【线束研发底线】能读懂装备系统间电气连接定义、线束回路分配与接插件针脚定义"
        },
        {
          "companyId": "wain-xm",
          "companyName": "厦门唯恩电气（WAIN）",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【定制线束加分】看懂客户装备的信号与动力接口定义有助于准确报价与定制立项"
        },
        {
          "companyId": "qunfeng-qz",
          "companyName": "福建群峰机械",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【厂内联调底线】8 周实习核心产出即完整读懂一套成套砖机电气控制柜原理图与端子接线"
        },
        {
          "companyId": "qunfeng-qz",
          "companyName": "福建群峰机械",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【电气设计底线】准确理解大型工业装备动力主回路、急停安全回路与控制二次回路"
        },
        {
          "companyId": "qunfeng-qz",
          "companyName": "福建群峰机械",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【远程支持底线】能远程对照图纸编号指导客户现场电工测量端子电压与通断"
        },
        {
          "companyId": "xuji-xiamen",
          "companyName": "许继（厦门）智能电力设备",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】能准确读懂电网一次主接线图及二次控制、信号与联锁原理图"
        },
        {
          "companyId": "xuji-xiamen",
          "companyName": "许继（厦门）智能电力设备",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【联调排故底线】调试遇“拒分/拒合”或信号不上送时能立刻对照二次图纸追踪断点"
        },
        {
          "companyId": "xuji-xiamen",
          "companyName": "许继（厦门）智能电力设备",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【方案对接底线】能对照客户一次系统图和二次接口需求确认成套供货边界"
        }
      ]
    },
    {
      "name": "技术文档与测试报告编写",
      "category": "工程与软实力",
      "companyCount": 35,
      "companyPct": 100,
      "mustCompanyCount": 29,
      "plusCompanyCount": 6,
      "roleCount": 5,
      "roleIds": [
        "ee-test",
        "equip-elec",
        "fab-equip",
        "plc-debug",
        "tech-support"
      ],
      "mustRoleCount": 44,
      "plusRoleCount": 31,
      "totalRoleMentions": 75,
      "evidences": [
        {
          "companyId": "kehua-data",
          "companyName": "科华数据",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】能用 Excel/Word 清晰整理测试数据曲线与异常现象记录"
        },
        {
          "companyId": "nflg",
          "companyName": "南方路机",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】协助整理操作规程与出厂电气说明书"
        },
        {
          "companyId": "abb-xiamen",
          "companyName": "ABB（厦门工业中心）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】数据严谨、能规范整理测试报告与质量统计表"
        },
        {
          "companyId": "abb-xiamen",
          "companyName": "ABB（厦门工业中心）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】协助更新标准作业指导书（SOP）"
        },
        {
          "companyId": "hithium",
          "companyName": "海辰储能",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】数据敏感度高、细致严谨，能规范整理实验报告"
        },
        {
          "companyId": "hithium",
          "companyName": "海辰储能",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】协助整理电气规范与验证报告"
        },
        {
          "companyId": "hongfa",
          "companyName": "宏发股份",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】细致踏实，能规范整理大批量寿命/可靠性试验数据表"
        },
        {
          "companyId": "schneider-xiamen",
          "companyName": "施耐德电气（厦门）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】极度注重细节、规范填写英文/中文测试与检验报告"
        },
        {
          "companyId": "fara-electronics",
          "companyName": "法拉电子",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】协助编写工艺文件、FMEA 与调试作业手册"
        },
        {
          "companyId": "fara-electronics",
          "companyName": "法拉电子",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】耐心细致，能规范整理实验数据与质量/FMEA 文档"
        },
        {
          "companyId": "tianma-xiamen",
          "companyName": "天马微电子（厦门）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】能规范协助编写 SOP 与机台故障复盘记录"
        },
        {
          "companyId": "tianma-xiamen",
          "companyName": "天马微电子（厦门）",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】严谨细心，能规范记录电力巡检与 EHS 安全台账"
        },
        {
          "companyId": "tianma-xiamen",
          "companyName": "天马微电子（厦门）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】数据敏感度高，细心规范整理良率统计表"
        },
        {
          "companyId": "sanan-opto",
          "companyName": "三安光电（厦门/泉州）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】能规范协助撰写设备保养记录与异常复盘档案"
        },
        {
          "companyId": "sanan-opto",
          "companyName": "三安光电（厦门/泉州）",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】严谨细心，能规范整理配电巡检台账与安全记录"
        },
        {
          "companyId": "sanan-opto",
          "companyName": "三安光电（厦门/泉州）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】细致耐心，能规范记录海量测试数据与撰写试验记录"
        },
        {
          "companyId": "uscxm",
          "companyName": "联芯集成电路",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】能条理清晰完成暑期项目总结 PPT 与结业答辩"
        },
        {
          "companyId": "silan-xiamen",
          "companyName": "士兰集科 / 士兰明镓",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】细致严谨，能规范整理测试良率报表与硬件故障记录"
        },
        {
          "companyId": "jomoo",
          "companyName": "九牧集团（智能工厂）",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】规范整理程序备份、调试台账与技改验收文档"
        },
        {
          "companyId": "jomoo",
          "companyName": "九牧集团（智能工厂）",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【校招 JD 要求】协助完成电气台账、程序备份与技术文档编制"
        },
        {
          "companyId": "jomoo",
          "companyName": "九牧集团（智能工厂）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】规范编写设备点检 SOP 与故障复盘记录"
        },
        {
          "companyId": "ttm-quanzhou",
          "companyName": "铁拓机械",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 要求】协助编制电气控制系统规范与出厂技术说明文档"
        },
        {
          "companyId": "ttm-quanzhou",
          "companyName": "铁拓机械",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】按时向服务经理及工程部提交服务工作汇报、服务日志"
        },
        {
          "companyId": "intretech",
          "companyName": "盈趣科技",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 明确要求】规范编写测试大纲、测试用例、测试报告及 Bug 复现说明"
        },
        {
          "companyId": "intretech",
          "companyName": "盈趣科技",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】严谨记录硬件变更与物料替代评估报告"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 要求】编制测试标准文档、记录实验原始数据并输出结论清晰的测试报告"
        },
        {
          "companyId": "kinglong",
          "companyName": "金龙客车",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 要求】编制工艺文件、检测指导书与质量验证报告"
        },
        {
          "companyId": "kinglong",
          "companyName": "金龙客车",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 要求】规范编写质量问题反馈报告（MQI）与批量整改跟踪记录"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【CNAS 实验室/QA 底线】规范记录实验原始数据并输出结构化测试验证报告"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【车间规范加分】协助整理设备点检表、故障履历表与标准化作业指导书（SOP）"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 要求】编制规范测试用例、测试评估报告与不良问题追踪记录"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【标准化岗位核心】编写售后维修标准手册、分析报告及客户端说明文档"
        },
        {
          "companyId": "sinochem-quanzhou",
          "companyName": "中化泉州石化",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【央企规范加分】规范编写交接班日志、电气预防性试验报告及缺陷分析总结"
        },
        {
          "companyId": "sinochem-quanzhou",
          "companyName": "中化泉州石化",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【央企安全管理加分】规范记录联锁校验表单与仪表检修变更台账"
        },
        {
          "companyId": "sinochem-quanzhou",
          "companyName": "中化泉州石化",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【技术管理加分】能起草技改方案对比表、技术协议与月度能耗分析报告"
        },
        {
          "companyId": "xiamen-tungsten",
          "companyName": "厦门钨业 / 厦钨新能",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【标准化加分】编写设备操作规程、PM 点检清单与验收归档资料"
        },
        {
          "companyId": "xiamen-tungsten",
          "companyName": "厦门钨业 / 厦钨新能",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【项目验收加分】协助编制设备技术协议、验收标准与竣工电气资料"
        },
        {
          "companyId": "quangong-qz",
          "companyName": "福建泉工股份",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】能规范编写电控设计说明、BOM 变更单与出厂技术文档"
        },
        {
          "companyId": "quangong-qz",
          "companyName": "福建泉工股份",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 要求】能独立整理 PLC 程序说明、I/O 点表与出厂调试报告"
        },
        {
          "companyId": "quangong-qz",
          "companyName": "福建泉工股份",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【服务闭环底线】规范记录安装调试日志、验收清单与远程排故报告"
        },
        {
          "companyId": "haiwell-xm",
          "companyName": "厦门海为科技（Haiwell）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【本地 JD 明确要求】具备良好的文字组织能力，能编写技术案例文章、FAQ 与培训教材"
        },
        {
          "companyId": "haiwell-xm",
          "companyName": "厦门海为科技（Haiwell）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】规范编写测试要点、测试用例、缺陷报告并跟踪 Bug 闭环"
        },
        {
          "companyId": "hengan-qz",
          "companyName": "恒安集团（晋江/泉州基地）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【运维规范底线】规范撰写设备故障复盘单、点检作业指导书（SOP）与备件消耗记录"
        },
        {
          "companyId": "huadian-xm",
          "companyName": "厦门华电开关",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】技术储备岗需协助完成生产图纸细化、技术文档及方案响应文件编制"
        },
        {
          "companyId": "huadian-xm",
          "companyName": "厦门华电开关",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】需编制检验标准、FAT 问题清单及质量改进试验跟踪报告"
        },
        {
          "companyId": "huadian-xm",
          "companyName": "厦门华电开关",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】明确负责作业指导书制作、PLM 问题记录与技术响应文件编制"
        },
        {
          "companyId": "hprt-xm",
          "companyName": "厦门汉印实业",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【北森 JD 明确要求】J10093 明确要求“可编制测试计划，提供测试数据报告”，J10435 强调“良好的文档撰写能力”"
        },
        {
          "companyId": "hprt-xm",
          "companyName": "厦门汉印实业",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【技术支持底线】整理产品规格书、技术培训资料、送样跟踪记录及客户故障案例"
        },
        {
          "companyId": "hprt-xm",
          "companyName": "厦门汉印实业",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【工程部规范】编制新产品试产技术总结、治具点检表与标准作业指导书（SOP）"
        },
        {
          "companyId": "dejishen-xm",
          "companyName": "德基申（厦门）电气",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】负责“建立健全产品资料库与产品推广方案”及技术配置文档编制"
        },
        {
          "companyId": "dejishen-xm",
          "companyName": "德基申（厦门）电气",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【售后服务规范】退返产品 3 个工作日内需出具初步检测及分析报告，并完善技术资料库"
        },
        {
          "companyId": "dejishen-xm",
          "companyName": "德基申（厦门）电气",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【检测中心规范】准确填报型式试验/出厂检测原始数据表、极值记录与异常复测单"
        },
        {
          "companyId": "siert-xm",
          "companyName": "厦门航天思尔特",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算加分】能规范输出 BOM 清单与出厂通电检查记录"
        },
        {
          "companyId": "siert-xm",
          "companyName": "厦门航天思尔特",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】规范记录客户现场问题单、验收表与操作手册"
        },
        {
          "companyId": "minghan-xm",
          "companyName": "厦门明翰电气",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【标准化加分】能规范编制开关柜技术协议参数表与标准化文档"
        },
        {
          "companyId": "minghan-xm",
          "companyName": "厦门明翰电气",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【投标与维保加分】能清晰编写投标技术响应表及配电设施年检维保方案"
        },
        {
          "companyId": "evada-xm",
          "companyName": "厦门爱维达电子",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【实习底线】能将应力测试原始表格与波形截图整理为规范的验证报告"
        },
        {
          "companyId": "evada-xm",
          "companyName": "厦门爱维达电子",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网售前岗明确要求】具备基本文案、技术方案文档编写与 PPT 演说基础"
        },
        {
          "companyId": "motic-electric-xm",
          "companyName": "麦克奥迪（厦门）电气",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【研发底线】规范整理研发设计计算书、试制跟踪表与仿真对比记录"
        },
        {
          "companyId": "motic-electric-xm",
          "companyName": "麦克奥迪（厦门）电气",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【试验室底线】准确记录试验条件、仪器量程、实测数据与合格判定报告"
        },
        {
          "companyId": "motic-electric-xm",
          "companyName": "麦克奥迪（厦门）电气",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【售前支持底线】能规范编写技术规格参数表、产品选型说明与客户反馈纪要"
        },
        {
          "companyId": "eastasia-mach-xm",
          "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【新基地验收加分】规范编制设备点检表单、验收纪要与日常运维 SOP 手册"
        },
        {
          "companyId": "eastasia-mach-xm",
          "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 核心职责】负责技术方案编写、招投标技术文档、竞品分析与培训课件整理"
        },
        {
          "companyId": "fourfaith-xm",
          "companyName": "厦门四信（四信数字科技）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【交付规范】编写规范的现场调试指导书、问题复现记录与售前方案配置表"
        },
        {
          "companyId": "fourfaith-xm",
          "companyName": "厦门四信（四信数字科技）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【测试岗底线】清晰描述异常复现步骤、抓包日志与测试结论，输出结构化报告"
        },
        {
          "companyId": "fourfaith-xm",
          "companyName": "厦门四信（四信数字科技）",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【应用案例加分】编写不同型号 PLC 接入四信工业网关的图文实操指南"
        },
        {
          "companyId": "wain-xm",
          "companyName": "厦门唯恩电气（WAIN）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】协助更新归档 CP/SIP 质量标准文件、试产数据记录与质量异常报告"
        },
        {
          "companyId": "wain-xm",
          "companyName": "厦门唯恩电气（WAIN）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 要求】负责研发工作计划、工程变更记录、仿真核对与试样验证文档归档"
        },
        {
          "companyId": "wain-xm",
          "companyName": "厦门唯恩电气（WAIN）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【方案支持底线】规范整理客户技术需求清单、选型建议书与样品测试反馈"
        },
        {
          "companyId": "qunfeng-qz",
          "companyName": "福建群峰机械",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【测试规范加分】用规范表格沉淀出厂通电测试项、I/O 核对表与排故案例"
        },
        {
          "companyId": "qunfeng-qz",
          "companyName": "福建群峰机械",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【研发归档底线】准确整理 BOM 物料表、线号规范与电气技术说明书"
        },
        {
          "companyId": "qunfeng-qz",
          "companyName": "福建群峰机械",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【知识沉淀加分】把零散维修经验整理为结构化故障排查手册与客户培训 PPT"
        },
        {
          "companyId": "xuji-xiamen",
          "companyName": "许继（厦门）智能电力设备",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【央企规范底线】严谨整理工程设计说明书、技术协议偏离表与图档变更记录"
        },
        {
          "companyId": "xuji-xiamen",
          "companyName": "许继（厦门）智能电力设备",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【央企验收加分】规范归档国网/南网监造所需的原始测试数据与出厂试验记录"
        },
        {
          "companyId": "xuji-xiamen",
          "companyName": "许继（厦门）智能电力设备",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【投标与支持核心】熟练编制标书技术响应表、产品选型方案与现场问题总结报告"
        }
      ]
    },
    {
      "name": "现场故障诊断与排故思维",
      "category": "工程与软实力",
      "companyCount": 34,
      "companyPct": 97,
      "mustCompanyCount": 32,
      "plusCompanyCount": 2,
      "roleCount": 5,
      "roleIds": [
        "tech-support",
        "plc-debug",
        "fab-equip",
        "equip-elec",
        "ee-test"
      ],
      "mustRoleCount": 50,
      "plusRoleCount": 12,
      "totalRoleMentions": 62,
      "evidences": [
        {
          "companyId": "kehua-data",
          "companyName": "科华数据",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】具备分步骤排查思维（电源输入→保护报警→负载侧隔离）"
        },
        {
          "companyId": "nflg",
          "companyName": "南方路机",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【实习底线】具备按信号链排查传感器/继电器/输出异常的逻辑思维"
        },
        {
          "companyId": "nflg",
          "companyName": "南方路机",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【实习底线】动手能力强，敢查线、会用万用表测通断电压"
        },
        {
          "companyId": "abb-xiamen",
          "companyName": "ABB（厦门工业中心）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】动手能力强，有条理排查产线设备小故障的潜质"
        },
        {
          "companyId": "hithium",
          "companyName": "海辰储能",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】动手能力强、抗压、能适应制造工厂现场节奏"
        },
        {
          "companyId": "hithium",
          "companyName": "海辰储能",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】具备系统级故障定位思维"
        },
        {
          "companyId": "hongfa",
          "companyName": "宏发股份",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】动手意愿强、愿意深入制造一线查问题"
        },
        {
          "companyId": "fara-electronics",
          "companyName": "法拉电子",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】踏实肯干、乐于深入车间一线排查设备异常"
        },
        {
          "companyId": "tianma-xiamen",
          "companyName": "天马微电子（厦门）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】抗压能力强、动手意愿足，接受穿无尘服与产线快节奏"
        },
        {
          "companyId": "sanan-opto",
          "companyName": "三安光电（厦门/泉州）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】动手意愿强、抗压，能适应穿无尘服进洁净室跟班"
        },
        {
          "companyId": "uscxm",
          "companyName": "联芯集成电路",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【实习底线】动手意愿强、极度抗压，明确接受无尘服环境与未来产线倒班节奏"
        },
        {
          "companyId": "uscxm",
          "companyName": "联芯集成电路",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】安全红线意识拉满，具备水电气突发异常冷静排查逻辑"
        },
        {
          "companyId": "silan-xiamen",
          "companyName": "士兰集科 / 士兰明镓",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】抗压踏实，明确适应穿无尘服、两班倒（12 小时制）或产线值班节奏"
        },
        {
          "companyId": "silan-xiamen",
          "companyName": "士兰集科 / 士兰明镓",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】具备高压安全红线意识与冷静的故障隔离思路"
        },
        {
          "companyId": "jomoo",
          "companyName": "九牧集团（智能工厂）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】具备现场设备电气异常排查能力，能适应智造车间现场节奏"
        },
        {
          "companyId": "jomoo",
          "companyName": "九牧集团（智能工厂）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】具备快速排查现场传感器、继电器及执行器异常的条理性"
        },
        {
          "companyId": "ttm-quanzhou",
          "companyName": "铁拓机械",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【仰恩访企实证】座谈明确提出对电气控制、设备调试与运维检修排故能力的要求"
        },
        {
          "companyId": "ttm-quanzhou",
          "companyName": "铁拓机械",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 折算底线】售后需在一线快速诊断设备电气/运行异常并给出安全排查办法"
        },
        {
          "companyId": "intretech",
          "companyName": "盈趣科技",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】具备定位板级或产线试制不良现象的逻辑追踪能力"
        },
        {
          "companyId": "intretech",
          "companyName": "盈趣科技",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】能定位传感器、气缸电磁阀或测试通信中断等产线联调异常"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 要求】具备测试异常排查、工装故障定位及闭环改进思维"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 要求】能配合排查设备急停、传感器误触发或电气动作超时等现场问题"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】具备联调信号丢帧、传感器误动作与运动超限的排查能力"
        },
        {
          "companyId": "kinglong",
          "companyName": "金龙客车",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 职责底线】能从电源、熔断器、CAN 通信到控制器逐步定位整车电气故障"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 要求】具备动手能力与现场排查工装卡阻、信号丢失问题的思维"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 要求】对产线突发停机能从供电、气源、传感器信号逐步定位根因"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【产线设备底线】快速定位产线急停、气缸卡阻、供电故障或 AOI 误报警原因"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【售后/CQE 底线】能从供电、背光、主板逻辑定位显示终端常见电气不良"
        },
        {
          "companyId": "sinochem-quanzhou",
          "companyName": "中化泉州石化",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【7×24 连续生产底线】面对晃电、跳闸或电机过载报警能按安全规程分段排查定位"
        },
        {
          "companyId": "sinochem-quanzhou",
          "companyName": "中化泉州石化",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【安全仪表底线】遇到 4–20mA 信号波动、调节阀卡涩或联锁误动作能逐段排查（现场变送器→安全栅→卡件）"
        },
        {
          "companyId": "xiamen-tungsten",
          "companyName": "厦门钨业 / 厦钨新能",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【车间联调加分】具备快速定位现场传感器失效、通信掉线或变频器过流报障能力"
        },
        {
          "companyId": "xiamen-tungsten",
          "companyName": "厦门钨业 / 厦钨新能",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【产线保产底线】具备二分法排查电机过载、传感器误触发与加热控温异常的逻辑"
        },
        {
          "companyId": "quangong-qz",
          "companyName": "福建泉工股份",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【联调底线】具备结合 PLC 在线监控与信号链排查传感器、电磁阀或联锁卡点的能力"
        },
        {
          "companyId": "quangong-qz",
          "companyName": "福建泉工股份",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【售后核心底线】能在复杂工地条件下用万用表与排故树快速隔离强弱电与执行器故障"
        },
        {
          "companyId": "haiwell-xm",
          "companyName": "厦门海为科技（Haiwell）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【工控调试底线】能快速判断通信掉线、寄存器地址错位还是外部接线异常"
        },
        {
          "companyId": "haiwell-xm",
          "companyName": "厦门海为科技（Haiwell）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【远程诊断底线】能在无实物现场的情况下通过工程文件、抓包与参数核对精准定位问题根因"
        },
        {
          "companyId": "hengan-qz",
          "companyName": "恒安集团（晋江/泉州基地）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【连续产线底线】24 小时高速线容错率低，需具备快速隔离传感器、电机过载或控制信号故障的思路"
        },
        {
          "companyId": "hengan-qz",
          "companyName": "恒安集团（晋江/泉州基地）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【调试底线】能定位工业现场由总线丢包、电磁干扰或硬件接线松动引起的自动化联锁异常"
        },
        {
          "companyId": "huadian-xm",
          "companyName": "厦门华电开关",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【试验闭环加分】能够结合现场客诉复现与实验台测试快速定位设计还是装配问题"
        },
        {
          "companyId": "huadian-xm",
          "companyName": "厦门华电开关",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【现场服务加分】协助排查配电设备投运或调试现场的分合闸、信号及保护异常"
        },
        {
          "companyId": "hprt-xm",
          "companyName": "厦门汉印实业",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【测试闭环底线】J10093/J10435 均要求“动手能力强，分析解决产品在试生产和量产过程中的异常”"
        },
        {
          "companyId": "hprt-xm",
          "companyName": "厦门汉印实业",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【售后支持核心】快速区分打印异常是由驱动配置、供电波动、传感器脏污还是硬件损坏引起"
        },
        {
          "companyId": "hprt-xm",
          "companyName": "厦门汉印实业",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【试产保产核心】快速定位 SMT 周边或自动化测试治具接触不良、传感器误触发问题"
        },
        {
          "companyId": "dejishen-xm",
          "companyName": "德基申（厦门）电气",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】明确要求“对客户反馈的设备故障问题进行预判分析并跟踪处理，解决客户投诉”"
        },
        {
          "companyId": "dejishen-xm",
          "companyName": "德基申（厦门）电气",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【异常定位加分】检测不通过时协助研发快速定位内部插件接触、软件整定或采样硬件偏差"
        },
        {
          "companyId": "siert-xm",
          "companyName": "厦门航天思尔特",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】具备良好的动手接线及现场电气信号排查能力"
        },
        {
          "companyId": "siert-xm",
          "companyName": "厦门航天思尔特",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】有条理拆解传感器、气路、驱动与 PLC 报警原因"
        },
        {
          "companyId": "minghan-xm",
          "companyName": "厦门明翰电气",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网项目岗明确要求】分析与解决问题能力强，能逐级排查测试与联调异常"
        },
        {
          "companyId": "evada-xm",
          "companyName": "厦门爱维达电子",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【应力测试加分】能定位样机过流、过压或温升偏高时的排查方向"
        },
        {
          "companyId": "evada-xm",
          "companyName": "厦门爱维达电子",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网售后岗要求】能配合分析产品交付和运行过程中的质量与接线异常"
        },
        {
          "companyId": "motic-electric-xm",
          "companyName": "麦克奥迪（厦门）电气",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【失效分析加分】具备从测试现象反推工艺气泡、材料界面还是结构电场集中的分析意识"
        },
        {
          "companyId": "motic-electric-xm",
          "companyName": "麦克奥迪（厦门）电气",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【售后支持加分】能协助梳理客户端装配间隙、密封或绝缘异常初步排查清单"
        },
        {
          "companyId": "eastasia-mach-xm",
          "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 要求】负责设备故障应急处理与动手排查，强调工作主动性与实操分析能力"
        },
        {
          "companyId": "eastasia-mach-xm",
          "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【售后支持加分】能协助快速区分机械排气问题还是电气控制/变频器保护触发"
        },
        {
          "companyId": "fourfaith-xm",
          "companyName": "厦门四信（四信数字科技）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【排障核心】能区分供电故障、接线/串口参数错误、无线信号弱还是主站规约配置异常"
        },
        {
          "companyId": "fourfaith-xm",
          "companyName": "厦门四信（四信数字科技）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【缺陷定位加分】能在烤机丢包或死机时初步区分固件配置、天线信号还是硬件供电问题"
        },
        {
          "companyId": "fourfaith-xm",
          "companyName": "厦门四信（四信数字科技）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【联调排错底线】排查波特率、站号、字节序或接线极性导致的网关采集失败"
        },
        {
          "companyId": "wain-xm",
          "companyName": "厦门唯恩电气（WAIN）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【制程改善底线】能配合工艺、研发联动定位接触件压接不良、密封失效或导通异常"
        },
        {
          "companyId": "qunfeng-qz",
          "companyName": "福建群峰机械",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【出厂调试底线】掌握从供电→继电器/保险→传感器→PLC 输入输出的逐段排查逻辑"
        },
        {
          "companyId": "qunfeng-qz",
          "companyName": "福建群峰机械",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【售后核心】快速定位现场传感器损坏、变频器报错或液压电磁阀未得电等常见异常"
        },
        {
          "companyId": "xuji-xiamen",
          "companyName": "许继（厦门）智能电力设备",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【试验闭环底线】具备有序排查电源极性、接插件虚接、辅助开关切换不到位的能力"
        },
        {
          "companyId": "xuji-xiamen",
          "companyName": "许继（厦门）智能电力设备",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【现场服务加分】能在远程或现场协助判断安装接线、闭锁或辅助触点引发的投运异常"
        }
      ]
    },
    {
      "name": "低压配电与元器件选型",
      "category": "电气制图与选型",
      "companyCount": 33,
      "companyPct": 94,
      "mustCompanyCount": 30,
      "plusCompanyCount": 3,
      "roleCount": 4,
      "roleIds": [
        "equip-elec",
        "plc-debug",
        "tech-support",
        "fab-equip"
      ],
      "mustRoleCount": 30,
      "plusRoleCount": 13,
      "totalRoleMentions": 43,
      "evidences": [
        {
          "companyId": "kehua-data",
          "companyName": "科华数据",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】了解常见开关、电容、电感、接触器基本参数含义"
        },
        {
          "companyId": "nflg",
          "companyName": "南方路机",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【实习底线】认识断路器、接触器、热继电器、中间继电器、开关电源等基础件"
        },
        {
          "companyId": "nflg",
          "companyName": "南方路机",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】认识现场常见光电开关、接近开关与电磁阀接线"
        },
        {
          "companyId": "abb-xiamen",
          "companyName": "ABB（厦门工业中心）",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】了解常见低压断路器/继电器选型规范"
        },
        {
          "companyId": "abb-xiamen",
          "companyName": "ABB（厦门工业中心）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】具备基础电气配电与开关元件认知"
        },
        {
          "companyId": "hithium",
          "companyName": "海辰储能",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】了解高低压配电基础及常见开关、继电器、线缆概念"
        },
        {
          "companyId": "hongfa",
          "companyName": "宏发股份",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】认识继电器、接触器、开关电源与常见工业传感器"
        },
        {
          "companyId": "schneider-xiamen",
          "companyName": "施耐德电气（厦门）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】具备扎实低/中压配电与电气设备基础概念"
        },
        {
          "companyId": "fara-electronics",
          "companyName": "法拉电子",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】熟悉接触器、断路器、继电器与常见工业传感元件"
        },
        {
          "companyId": "tianma-xiamen",
          "companyName": "天马微电子（厦门）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】熟悉断路器、变压器、继电保护及配电安全常识"
        },
        {
          "companyId": "sanan-opto",
          "companyName": "三安光电（厦门/泉州）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】熟悉断路器、变压器、开关柜及强电安全操作规范"
        },
        {
          "companyId": "uscxm",
          "companyName": "联芯集成电路",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】熟悉高低压开关柜、断路器、UPS 与基础继保常识"
        },
        {
          "companyId": "silan-xiamen",
          "companyName": "士兰集科 / 士兰明镓",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】掌握断路器、接触器、配电柜器件常识与强电安全规程"
        },
        {
          "companyId": "jomoo",
          "companyName": "九牧集团（智能工厂）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招 JD 底线】熟悉传感器、变频器、断路器、接触器等常见低压电器规格"
        },
        {
          "companyId": "jomoo",
          "companyName": "九牧集团（智能工厂）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】熟悉厂区车间配电箱开关、保护器与安全接地规范"
        },
        {
          "companyId": "ttm-quanzhou",
          "companyName": "铁拓机械",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 折算底线】熟悉搅拌站控制柜常见断路器、接触器、热继电器及保护器件"
        },
        {
          "companyId": "ttm-quanzhou",
          "companyName": "铁拓机械",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】熟悉控制柜继电器、传感器与电源模块接线规格"
        },
        {
          "companyId": "intretech",
          "companyName": "盈趣科技",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】熟悉工业继电器、开关电源、接插件及常见阻容感功率器件参数"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【厂房/设备加分】熟悉车间常用断路器、继电器、开关电源与伺服/变频外围器件"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 要求】掌握低压配电元件选型、控制柜布线与电气安全设计规范"
        },
        {
          "companyId": "kinglong",
          "companyName": "金龙客车",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】熟悉车载继电器、熔断器、接触器与导线线径选型逻辑"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【电控设计底线】熟悉控制柜断路器、中间继电器、接触器、开关电源及安全光栅选型"
        },
        {
          "companyId": "sinochem-quanzhou",
          "companyName": "中化泉州石化",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【车间运维加分】熟悉塑壳断路器、接触器、热继电器及防爆电气器件参数与替换规格"
        },
        {
          "companyId": "sinochem-quanzhou",
          "companyName": "中化泉州石化",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【技改选型底线】能按电机功率、防爆等级与短路容量核算开关与电缆选型"
        },
        {
          "companyId": "xiamen-tungsten",
          "companyName": "厦门钨业 / 厦钨新能",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 要求】熟悉断路器、接触器、热继电器、安全继电器及大功率加热调功器选型"
        },
        {
          "companyId": "quangong-qz",
          "companyName": "福建泉工股份",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 折算底线】熟悉成型机控制柜常用断路器、接触器、热继电器、安全继电器及开关电源选型"
        },
        {
          "companyId": "haiwell-xm",
          "companyName": "厦门海为科技（Haiwell）",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】熟悉低压配电常识与常见继电器、开关电源、接触器选型应用"
        },
        {
          "companyId": "hengan-qz",
          "companyName": "恒安集团（晋江/泉州基地）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【设备维护底线】熟悉接触器、继电器、开关电源、急停安全模块与传感器等常损备件规格替换"
        },
        {
          "companyId": "huadian-xm",
          "companyName": "厦门华电开关",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】研发及设计岗均强调结合中低压开关与二次元器件开展配柜选型与标准化降本"
        },
        {
          "companyId": "huadian-xm",
          "companyName": "厦门华电开关",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【售前支持加分】协助投标与报价阶段核对断路器额定参数、开断容量与配柜附件"
        },
        {
          "companyId": "hprt-xm",
          "companyName": "厦门汉印实业",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【工装搭建底线】熟悉开关电源、继电器、光电开关、电磁阀及安全光栅等常用工装器件"
        },
        {
          "companyId": "dejishen-xm",
          "companyName": "德基申（厦门）电气",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【方案配置底线】协助核对控制电源、航插端子、后备蓄电池、微型断路器与采样互感器选型"
        },
        {
          "companyId": "dejishen-xm",
          "companyName": "德基申（厦门）电气",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【备件与方案加分】协助客户配置备品备件包与退市替代升级方案"
        },
        {
          "companyId": "siert-xm",
          "companyName": "厦门航天思尔特",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】了解断路器、接触器、中间继电器与开关电源基础选型"
        },
        {
          "companyId": "minghan-xm",
          "companyName": "厦门明翰电气",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【成套设计底线】了解断路器、接触器、微机综保及互感器基础选型规则"
        },
        {
          "companyId": "evada-xm",
          "companyName": "厦门爱维达电子",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【整机集成加分】了解工频/模块化 UPS 输入输出断路器、继电器与浪涌器件选型"
        },
        {
          "companyId": "motic-electric-xm",
          "companyName": "麦克奥迪（厦门）电气",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【配网方案加分】了解固体绝缘配网设备与常见开关元件参数匹配规律"
        },
        {
          "companyId": "eastasia-mach-xm",
          "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【电控柜底线】掌握断路器、接触器、热继电器、开关电源、温度/压力传感器选型核算"
        },
        {
          "companyId": "wain-xm",
          "companyName": "厦门唯恩电气（WAIN）",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【线束/连接选型加分】理解额定电流、载流量线径匹配、爬电距离与防护等级选型逻辑"
        },
        {
          "companyId": "wain-xm",
          "companyName": "厦门唯恩电气（WAIN）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【选型支持核心】能按电压电流、线径、IP 防护与电磁屏蔽工况准确推荐连接器型号"
        },
        {
          "companyId": "qunfeng-qz",
          "companyName": "福建群峰机械",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【成套控制柜底线】根据大功率振动/搅拌电机负荷核算断路器、接触器与热保护选型"
        },
        {
          "companyId": "xuji-xiamen",
          "companyName": "许继（厦门）智能电力设备",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【配柜设计底线】熟悉二次空开、继电器、转换开关、端子排及辅助触点等常用器件规格"
        },
        {
          "companyId": "xuji-xiamen",
          "companyName": "许继（厦门）智能电力设备",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【报价选型加分】熟悉开关柜及配套综保、互感器、避雷器等选型配套逻辑"
        }
      ]
    },
    {
      "name": "AutoCAD / EPLAN 电气制图",
      "category": "电气制图与选型",
      "companyCount": 32,
      "companyPct": 91,
      "mustCompanyCount": 22,
      "plusCompanyCount": 10,
      "roleCount": 4,
      "roleIds": [
        "equip-elec",
        "plc-debug",
        "fab-equip",
        "tech-support"
      ],
      "mustRoleCount": 25,
      "plusRoleCount": 12,
      "totalRoleMentions": 37,
      "evidences": [
        {
          "companyId": "kehua-data",
          "companyName": "科华数据",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】熟悉 AutoCAD 或 EPLAN 基础绘图的本科生更容易脱颖而出"
        },
        {
          "companyId": "nflg",
          "companyName": "南方路机",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【实习底线】至少会用 AutoCAD 画标准电气原理图，懂 EPLAN 极加分"
        },
        {
          "companyId": "abb-xiamen",
          "companyName": "ABB（厦门工业中心）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】能用 AutoCAD 进行基础电气制图与图纸修改（规范图层、线号与元器件符号）"
        },
        {
          "companyId": "hithium",
          "companyName": "海辰储能",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】会用 AutoCAD / EPLAN 绘图，偏板级方向会 Altium Designer 更优"
        },
        {
          "companyId": "hongfa",
          "companyName": "宏发股份",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】熟悉 AutoCAD 基础绘图（懂 EPLAN 更优）"
        },
        {
          "companyId": "fara-electronics",
          "companyName": "法拉电子",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】会用 AutoCAD 绘制电气原理图与接线图"
        },
        {
          "companyId": "tianma-xiamen",
          "companyName": "天马微电子（厦门）",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】会用 AutoCAD 查阅或修改厂务配电改造图纸"
        },
        {
          "companyId": "sanan-opto",
          "companyName": "三安光电（厦门/泉州）",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】会用 AutoCAD 查阅与修改厂务动力配电图纸"
        },
        {
          "companyId": "uscxm",
          "companyName": "联芯集成电路",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】会用 AutoCAD 查阅或修订厂务配电施工图纸"
        },
        {
          "companyId": "silan-xiamen",
          "companyName": "士兰集科 / 士兰明镓",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】会用 AutoCAD 查阅或修订厂务配电施工图纸"
        },
        {
          "companyId": "jomoo",
          "companyName": "九牧集团（智能工厂）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招明确优先项】熟练使用 AutoCAD（或 EPLAN）绘制与修订电气图纸"
        },
        {
          "companyId": "ttm-quanzhou",
          "companyName": "铁拓机械",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】官方任职要求第一条点名熟练使用 AutoCAD 绘制电气图纸"
        },
        {
          "companyId": "intretech",
          "companyName": "盈趣科技",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】会画简单工装电控原理图便于独立承担小型改造"
        },
        {
          "companyId": "intretech",
          "companyName": "盈趣科技",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】会用 AutoCAD 绘制设备接线图与面板布置图"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 明确要求】熟练使用 AutoCAD（或 EPLAN）绘制规范电气图纸与接线图"
        },
        {
          "companyId": "kinglong",
          "companyName": "金龙客车",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 要求】简章明确要求“掌握相关设计软件”，需熟练用 CAD 画电气原理图"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招简章明确要求】2027 校招明确要求掌握 CAD 等设计软件，需能规范绘电气图"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 要求】会使用 AutoCAD（或 EPLAN）绘制改造项目电气图纸"
        },
        {
          "companyId": "sinochem-quanzhou",
          "companyName": "中化泉州石化",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【工程资料底线】熟练用 AutoCAD 修改并归档厂区变配电及装置电气图纸"
        },
        {
          "companyId": "xiamen-tungsten",
          "companyName": "厦门钨业 / 厦钨新能",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【图档修改加分】技改调试中能独立使用 AutoCAD 或 EPLAN 更新修改局部接线图"
        },
        {
          "companyId": "xiamen-tungsten",
          "companyName": "厦门钨业 / 厦钨新能",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 明确要求】熟练使用 AutoCAD 或 EPLAN 绘制电气原理图、控制柜接线图与 BOM"
        },
        {
          "companyId": "quangong-qz",
          "companyName": "福建泉工股份",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 折算底线】熟悉 IEC/GB 电气制图规范，能完成标准化控制柜图纸绘制与修订"
        },
        {
          "companyId": "haiwell-xm",
          "companyName": "厦门海为科技（Haiwell）",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确点名】官网要求熟练 CAD 绘图，能辅助绘制标准电控柜与接线图"
        },
        {
          "companyId": "hengan-qz",
          "companyName": "恒安集团（晋江/泉州基地）",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【技改绘图加分】新设备改造与线号变更需同步修订电气原理图与端子图"
        },
        {
          "companyId": "huadian-xm",
          "companyName": "厦门华电开关",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】技术储备岗明文要求负责或协助 CAD/CAE 图纸绘制及开关柜电气设计软件应用"
        },
        {
          "companyId": "hprt-xm",
          "companyName": "厦门汉印实业",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【治具设计加分】绘制工装治具电控接线图与控制盒开孔图纸"
        },
        {
          "companyId": "dejishen-xm",
          "companyName": "德基申（厦门）电气",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 核心要求】明确负责“根据客户需求设计出配电终端二次电气和接线图纸”"
        },
        {
          "companyId": "siert-xm",
          "companyName": "厦门航天思尔特",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】会用 AutoCAD 或 EPLAN 进行基础电气制图与图纸修改"
        },
        {
          "companyId": "minghan-xm",
          "companyName": "厦门明翰电气",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】熟练掌握 CAD 等电气制图软件进行成套出图与改图"
        },
        {
          "companyId": "minghan-xm",
          "companyName": "厦门明翰电气",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网项目岗明确要求】熟练使用 CAD 等制图软件辅助项目技术支持"
        },
        {
          "companyId": "minghan-xm",
          "companyName": "厦门明翰电气",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网售前岗明确要求】熟练掌握 Office 办公软件及 CAD 查看与修改配电方案图"
        },
        {
          "companyId": "motic-electric-xm",
          "companyName": "麦克奥迪（厦门）电气",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 明确要求】仿真与研发岗位明确要求熟练使用 CAD 制图工具"
        },
        {
          "companyId": "eastasia-mach-xm",
          "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】设备主管与 IE 工程师均明文要求熟练使用 AutoCAD 制图软件"
        },
        {
          "companyId": "eastasia-mach-xm",
          "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【设计岗位底线】熟练使用 AutoCAD 绘制标准化电控柜图纸与接线图"
        },
        {
          "companyId": "wain-xm",
          "companyName": "厦门唯恩电气（WAIN）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】线束与新能源研发校招明确要求了解或快速学习 CAD 绘制 2D 图纸"
        },
        {
          "companyId": "qunfeng-qz",
          "companyName": "福建群峰机械",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【行业通用工具】第三方社招明确常用 AutoCAD、EPLAN 完成成套设备原理图与接线表绘制"
        },
        {
          "companyId": "xuji-xiamen",
          "companyName": "许继（厦门）智能电力设备",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【工程设计核心】熟练使用 AutoCAD（或 EPLAN）绘制及修改标准化电气二次图纸与端子表"
        }
      ]
    },
    {
      "name": "电路与模数电基础",
      "category": "基础理论",
      "companyCount": 31,
      "companyPct": 89,
      "mustCompanyCount": 27,
      "plusCompanyCount": 4,
      "roleCount": 5,
      "roleIds": [
        "ee-test",
        "equip-elec",
        "fab-equip",
        "plc-debug",
        "tech-support"
      ],
      "mustRoleCount": 48,
      "plusRoleCount": 6,
      "totalRoleMentions": 54,
      "evidences": [
        {
          "companyId": "kehua-data",
          "companyName": "科华数据",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】扎实掌握电路分析、二极管/MOS 管开关特性与基本运放电路"
        },
        {
          "companyId": "kehua-data",
          "companyName": "科华数据",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】具备扎实电路与模数电理论基础"
        },
        {
          "companyId": "abb-xiamen",
          "companyName": "ABB（厦门工业中心）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】扎实的电路与模数电理论基础"
        },
        {
          "companyId": "abb-xiamen",
          "companyName": "ABB（厦门工业中心）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】具备扎实电路与测控基础"
        },
        {
          "companyId": "hithium",
          "companyName": "海辰储能",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】扎实的电工学与基础电路理论"
        },
        {
          "companyId": "hithium",
          "companyName": "海辰储能",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】具备扎实电工学、电路或自动控制基础"
        },
        {
          "companyId": "hithium",
          "companyName": "海辰储能",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】扎实掌握电路分析、电力电子与自动控制原理"
        },
        {
          "companyId": "hongfa",
          "companyName": "宏发股份",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】扎实掌握电路分析、电磁铁/线圈吸合（磁路）与触点通断电基础"
        },
        {
          "companyId": "hongfa",
          "companyName": "宏发股份",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】扎实的电路基础与基本电气控制知识"
        },
        {
          "companyId": "schneider-xiamen",
          "companyName": "施耐德电气（厦门）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】具备扎实电路与电气设备基础知识"
        },
        {
          "companyId": "fara-electronics",
          "companyName": "法拉电子",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】扎实的电气、自动控制或机电一体化基础理论"
        },
        {
          "companyId": "fara-electronics",
          "companyName": "法拉电子",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】扎实的电路分析与电气控制理论功底"
        },
        {
          "companyId": "fara-electronics",
          "companyName": "法拉电子",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】深刻理解电容充放电、ESR、耐压与交流损耗等基础概念"
        },
        {
          "companyId": "tianma-xiamen",
          "companyName": "天马微电子（厦门）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】具备电工学、电路及基础自动控制知识"
        },
        {
          "companyId": "tianma-xiamen",
          "companyName": "天马微电子（厦门）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】电气工程及其自动化核心对口：扎实的电路与供配电基础"
        },
        {
          "companyId": "tianma-xiamen",
          "companyName": "天马微电子（厦门）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】掌握基础模拟/数字电路与常用电子元器件特性"
        },
        {
          "companyId": "sanan-opto",
          "companyName": "三安光电（厦门/泉州）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】具备扎实的电路分析、电工学与自动控制基础"
        },
        {
          "companyId": "sanan-opto",
          "companyName": "三安光电（厦门/泉州）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】电气工程及其自动化核心对口：扎实的电路与供配电基础"
        },
        {
          "companyId": "sanan-opto",
          "companyName": "三安光电（厦门/泉州）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】理解半导体器件伏安特性、功率器件基本参数与模电基础"
        },
        {
          "companyId": "uscxm",
          "companyName": "联芯集成电路",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【实习底线】扎实的电路、电子技术与自动控制工科基础"
        },
        {
          "companyId": "uscxm",
          "companyName": "联芯集成电路",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】电气工程及其自动化核心对口：扎实的电路与电力系统基础"
        },
        {
          "companyId": "silan-xiamen",
          "companyName": "士兰集科 / 士兰明镓",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习/校招底线】具备扎实的电路分析、电子技术与自动控制工科基础"
        },
        {
          "companyId": "silan-xiamen",
          "companyName": "士兰集科 / 士兰明镓",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】熟悉模拟/数字电路及功率器件（MOSFET/IGBT/SiC）基本电性"
        },
        {
          "companyId": "silan-xiamen",
          "companyName": "士兰集科 / 士兰明镓",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】电气工程及其自动化核心对口：扎实的电路与电力系统基础"
        },
        {
          "companyId": "jomoo",
          "companyName": "九牧集团（智能工厂）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招 JD 底线】本科电气工程/自动化专业对口，对电气参数与电路原理敏感"
        },
        {
          "companyId": "ttm-quanzhou",
          "companyName": "铁拓机械",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】全日制本科电气自动化/控制工程专业核心电路与控制基础"
        },
        {
          "companyId": "intretech",
          "companyName": "盈趣科技",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】能分析电子硬件供电、运放采样与控制板基础电路原理"
        },
        {
          "companyId": "intretech",
          "companyName": "盈趣科技",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】扎实的电路与模拟/数字电子技术基本功"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招/社招折算底线】扎实的电工电子基础，能分析 BMS 采样与电源供电基本电路"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】具备扎实电路、电力电子及电机拖动基础知识"
        },
        {
          "companyId": "kinglong",
          "companyName": "金龙客车",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】扎实的电路与电工电子基础，理解高低压供电回路与保护逻辑"
        },
        {
          "companyId": "kinglong",
          "companyName": "金龙客车",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】扎实掌握电路分析、电机学与电力电子基本原理"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】扎实电路与电机拖动基础，兼顾智能电控产品基础供电与驱动认知"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】理解智能小家电与净水设备直流供电、继电器驱动及传感采样电路"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招/社招折算底线】熟悉模拟/数字电路与开关电源基础，能协助硬件 Debug"
        },
        {
          "companyId": "sinochem-quanzhou",
          "companyName": "中化泉州石化",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【理论加分】扎实的三相交流电路、对称分量与功率因数补偿理论基础"
        },
        {
          "companyId": "xiamen-tungsten",
          "companyName": "厦门钨业 / 厦钨新能",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【理论底线】扎实的三相交流配电、功率因数与工业控制基础"
        },
        {
          "companyId": "quangong-qz",
          "companyName": "福建泉工股份",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【工科本科底线】扎实的强弱电隔离、三相功率配电及自动化控制原理基础"
        },
        {
          "companyId": "haiwell-xm",
          "companyName": "厦门海为科技（Haiwell）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网硬件/测试底线】扎实的数字电路、模拟信号调理及单片机/电源基础"
        },
        {
          "companyId": "hengan-qz",
          "companyName": "恒安集团（晋江/泉州基地）",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【工科基础】理解强弱电隔离、模拟量 4–20mA 抗干扰接地与电源分配"
        },
        {
          "companyId": "hprt-xm",
          "companyName": "厦门汉印实业",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【北森 JD 明确要求】J10435/J10022 均要求“具备良好的数字、模拟电路基础”并熟悉常用电子元器件"
        },
        {
          "companyId": "hprt-xm",
          "companyName": "厦门汉印实业",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【工科底座】具备基础电路知识有助于理解硬件工程师给出的根因定位结论"
        },
        {
          "companyId": "dejishen-xm",
          "companyName": "德基申（厦门）电气",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【采样与保护基础】理解零序/相序电流互感器采样信号调理及后备电源充放电管理电路"
        },
        {
          "companyId": "dejishen-xm",
          "companyName": "德基申（厦门）电气",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【终端测试底线】理解模拟量电压电流采集精度、功率因数计算及蓄电池充放电管理电路"
        },
        {
          "companyId": "siert-xm",
          "companyName": "厦门航天思尔特",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】掌握直流 24 V 控制回路与三相交流供电基本原理"
        },
        {
          "companyId": "minghan-xm",
          "companyName": "厦门明翰电气",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【电力系统底线】掌握三相交流电路、功率因数与保护整定基本计算逻辑"
        },
        {
          "companyId": "evada-xm",
          "companyName": "厦门爱维达电子",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】掌握模电、数电基本原理，能读懂开关电源驱动与采样电路"
        },
        {
          "companyId": "evada-xm",
          "companyName": "厦门爱维达电子",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】扎实的模电、数电与电路分析理论功底"
        },
        {
          "companyId": "evada-xm",
          "companyName": "厦门爱维达电子",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网校招明确要求】本科电气/电子专业，熟悉模拟与数字电路基础原理"
        },
        {
          "companyId": "motic-electric-xm",
          "companyName": "麦克奥迪（厦门）电气",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【工科本科底线】扎实的电路、电磁场与电气工程基础理论功底"
        },
        {
          "companyId": "motic-electric-xm",
          "companyName": "麦克奥迪（厦门）电气",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【测试理论底线】理解高电压测量分压原理、电容电流与绝缘介质损耗基本概念"
        },
        {
          "companyId": "fourfaith-xm",
          "companyName": "厦门四信（四信数字科技）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【终端测试底线】理解嵌入式通信终端直流供电、RS485/以太网接口保护与隔离电路基础"
        },
        {
          "companyId": "wain-xm",
          "companyName": "厦门唯恩电气（WAIN）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【工科底座】理解大电流压降、接触电阻发热及信号传输干扰等电学基础"
        },
        {
          "companyId": "qunfeng-qz",
          "companyName": "福建群峰机械",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【理论底座】扎实的三相交流配电、电拖控制与电磁抗干扰基础知识"
        }
      ]
    },
    {
      "name": "示波器与万用表实操",
      "category": "仪器测试",
      "companyCount": 26,
      "companyPct": 74,
      "mustCompanyCount": 20,
      "plusCompanyCount": 6,
      "roleCount": 4,
      "roleIds": [
        "ee-test",
        "equip-elec",
        "tech-support",
        "plc-debug"
      ],
      "mustRoleCount": 20,
      "plusRoleCount": 11,
      "totalRoleMentions": 31,
      "evidences": [
        {
          "companyId": "kehua-data",
          "companyName": "科华数据",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】会用示波器测电源纹波/触发抓波形、用万用表测通断压降"
        },
        {
          "companyId": "abb-xiamen",
          "companyName": "ABB（厦门工业中心）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】熟悉万用表、示波器等实验室常规仪器基本操作"
        },
        {
          "companyId": "hithium",
          "companyName": "海辰储能",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】熟悉万用表、示波器等实验室基础仪器操作"
        },
        {
          "companyId": "hongfa",
          "companyName": "宏发股份",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】会用示波器抓继电器吸合/释放波形与弹跳时间，会用万用表测接触电阻"
        },
        {
          "companyId": "schneider-xiamen",
          "companyName": "施耐德电气（厦门）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】掌握万用表等常规电气测试仪表使用，动手能力强"
        },
        {
          "companyId": "fara-electronics",
          "companyName": "法拉电子",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】熟练使用万用表、LCR/示波器等常规电测仪器"
        },
        {
          "companyId": "tianma-xiamen",
          "companyName": "天马微电子（厦门）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】熟练操作万用表、示波器排查测试治具与信号异常"
        },
        {
          "companyId": "sanan-opto",
          "companyName": "三安光电（厦门/泉州）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】熟练操作万用表、示波器等电测仪器辅助定位测试治具异常"
        },
        {
          "companyId": "silan-xiamen",
          "companyName": "士兰集科 / 士兰明镓",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】熟练使用示波器、万用表等电测仪器调试测试硬件与治具信号"
        },
        {
          "companyId": "intretech",
          "companyName": "盈趣科技",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 明确要求】熟练使用示波器、万用表、信号发生器等常规电子测试仪器"
        },
        {
          "companyId": "intretech",
          "companyName": "盈趣科技",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】会动手上电排查电源轨电压、纹波与信号通断"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 折算底线】熟练操作示波器、万用表等常规仪器抓测驱动、纹波与异常保护波形"
        },
        {
          "companyId": "kinglong",
          "companyName": "金龙客车",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【车企电调/测试底线】能用万用表测绝缘/通断，并用示波器观察电机 PWM 或 CAN 波形"
        },
        {
          "companyId": "kinglong",
          "companyName": "金龙客车",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【一线排故加分】熟练用万用表/诊断仪现场排查短路、虚接与绝缘报警"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【测试实验室底线】能熟练用万用表、示波器测量电源纹波、负载切换及控制信号异常"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 明确底线】熟练操作示波器、信号发生器、万用表测量显示主板与电源板信号"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【故障复现加分】实验室检测客退不良主板与电源需熟练使用万用表与示波器"
        },
        {
          "companyId": "sinochem-quanzhou",
          "companyName": "中化泉州石化",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【回路校准加分】熟练用万用表测量 24VDC 回路电压与 4–20mA 标准电流信号"
        },
        {
          "companyId": "haiwell-xm",
          "companyName": "厦门海为科技（Haiwell）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】会使用示波器、万用表、逻辑分析仪等常规硬件调试与测量工具"
        },
        {
          "companyId": "huadian-xm",
          "companyName": "厦门华电开关",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【试验加分】辅助测试断路器分合闸线圈电压波形、机械特性及二次回路通断排查"
        },
        {
          "companyId": "hprt-xm",
          "companyName": "厦门汉印实业",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【板级测试底线】用于抓取步进电机/热敏打印头驱动 PWM 波形、电源上电时序与纹波异常"
        },
        {
          "companyId": "dejishen-xm",
          "companyName": "德基申（厦门）电气",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【试验仪器底线】配合检测控制电源波形、机械特性动作时序与二次回路导通绝缘"
        },
        {
          "companyId": "minghan-xm",
          "companyName": "厦门明翰电气",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【现场试验加分】熟悉万用表、继保测试仪等常用电力检测仪表使用"
        },
        {
          "companyId": "evada-xm",
          "companyName": "厦门爱维达电子",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【测试核心底线】会用示波器测电源纹波、PWM 驱动波形与功率器件开关电压电流应力"
        },
        {
          "companyId": "evada-xm",
          "companyName": "厦门爱维达电子",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【现场调试加分】会用万用表核对现场输入输出电压、相序与接地"
        },
        {
          "companyId": "motic-electric-xm",
          "companyName": "麦克奥迪（厦门）电气",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实验室通用技能】会用示波器与万用表辅助检测采集信号与控制回路通断"
        },
        {
          "companyId": "eastasia-mach-xm",
          "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【试车台架加分】用万用表/钳形表/示波器辅助排查变频器报障与三相电流不平衡"
        },
        {
          "companyId": "fourfaith-xm",
          "companyName": "厦门四信（四信数字科技）",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【硬件初查加分】实验室复现客户退返终端供电/接口问题时需用万用表与示波器辅助查验"
        },
        {
          "companyId": "fourfaith-xm",
          "companyName": "厦门四信（四信数字科技）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【硬件验证底线】用万用表、示波器检测终端电源跌落、复位波形与串口电平质量"
        },
        {
          "companyId": "wain-xm",
          "companyName": "厦门唯恩电气（WAIN）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实验室检测加分】使用万用表、毫欧表或耐压仪协助完成连接器导通与电性能检验"
        },
        {
          "companyId": "xuji-xiamen",
          "companyName": "许继（厦门）智能电力设备",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【产线试验必备】熟练使用万用表查线通断/对地绝缘，并会用示波器观察分合闸激励信号"
        }
      ]
    },
    {
      "name": "主流 PLC 编程（西门子/三菱等）",
      "category": "PLC与自动化",
      "companyCount": 26,
      "companyPct": 74,
      "mustCompanyCount": 16,
      "plusCompanyCount": 10,
      "roleCount": 4,
      "roleIds": [
        "equip-elec",
        "plc-debug",
        "tech-support",
        "fab-equip"
      ],
      "mustRoleCount": 17,
      "plusRoleCount": 27,
      "totalRoleMentions": 44,
      "evidences": [
        {
          "companyId": "nflg",
          "companyName": "南方路机",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】了解西门子 S7-1200/1500 或三菱基本梯形图逻辑即可明显加分"
        },
        {
          "companyId": "nflg",
          "companyName": "南方路机",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【实习底线】掌握至少一种主流 PLC（西门子/三菱）基础编程思维与 I/O 概念"
        },
        {
          "companyId": "nflg",
          "companyName": "南方路机",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】会看 PLC 在线状态监控排查信号断点"
        },
        {
          "companyId": "abb-xiamen",
          "companyName": "ABB（厦门工业中心）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】懂西门子/ABB AC500 等 PLC 基础逻辑大加分"
        },
        {
          "companyId": "hithium",
          "companyName": "海辰储能",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】熟悉西门子/三菱 PLC 编程或工业机器人基础者极优先"
        },
        {
          "companyId": "hongfa",
          "companyName": "宏发股份",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】懂三菱/西门子/欧姆龙 PLC 基础控制逻辑极受自动化部门欢迎"
        },
        {
          "companyId": "hongfa",
          "companyName": "宏发股份",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】会在线看 PLC I/O 状态辅助查产线卡料/停机极加分"
        },
        {
          "companyId": "fara-electronics",
          "companyName": "法拉电子",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【官网明确优先项】掌握 PLC 编程（梯形图或 ST 语言）者优先考虑"
        },
        {
          "companyId": "fara-electronics",
          "companyName": "法拉电子",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】掌握 PLC 基础控制逻辑在技改方向非常吃香"
        },
        {
          "companyId": "tianma-xiamen",
          "companyName": "天马微电子（厦门）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】熟悉 PLC 逻辑或传感器信号诊断在设备科非常加分"
        },
        {
          "companyId": "sanan-opto",
          "companyName": "三安光电（厦门/泉州）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】熟悉 PLC 控制逻辑或自动化机台数控基础在设备科很加分"
        },
        {
          "companyId": "uscxm",
          "companyName": "联芯集成电路",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】在校有 PLC 编程或电气控制实战项目经历在 EE 面试很加分"
        },
        {
          "companyId": "silan-xiamen",
          "companyName": "士兰集科 / 士兰明镓",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】熟悉 PLC 控制逻辑或工业自动化机电控制项目在设备岗面试加分"
        },
        {
          "companyId": "jomoo",
          "companyName": "九牧集团（智能工厂）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】官方岗位明确优先与核心要求：掌握西门子/三菱 PLC 基础与程序逻辑"
        },
        {
          "companyId": "jomoo",
          "companyName": "九牧集团（智能工厂）",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【校招明确优先项】JD 明确写出「掌握 CAD、PLC 基础者优先」"
        },
        {
          "companyId": "ttm-quanzhou",
          "companyName": "铁拓机械",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】了解西门子等主流 PLC 基础有助于与研发三部程序编写无缝协同"
        },
        {
          "companyId": "ttm-quanzhou",
          "companyName": "铁拓机械",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 折算底线】研发三部职责明确包含 PLC 程序编写与运行调试"
        },
        {
          "companyId": "ttm-quanzhou",
          "companyName": "铁拓机械",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】会通过 PLC 在线监控与 HMI 报警记录定位控制逻辑卡点"
        },
        {
          "companyId": "intretech",
          "companyName": "盈趣科技",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 要求】熟悉 PLC 控制逻辑与非标自动化设备联调"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【智能设备加分】具备西门子/三菱等 PLC 基础，能看懂程序报警点更受制造部青睐"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 要求】熟悉西门子/三菱等主流 PLC 编程逻辑与产线设备控制联调"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【PLC 电控设计明确加分】建霖非标产线同时看重画图+PLC 联调一体化能力"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开岗位核心】熟悉西门子或三菱 PLC 梯形图逻辑、定时计数及安全互锁编程"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【智能产线加分】能联机看懂 PLC 监控状态与报警点位在智能工厂非常实用"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【设备工程加分】熟悉三菱/西门子/欧姆龙 PLC 基础以辅助产线自动化设备排故"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 要求】掌握三菱/西门子/欧姆龙等主流 PLC 逻辑编程与联机监控"
        },
        {
          "companyId": "sinochem-quanzhou",
          "companyName": "中化泉州石化",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【自控折算底线】掌握顺控、联锁逻辑与数字/模拟量信号处理，便于向化工 DCS/ESD 迁移"
        },
        {
          "companyId": "xiamen-tungsten",
          "companyName": "厦门钨业 / 厦钨新能",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开岗位核心底线】精通西门子/三菱等主流 PLC 逻辑编程、联机监控与产线程序优化"
        },
        {
          "companyId": "xiamen-tungsten",
          "companyName": "厦门钨业 / 厦钨新能",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【高级排故加分】能联机查看 PLC 监控状态与报警地址大幅缩短停机排查时间"
        },
        {
          "companyId": "quangong-qz",
          "companyName": "福建泉工股份",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确衔接】熟悉西门子 S7-1200/1500（TIA Portal）能大幅提升与控制程序设计的协同效率"
        },
        {
          "companyId": "quangong-qz",
          "companyName": "福建泉工股份",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确点名】官网明确要求精通西门子 TIA Portal（S7-1200/1500）等 PLC 编程软件"
        },
        {
          "companyId": "quangong-qz",
          "companyName": "福建泉工股份",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【售后排故加分】能联机查看博途监控变量或配合远程运维平台快速定位程序报警原因"
        },
        {
          "companyId": "haiwell-xm",
          "companyName": "厦门海为科技（Haiwell）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】熟练 PLC 编程与调试（懂西门子/三菱逻辑即可快速迁移海为 PLC，熟悉海为生态更优）"
        },
        {
          "companyId": "haiwell-xm",
          "companyName": "厦门海为科技（Haiwell）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【核心职责底线】理解 PLC 梯形图、定时器/计数器/PID 及指令逻辑才能帮客户快速排错"
        },
        {
          "companyId": "hengan-qz",
          "companyName": "恒安集团（晋江/泉州基地）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【校招简章加分】会看 PLC 在线监控梯形图与 IO 状态可显著提升车间排故效率"
        },
        {
          "companyId": "hengan-qz",
          "companyName": "恒安集团（晋江/泉州基地）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【自动化核心】熟练掌握西门子 S7 系列、三菱或欧姆龙等主流 PLC 逻辑编程与硬件组态"
        },
        {
          "companyId": "hprt-xm",
          "companyName": "厦门汉印实业",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【产线自动化加分】用于理解同安基地自动装配、老化与包装线体 PLC 控制逻辑"
        },
        {
          "companyId": "siert-xm",
          "companyName": "厦门航天思尔特",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】熟悉西门子/三菱等主流 PLC 基础编程与控制逻辑"
        },
        {
          "companyId": "siert-xm",
          "companyName": "厦门航天思尔特",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算加分】能在线监控 PLC 信号状态可显著缩短排故时间"
        },
        {
          "companyId": "minghan-xm",
          "companyName": "厦门明翰电气",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【工控业务底线】了解工控系统常见 PLC 逻辑控制与 I/O 信号调试"
        },
        {
          "companyId": "eastasia-mach-xm",
          "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【新厂产线升级加分】同翔新基地自动化产线与试车系统涉及 PLC 信号联锁排查"
        },
        {
          "companyId": "eastasia-mach-xm",
          "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【电控线索要求】第三方电气工程师线索涉及 PLC 原理与联控逻辑调试"
        },
        {
          "companyId": "fourfaith-xm",
          "companyName": "厦门四信（四信数字科技）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【联调适配底线】了解主流 PLC 数据区地址与通讯配置（注：四信不以编写复杂产线 PLC 控制为主业，而是做网关数据采集对接）"
        },
        {
          "companyId": "qunfeng-qz",
          "companyName": "福建群峰机械",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【重工产线核心】大型砌块/固废整线高度依赖主流 PLC 逻辑与安全联锁（企业主力品牌面试时确认）"
        }
      ]
    },
    {
      "name": "Modbus / CAN / RS485 通信",
      "category": "通信协议",
      "companyCount": 23,
      "companyPct": 66,
      "mustCompanyCount": 3,
      "plusCompanyCount": 20,
      "roleCount": 4,
      "roleIds": [
        "tech-support",
        "plc-debug",
        "ee-test",
        "equip-elec"
      ],
      "mustRoleCount": 5,
      "plusRoleCount": 26,
      "totalRoleMentions": 31,
      "evidences": [
        {
          "companyId": "kehua-data",
          "companyName": "科华数据",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】懂 RS485/Modbus/CAN 基本概念，上手后台监控调试更快"
        },
        {
          "companyId": "abb-xiamen",
          "companyName": "ABB（厦门工业中心）",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】数字化运营方向了解 Modbus/Profinet/IEC 61850 概念大加分"
        },
        {
          "companyId": "jomoo",
          "companyName": "九牧集团（智能工厂）",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】了解 Modbus/Profinet 等工业现场总线与仪表通信调试"
        },
        {
          "companyId": "ttm-quanzhou",
          "companyName": "铁拓机械",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】了解工业现场称重仪表、温控器与 PLC 之间的串口/总线通信"
        },
        {
          "companyId": "intretech",
          "companyName": "盈趣科技",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 加分】熟悉工业现场总线与仪器串口通信协议更易切入 ITTS 集成"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【联调加分】熟悉 Modbus/RS485 或电池测试常用的 CAN 通信协议"
        },
        {
          "companyId": "kinglong",
          "companyName": "金龙客车",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【三电测试核心加分】整车 VCU/BMS/MCU 全靠 CAN（J1939/UDS）总线通信，懂 CAN 报文非常吃香"
        },
        {
          "companyId": "kinglong",
          "companyName": "金龙客车",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【整车电控加分】了解车载 CAN 总线物理层终端电阻与网络拓扑"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【数字化加分】了解 Modbus/RS485 或以太网协议对接 MES 数据采集与机器人通信"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【联调加分】了解串口/Modbus 与工业以太网通信以便对接扫码枪、治具与 MES"
        },
        {
          "companyId": "sinochem-quanzhou",
          "companyName": "中化泉州石化",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【仪控通信加分】理解现场总线、Modbus 与串口通信在大型炼化系统子站集成中的作用"
        },
        {
          "companyId": "xiamen-tungsten",
          "companyName": "厦门钨业 / 厦钨新能",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【智能工厂重点】公开岗位明确涉及 Profinet/Modbus 与 OPC UA/MQTT 对接 MES 系统"
        },
        {
          "companyId": "quangong-qz",
          "companyName": "福建泉工股份",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】具备一定工业网络系统集成与现场总线/串口通信组建经验很加分"
        },
        {
          "companyId": "haiwell-xm",
          "companyName": "厦门海为科技（Haiwell）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【工控原厂核心】PLC、HMI、网关（Cloud Box）与第三方仪表/变频器联动高度依赖 Modbus-RTU/TCP 与 RS-485"
        },
        {
          "companyId": "haiwell-xm",
          "companyName": "厦门海为科技（Haiwell）",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【高频咨询点】工业现场咨询量最大的正是 PLC 与第三方变频器/仪表的串口及以太网通信"
        },
        {
          "companyId": "haiwell-xm",
          "companyName": "厦门海为科技（Haiwell）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【工控测试加分】能用串口助手/逻辑分析仪抓取 RS-485/Modbus 报文验证通信丢包与抗干扰性"
        },
        {
          "companyId": "hengan-qz",
          "companyName": "恒安集团（晋江/泉州基地）",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【智能工厂加分】用于打通底层 PLC、仪表传感器、码垛机器人与 SCADA 数据采集网关"
        },
        {
          "companyId": "huadian-xm",
          "companyName": "厦门华电开关",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【智能配电加分】华电已推出配网自动化与 iEDS 智能专家诊断系统，了解工业通信更易跟进智能化项目"
        },
        {
          "companyId": "hprt-xm",
          "companyName": "厦门汉印实业",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【工业集成加分】工业打码机、商用衡器与产线自动化设备常通过 RS232/RS485/以太网与上位机/PLC 互联"
        },
        {
          "companyId": "dejishen-xm",
          "companyName": "德基申（厦门）电气",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【配电自动化加分】FTU/DTU 通过现场总线、以太网或 RS485 与后台主站及子单元实现遥信遥测遥控交互"
        },
        {
          "companyId": "dejishen-xm",
          "companyName": "德基申（厦门）电气",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【主站联调加分】DG-F100/DG-D200 均需与配电主站进行遥测/遥信/遥控通信配置与故障录波调阅"
        },
        {
          "companyId": "dejishen-xm",
          "companyName": "德基申（厦门）电气",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【规约验证加分】配合试验室联调配电终端多通信规约转发、对时及主站遥信上送"
        },
        {
          "companyId": "siert-xm",
          "companyName": "厦门航天思尔特",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算加分】了解工业现场总线或串口通信便于对接机器人与上位机"
        },
        {
          "companyId": "siert-xm",
          "companyName": "厦门航天思尔特",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算加分】了解串口/现场总线通信排查设备联机故障"
        },
        {
          "companyId": "minghan-xm",
          "companyName": "厦门明翰电气",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【配网终端加分】明翰自动化研发 DTU/TTU 与通讯管理终端，懂 Modbus/RS485 极加分"
        },
        {
          "companyId": "evada-xm",
          "companyName": "厦门爱维达电子",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【微模块监控加分】懂 UPS 与数据中心监控常用的 RS485/Modbus 协议更易上手"
        },
        {
          "companyId": "eastasia-mach-xm",
          "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【多机联控加分】空压机控制器与变频器、物联网监控模块之间广泛采用 RS485/Modbus 通讯"
        },
        {
          "companyId": "fourfaith-xm",
          "companyName": "厦门四信（四信数字科技）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【核心业务底线】四信核心产品即工业数传 DTU、网关与电力终端，RS485/Modbus 及电力规约联调最关键"
        },
        {
          "companyId": "fourfaith-xm",
          "companyName": "厦门四信（四信数字科技）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【通信终端核心】熟练使用串口调试助手、Modbus 主从模拟工具验证数据透传与帧校验"
        },
        {
          "companyId": "fourfaith-xm",
          "companyName": "厦门四信（四信数字科技）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【工业网关核心】工业网关与下位机 PLC 对接高度依赖 Modbus-RTU/TCP、串口与工业以太网"
        },
        {
          "companyId": "xuji-xiamen",
          "companyName": "许继（厦门）智能电力设备",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【智能站加分】智能开关设备涉及在线监测与测控装置 RS-485/通信规约联调"
        }
      ]
    },
    {
      "name": "客户沟通与现场抗压",
      "category": "工程与软实力",
      "companyCount": 22,
      "companyPct": 63,
      "mustCompanyCount": 22,
      "plusCompanyCount": 0,
      "roleCount": 1,
      "roleIds": [
        "tech-support"
      ],
      "mustRoleCount": 22,
      "plusRoleCount": 0,
      "totalRoleMentions": 22,
      "evidences": [
        {
          "companyId": "kehua-data",
          "companyName": "科华数据",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】表达清晰、有服务意识、跨部门协作积极"
        },
        {
          "companyId": "nflg",
          "companyName": "南方路机",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【实习底线】沟通踏实、抗压、能接受未来转正后高频全国/海外出差"
        },
        {
          "companyId": "abb-xiamen",
          "companyName": "ABB（厦门工业中心）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】逻辑清晰、细心、具备良好跨部门协作与服务意识"
        },
        {
          "companyId": "hithium",
          "companyName": "海辰储能",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【实习底线】表达条理清楚、抗压、有方案呈现能力"
        },
        {
          "companyId": "schneider-xiamen",
          "companyName": "施耐德电气（厦门）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】逻辑清晰、善于协作沟通、注重响应闭环"
        },
        {
          "companyId": "ttm-quanzhou",
          "companyName": "铁拓机械",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 折算底线】负责现场用户培训与技术答疑，需沟通稳健且抗压"
        },
        {
          "companyId": "kinglong",
          "companyName": "金龙客车",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【售后岗底线】面对公交公司或海外客户运营车辆停驶压力，具备稳健沟通与现场推进力"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【CQE/支持底线】对接 B 端品牌客户或维修站点客诉时需条理清晰、抗压稳健"
        },
        {
          "companyId": "quangong-qz",
          "companyName": "福建泉工股份",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】面向大客户与代理商提供技能培训与技术支持，需吃苦耐劳、抗压并适应出差"
        },
        {
          "companyId": "haiwell-xm",
          "companyName": "厦门海为科技（Haiwell）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【核心职责底线】需承接客户热线/微信客服咨询与培训讲解，要求耐心清晰、抗压稳健"
        },
        {
          "companyId": "huadian-xm",
          "companyName": "厦门华电开关",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】需对接电网/海外客户答疑、组织工厂培训及处理现场突发服务需求"
        },
        {
          "companyId": "hprt-xm",
          "companyName": "厦门汉印实业",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【北森 JD 明确要求】J10441 明确要求“良好的抗压性、沟通逻辑，做好客户品质与厂内品质的沟通”"
        },
        {
          "companyId": "dejishen-xm",
          "companyName": "德基申（厦门）电气",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】要求“沟通能力好、语言表达佳、具备给客户介绍产品的能力，适应短时间临时出差”"
        },
        {
          "companyId": "siert-xm",
          "companyName": "厦门航天思尔特",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】表达清晰、有服务意识，能适应项目现场节奏"
        },
        {
          "companyId": "minghan-xm",
          "companyName": "厦门明翰电气",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网双岗明确要求】沟通协调能力强、抗压好、执行力强"
        },
        {
          "companyId": "evada-xm",
          "companyName": "厦门爱维达电子",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网双岗明确要求】善于沟通表达、逻辑清晰，具备客户现场协调与抗压潜质"
        },
        {
          "companyId": "motic-electric-xm",
          "companyName": "麦克奥迪（厦门）电气",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招管培明确要求】沟通表达清晰、逻辑有条理，具备较强的抗压与跨部门协调能力"
        },
        {
          "companyId": "eastasia-mach-xm",
          "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】售前应用工程师明文要求良好的口头及书面表达、沟通与服务意识"
        },
        {
          "companyId": "fourfaith-xm",
          "companyName": "厦门四信（四信数字科技）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【技术支持底线】面向电力与行业集成商客户解答技术咨询，需逻辑清晰、响应及时"
        },
        {
          "companyId": "wain-xm",
          "companyName": "厦门唯恩电气（WAIN）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【应用销售底线】具备良好的工科技术表达、大客户沟通与跨部门协同能力"
        },
        {
          "companyId": "qunfeng-qz",
          "companyName": "福建群峰机械",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【售服底线】面对工地与建材厂客户停机催促需沉着沟通、有条理地引导远程排查"
        },
        {
          "companyId": "xuji-xiamen",
          "companyName": "许继（厦门）智能电力设备",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【央企服务底线】面向国网/南网及大型工程业主，具备清晰严谨的技术交流与抗压素养"
        }
      ]
    },
    {
      "name": "英语读写与技术交流",
      "category": "工程与软实力",
      "companyCount": 20,
      "companyPct": 57,
      "mustCompanyCount": 5,
      "plusCompanyCount": 15,
      "roleCount": 5,
      "roleIds": [
        "tech-support",
        "equip-elec",
        "ee-test",
        "fab-equip",
        "plc-debug"
      ],
      "mustRoleCount": 12,
      "plusRoleCount": 21,
      "totalRoleMentions": 33,
      "evidences": [
        {
          "companyId": "kehua-data",
          "companyName": "科华数据",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】海外技术支持实习方向看重英语读写与口语"
        },
        {
          "companyId": "abb-xiamen",
          "companyName": "ABB（厦门工业中心）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】具备良好英语读写能力，能看懂英文产品手册与处理英文邮件"
        },
        {
          "companyId": "abb-xiamen",
          "companyName": "ABB（厦门工业中心）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】能读懂英文测试规范与系统界面"
        },
        {
          "companyId": "abb-xiamen",
          "companyName": "ABB（厦门工业中心）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】外企核心门槛：能顺畅阅读英文技术文档并撰写英文邮件"
        },
        {
          "companyId": "hithium",
          "companyName": "海辰储能",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】海外储能支持方向看重 CET-6 与英语听说读写"
        },
        {
          "companyId": "schneider-xiamen",
          "companyName": "施耐德电气（厦门）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】能看懂英文 SOP、图纸标注与测试系统界面（HR 面可能简短切英文）"
        },
        {
          "companyId": "schneider-xiamen",
          "companyName": "施耐德电气（厦门）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】商业/技术支持类外企实习重视英文读写与基本口语交流"
        },
        {
          "companyId": "tianma-xiamen",
          "companyName": "天马微电子（厦门）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】部分机台界面为英文且 AI 面试可能含英文简介环节"
        },
        {
          "companyId": "sanan-opto",
          "companyName": "三安光电（厦门/泉州）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】能看懂英文测试机台界面与半导体器件 Datasheet"
        },
        {
          "companyId": "uscxm",
          "companyName": "联芯集成电路",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【实习底线】台资背景晶圆厂，能读懂英文设备界面、英文 SOP 与部分英文测评"
        },
        {
          "companyId": "uscxm",
          "companyName": "联芯集成电路",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】能阅读进口高低压设备英文技术说明书与监控界面"
        },
        {
          "companyId": "silan-xiamen",
          "companyName": "士兰集科 / 士兰明镓",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【校招明确项】简章要求投递附四六级，能读懂进口机台英文界面与手册"
        },
        {
          "companyId": "silan-xiamen",
          "companyName": "士兰集科 / 士兰明镓",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】能看懂英文芯片 Datasheet 与进口测试机台技术手册"
        },
        {
          "companyId": "ttm-quanzhou",
          "companyName": "铁拓机械",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 拓展项】官网售后岗位涵盖海外“一带一路”市场支持，基础英文看图读手册加分"
        },
        {
          "companyId": "kinglong",
          "companyName": "金龙客车",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【海外售后核心加分】大金龙出口全球 150 余国，海外技术支持看重英语或西/法/俄等外语沟通"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【外资/品牌客户加分】阅读海外品牌（Philips/AOC）英文规格书与标准，部分岗位要求 CET-4"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【厦门机器人/自动化线索加分】部分公开线索明确要求 CET-4 以阅读进口设备/机器人手册"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【国际品牌支持加分】冠捷服务全球品牌客户，英文技术邮件与报告写作很加分"
        },
        {
          "companyId": "sinochem-quanzhou",
          "companyName": "中化泉州石化",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招简章明确硬门槛】2026/2027 校招明确要求 CET-4 ≥ 425 分（或同等官方外语证明）"
        },
        {
          "companyId": "sinochem-quanzhou",
          "companyName": "中化泉州石化",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招简章明确硬门槛】CET-4 ≥ 425 分硬性要求，同时便于阅读进口仪表与 DCS 英文手册"
        },
        {
          "companyId": "sinochem-quanzhou",
          "companyName": "中化泉州石化",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招硬门槛】CET-4 ≥ 425 分，且涉及进口大型机组配套电气资料阅读"
        },
        {
          "companyId": "quangong-qz",
          "companyName": "福建泉工股份",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【海外市场加分】公司产品销往海外 120+ 国家和地区（含德国策尼特体系），懂英语调试沟通极具外派竞争优势"
        },
        {
          "companyId": "haiwell-xm",
          "companyName": "厦门海为科技（Haiwell）",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【本地 JD 明确加分】海为产品远销海外十余国，招聘明确标注“具备较好英语能力者待遇从优”"
        },
        {
          "companyId": "huadian-xm",
          "companyName": "厦门华电开关",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 27 届统考要求】技术储备工程师与校招简章全部明文要求“良好的英语听说读写能力”"
        },
        {
          "companyId": "huadian-xm",
          "companyName": "厦门华电开关",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】过程质量工程师直接负责海外项目质量管理与 FAT 沟通，要求良好英语听说读写"
        },
        {
          "companyId": "huadian-xm",
          "companyName": "厦门华电开关",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 硬性要求】服务中心与海外业务岗面向全球五大洲项目，明确要求良好英语听说读写能力"
        },
        {
          "companyId": "hprt-xm",
          "companyName": "厦门汉印实业",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【全球化加分】汉印产品出口 100+ 国家，英文手册读写与海外技术对接需求持续存在"
        },
        {
          "companyId": "motic-electric-xm",
          "companyName": "麦克奥迪（厦门）电气",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【外企客户协同加分】产品直供 ABB 等国际一线电力装备大厂，能看懂 IEC 高压标准原文优先"
        },
        {
          "companyId": "motic-electric-xm",
          "companyName": "麦克奥迪（厦门）电气",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【国际客户加分】公司长期配套国内外一线输配电巨头，英文技术文档读写能力突出者占优"
        },
        {
          "companyId": "wain-xm",
          "companyName": "厦门唯恩电气（WAIN）",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【海外布局加分】公司在德、新、美、泰均设全资子公司，懂英文规格书很加分"
        },
        {
          "companyId": "qunfeng-qz",
          "companyName": "福建群峰机械",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【海外市场加分】产品销往全球 100+ 国家和地区，英语或小语种能力对海外技术支持极为加分"
        },
        {
          "companyId": "xuji-xiamen",
          "companyName": "许继（厦门）智能电力设备",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【集团海外业务加分】能看懂 IEC 开关设备英文标准及海外项目技术规范"
        },
        {
          "companyId": "xuji-xiamen",
          "companyName": "许继（厦门）智能电力设备",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【国际业务加分】许继集团同步招收国际营销与国际商务支持，英文技术读写有助拓宽机会"
        }
      ]
    },
    {
      "name": "机械识图与气动液压基础",
      "category": "产线设备运维",
      "companyCount": 20,
      "companyPct": 57,
      "mustCompanyCount": 2,
      "plusCompanyCount": 18,
      "roleCount": 3,
      "roleIds": [
        "fab-equip",
        "tech-support",
        "plc-debug"
      ],
      "mustRoleCount": 2,
      "plusRoleCount": 20,
      "totalRoleMentions": 22,
      "evidences": [
        {
          "companyId": "abb-xiamen",
          "companyName": "ABB（厦门工业中心）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】能看懂基础机械图或了解气动元件更优"
        },
        {
          "companyId": "hithium",
          "companyName": "海辰储能",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】能看懂简单机械装配图与气动回路"
        },
        {
          "companyId": "hongfa",
          "companyName": "宏发股份",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】熟悉气缸、电磁阀等自动化装配常用气动元件"
        },
        {
          "companyId": "fara-electronics",
          "companyName": "法拉电子",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】能看懂基本工装机械图、了解气缸与张力控制基础更优"
        },
        {
          "companyId": "tianma-xiamen",
          "companyName": "天马微电子（厦门）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】懂基础机械传动、气动/真空阀门元件更易上手"
        },
        {
          "companyId": "sanan-opto",
          "companyName": "三安光电（厦门/泉州）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】懂基础机械传动、真空与气动阀门元件更易上手机台维护"
        },
        {
          "companyId": "uscxm",
          "companyName": "联芯集成电路",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】懂机械拆装、真空泵或气动控制原理上手更快"
        },
        {
          "companyId": "silan-xiamen",
          "companyName": "士兰集科 / 士兰明镓",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】了解机械传动、真空系统与气动阀门控制上手更快"
        },
        {
          "companyId": "jomoo",
          "companyName": "九牧集团（智能工厂）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】熟悉气动电磁阀、气缸及机械传动结构维护更易上手黑灯工厂机台"
        },
        {
          "companyId": "ttm-quanzhou",
          "companyName": "铁拓机械",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】售后岗位属机电综合服务，懂气路阀件与机械传动更易上手"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【智能制造加分】锂电产线大量使用气动夹具与机械手，懂气路与机械配合很实用"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【智能装配加分】厨卫/净水装配专机大量采用气缸夹具，懂电磁阀与气路调试极实用"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【制造车间加分】懂气缸、电磁阀、真空吸盘及机械传动结构能解决大半产线小故障"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 要求】懂气动、液压原理与机械识图，应对产线自动锁附与上下料机构"
        },
        {
          "companyId": "xiamen-tungsten",
          "companyName": "厦门钨业 / 厦钨新能",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【机电协同底线】粉体输送、自动压制与包装线大量涉及气动阀、机械传动与三维装配识图"
        },
        {
          "companyId": "quangong-qz",
          "companyName": "福建泉工股份",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【装备特性加分】制砖成型机大量依赖液压站与比例阀控制，懂液压电磁阀换向原理更易上手调试"
        },
        {
          "companyId": "quangong-qz",
          "companyName": "福建泉工股份",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【官网管培要求】官网明确培训内容兼顾机械安装、液压执行与电气调试"
        },
        {
          "companyId": "hengan-qz",
          "companyName": "恒安集团（晋江/泉州基地）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【机电结合加分】卫生用品与高速分切产线大量使用气动电磁阀、真空吸附与伺服传动机构"
        },
        {
          "companyId": "hprt-xm",
          "companyName": "厦门汉印实业",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【工装治具加分】自动测试治具大量结合气缸夹紧、导轨定位与微动开关反馈"
        },
        {
          "companyId": "siert-xm",
          "companyName": "厦门航天思尔特",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算加分】了解气动执行元件与工装夹具联动反馈更易上手"
        },
        {
          "companyId": "eastasia-mach-xm",
          "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【旋转机械装备加分】压缩机/真空泵厂区大量涉及气动阀、液压夹具与机械装配结构"
        },
        {
          "companyId": "qunfeng-qz",
          "companyName": "福建群峰机械",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【机电液装备核心】砖机与压机采用大量液压比例阀、电磁换向阀与气缸执行机构，懂机电液联动极关键"
        }
      ]
    },
    {
      "name": "安规与 EMC 测试基础",
      "category": "仪器测试",
      "companyCount": 19,
      "companyPct": 54,
      "mustCompanyCount": 5,
      "plusCompanyCount": 14,
      "roleCount": 2,
      "roleIds": [
        "ee-test",
        "equip-elec"
      ],
      "mustRoleCount": 5,
      "plusRoleCount": 15,
      "totalRoleMentions": 20,
      "evidences": [
        {
          "companyId": "kehua-data",
          "companyName": "科华数据",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】了解安规爬电距离、浪涌/传导辐射 EMC 基本概念更受青睐"
        },
        {
          "companyId": "abb-xiamen",
          "companyName": "ABB（厦门工业中心）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】了解电气绝缘、耐压等基本安规测试概念"
        },
        {
          "companyId": "hithium",
          "companyName": "海辰储能",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】了解 CNAS/TUV 实验室测试规范与电气安规概念"
        },
        {
          "companyId": "hongfa",
          "companyName": "宏发股份",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】了解绝缘耐压、温升与安规试验标准概念更优"
        },
        {
          "companyId": "fara-electronics",
          "companyName": "法拉电子",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】了解高压绝缘耐压、击穿测试与元件可靠性标准"
        },
        {
          "companyId": "intretech",
          "companyName": "盈趣科技",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 职责加分】配合产品进行安规、环境可靠性及国内外标准认证测试"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【认证体系方向加分】了解绝缘耐压、AS9100/储能安全认证与 EMC 测试基础优先"
        },
        {
          "companyId": "kinglong",
          "companyName": "金龙客车",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【新能源加分】了解高压绝缘监测、耐压测试与车载电磁兼容基础概念"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【厨卫涉水涉电核心加分】涉水智能卫浴/净水器高度重视漏电防护、耐压绝缘与 EMC 标准"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【大厂测试核心加分】冠捷集团专设安规/EMC 方向，懂耐压、漏电流、EMI 整改流程非常吃香"
        },
        {
          "companyId": "haiwell-xm",
          "companyName": "厦门海为科技（Haiwell）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确点名】官网硬件开发及资深硬件 JD 均明确强调 EMC 测试与整改经验优先"
        },
        {
          "companyId": "huadian-xm",
          "companyName": "厦门华电开关",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【高压绝缘与试验核心】开关柜出厂与型式试验高度关注工频耐压、绝缘击穿间隙及二次抗干扰保护"
        },
        {
          "companyId": "hprt-xm",
          "companyName": "厦门汉印实业",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【出口硬件加分】汉印产品远销 100+ 国家，J10093 要求熟悉电子产品测试标准及安规/EMC 可靠性认证"
        },
        {
          "companyId": "dejishen-xm",
          "companyName": "德基申（厦门）电气",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网产品指标】DG-D200 明确标注须满足 IEC61000-4-IV（最严酷等级）电磁兼容及户外绝缘耐压要求"
        },
        {
          "companyId": "evada-xm",
          "companyName": "厦门爱维达电子",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【加分项】了解 UPS/PCS 耐压、绝缘间距及 EMI 传导干扰基础概念"
        },
        {
          "companyId": "motic-electric-xm",
          "companyName": "麦克奥迪（厦门）电气",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【高压绝缘核心加分】理解电气间隙、爬电距离、工频耐压与雷电冲击绝缘配合概念"
        },
        {
          "companyId": "motic-electric-xm",
          "companyName": "麦克奥迪（厦门）电气",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【核心试验底线】熟悉耐压测试（Hi-pot）、局部放电、绝缘电阻与高压安全隔离操作规范"
        },
        {
          "companyId": "fourfaith-xm",
          "companyName": "厦门四信（四信数字科技）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【电力/工业场景加分】工业级与配网终端对浪涌、静电（ESD）与宽温电磁兼容要求高"
        },
        {
          "companyId": "wain-xm",
          "companyName": "厦门唯恩电气（WAIN）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【工业/新能源连接器核心】理解绝缘耐压、接触电阻、温升、IP 防护与电磁屏蔽测试基础概念"
        },
        {
          "companyId": "xuji-xiamen",
          "companyName": "许继（厦门）智能电力设备",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【出厂试验底线】掌握绝缘电阻、工频耐压试验安全距离、接地放电与电磁抗扰基础规范"
        }
      ]
    },
    {
      "name": "设备点检保养（PM）与 OEE 改善",
      "category": "产线设备运维",
      "companyCount": 17,
      "companyPct": 49,
      "mustCompanyCount": 16,
      "plusCompanyCount": 1,
      "roleCount": 1,
      "roleIds": [
        "fab-equip"
      ],
      "mustRoleCount": 16,
      "plusRoleCount": 1,
      "totalRoleMentions": 17,
      "evidences": [
        {
          "companyId": "abb-xiamen",
          "companyName": "ABB（厦门工业中心）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】理解设备点检、预防性保养与精益效率改善基本概念"
        },
        {
          "companyId": "hithium",
          "companyName": "海辰储能",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】了解工厂 PM 保养、FAT/SAT 验收与 OEE 概念"
        },
        {
          "companyId": "hongfa",
          "companyName": "宏发股份",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】理解 TPM 全员生产维护、预防性保养与提效思路"
        },
        {
          "companyId": "fara-electronics",
          "companyName": "法拉电子",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】具备设备点检、预防性保养与规程记录意识"
        },
        {
          "companyId": "tianma-xiamen",
          "companyName": "天马微电子（厦门）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】理解设备点检、PM 保养、Uptime/OEE 与安全生产（LOTO）意识"
        },
        {
          "companyId": "sanan-opto",
          "companyName": "三安光电（厦门/泉州）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】理解设备点检保养（TPM/PM）、SOP 与安全锁止意识"
        },
        {
          "companyId": "uscxm",
          "companyName": "联芯集成电路",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【实习底线】理解设备点检 PM、标准作业程序（SOP）及晶圆厂安全红线"
        },
        {
          "companyId": "silan-xiamen",
          "companyName": "士兰集科 / 士兰明镓",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】理解设备点检保养（PM）、异常处理流程与洁净室 SOP 红线"
        },
        {
          "companyId": "jomoo",
          "companyName": "九牧集团（智能工厂）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】理解设备点检保养制度、设备台账及故障停机数据分析"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【“芯”跃计划/设备岗底线】理解设备点检维护流程、预防性保养与 OEE 效率改进概念"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【智造营运核心】理解设备预防性保养（PM）体系、备件台账与产线 OEE 改善方法"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 明确要求】执行 TPM 设备保养计划，统计分析故障率与提升 OEE"
        },
        {
          "companyId": "sinochem-quanzhou",
          "companyName": "中化泉州石化",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【流程工业底线】规范执行变电所与旋转电机定时巡检、红外测温及预防性维护计划"
        },
        {
          "companyId": "xiamen-tungsten",
          "companyName": "厦门钨业 / 厦钨新能",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 明确要求】负责 TPM 设备点检维护、降低设备故障率并提升产线 OEE"
        },
        {
          "companyId": "hengan-qz",
          "companyName": "恒安集团（晋江/泉州基地）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招简章核心】简章明确要求学习设备点检保养、精益管理（TPM）及提升设备综合效率 OEE"
        },
        {
          "companyId": "hprt-xm",
          "companyName": "厦门汉印实业",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【产线工程底线】围绕 40+ 条机芯与整机产线开展设备日常点检、治具保养与停机改善"
        },
        {
          "companyId": "eastasia-mach-xm",
          "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】设备主管职责首条即负责设备巡检维保、备件管控与设备利用率提升"
        }
      ]
    },
    {
      "name": "HMI 触摸屏与组态软件",
      "category": "PLC与自动化",
      "companyCount": 16,
      "companyPct": 46,
      "mustCompanyCount": 6,
      "plusCompanyCount": 10,
      "roleCount": 2,
      "roleIds": [
        "plc-debug",
        "tech-support"
      ],
      "mustRoleCount": 7,
      "plusRoleCount": 10,
      "totalRoleMentions": 17,
      "evidences": [
        {
          "companyId": "nflg",
          "companyName": "南方路机",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】了解触摸屏或组态画面与 PLC 变量绑定的基本方式"
        },
        {
          "companyId": "jomoo",
          "companyName": "九牧集团（智能工厂）",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】会做基础 HMI 人机界面组态与报警页面方便参与产线调试"
        },
        {
          "companyId": "ttm-quanzhou",
          "companyName": "铁拓机械",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 折算底线】官网明确列出负责「PLC 程序及 HMI 程序编写」"
        },
        {
          "companyId": "intretech",
          "companyName": "盈趣科技",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】能搭建工装调试人机交互与报警诊断界面"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】能协助修改 HMI 设备调试画面与报警诊断页"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【产线标配】能修改 HMI 按钮、IO 监控与报警诊断画面以便产线操作员使用"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 要求】会编写触摸屏调试界面与产线手动调试画面"
        },
        {
          "companyId": "sinochem-quanzhou",
          "companyName": "中化泉州石化",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【DCS/监控通用底线】理解工控组态画面、趋势曲线、报警分级与联锁旁路逻辑概念"
        },
        {
          "companyId": "xiamen-tungsten",
          "companyName": "厦门钨业 / 厦钨新能",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【人机监控加分】会修改产线触摸屏与 SCADA 监控界面报警与手动调试页"
        },
        {
          "companyId": "quangong-qz",
          "companyName": "福建泉工股份",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确点名】官网明确要求熟练掌握触摸屏（HMI）编程、报警组态与人机交互画面开发"
        },
        {
          "companyId": "haiwell-xm",
          "companyName": "厦门海为科技（Haiwell）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】熟练人机界面（HMI）及 SCADA 组态画面开发与变量绑定"
        },
        {
          "companyId": "haiwell-xm",
          "companyName": "厦门海为科技（Haiwell）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【核心职责底线】掌握海为或通用 HMI/SCADA 组态软件界面与云端远程配置逻辑"
        },
        {
          "companyId": "hengan-qz",
          "companyName": "恒安集团（晋江/泉州基地）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【中控协同核心】熟悉产线 HMI 画面参数设定及 SCADA 监控报警变量映射"
        },
        {
          "companyId": "siert-xm",
          "companyName": "厦门航天思尔特",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算加分】会基础 HMI 界面联调与报警页面测试更有优势"
        },
        {
          "companyId": "minghan-xm",
          "companyName": "厦门明翰电气",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【能源管理加分】了解综合能源管理系统/配电管家上位组态逻辑更易切入项目"
        },
        {
          "companyId": "fourfaith-xm",
          "companyName": "厦门四信（四信数字科技）",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【云组态协同加分】理解上位机组态监控画面与变量绑定逻辑便于对接物联网云平台"
        },
        {
          "companyId": "qunfeng-qz",
          "companyName": "福建群峰机械",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【人机联调加分】核对触摸屏手动调试页、参数设定与故障报警弹窗映射"
        }
      ]
    },
    {
      "name": "SolidWorks 机械识图基础",
      "category": "电气制图与选型",
      "companyCount": 15,
      "companyPct": 43,
      "mustCompanyCount": 1,
      "plusCompanyCount": 14,
      "roleCount": 2,
      "roleIds": [
        "equip-elec",
        "tech-support"
      ],
      "mustRoleCount": 1,
      "plusRoleCount": 14,
      "totalRoleMentions": 15,
      "evidences": [
        {
          "companyId": "nflg",
          "companyName": "南方路机",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】了解基础机械图纸便于配合电柜安装定位"
        },
        {
          "companyId": "abb-xiamen",
          "companyName": "ABB（厦门工业中心）",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】了解 Creo / SolidWorks 三维看图方便与结构配合"
        },
        {
          "companyId": "hongfa",
          "companyName": "宏发股份",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】会看 SolidWorks 装配图方便对接非标自动化机械团队"
        },
        {
          "companyId": "ttm-quanzhou",
          "companyName": "铁拓机械",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确加分/要求】研发三部 JD 明确提及 Inventor/SolidWorks 等三维软件配合电控柜布局"
        },
        {
          "companyId": "intretech",
          "companyName": "盈趣科技",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【自动化设备方向加分】能核对测试治具与设备电箱结构空间配合"
        },
        {
          "companyId": "kinglong",
          "companyName": "金龙客车",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【车企协同加分】能看懂整车三维布置图，核对线束走线与配电盒安装空间"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【机械协同加分】研发类校招机械/自动化混招，懂三维机械装配图便于协调安装空间"
        },
        {
          "companyId": "quangong-qz",
          "companyName": "福建泉工股份",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【协同加分】能读懂机械/液压三维装配图以便协调传感器、限位开关及电控柜安装位置"
        },
        {
          "companyId": "huadian-xm",
          "companyName": "厦门华电开关",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【跨部门协同加分】官网工艺/结构岗明确使用 SolidWorks，会看三维柜体装配图有助避免电气干涉"
        },
        {
          "companyId": "siert-xm",
          "companyName": "厦门航天思尔特",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算加分】能看懂电控柜钣金开孔与设备布局图便于与机械协作"
        },
        {
          "companyId": "minghan-xm",
          "companyName": "厦门明翰电气",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【跨专业协作加分】官网低压柜机械岗使用 SolidWorks，会看柜体/铜排结构图有助协同"
        },
        {
          "companyId": "motic-electric-xm",
          "companyName": "麦克奥迪（厦门）电气",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【极强加分】环氧浇注绝缘件与模具、装配尺寸紧密耦合，会看三维结构/公差图非常吃香"
        },
        {
          "companyId": "eastasia-mach-xm",
          "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 要求】官网售前应用工程师要求熟悉工程制图与三维设计软件识图"
        },
        {
          "companyId": "wain-xm",
          "companyName": "厦门唯恩电气（WAIN）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】连接器与线束强依赖机电结构配合，要求了解 NX/Creo/SolidWorks 等三维图纸"
        },
        {
          "companyId": "xuji-xiamen",
          "companyName": "许继（厦门）智能电力设备",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【跨专业加分】高压 GIS 汇控柜与机构箱结构紧凑，能看懂三维机械配合与开孔图更佳"
        }
      ]
    },
    {
      "name": "中低压开关柜一次/二次回路与继保",
      "category": "基础理论",
      "companyCount": 14,
      "companyPct": 40,
      "mustCompanyCount": 6,
      "plusCompanyCount": 8,
      "roleCount": 4,
      "roleIds": [
        "equip-elec",
        "tech-support",
        "ee-test",
        "fab-equip"
      ],
      "mustRoleCount": 15,
      "plusRoleCount": 11,
      "totalRoleMentions": 26,
      "evidences": [
        {
          "companyId": "abb-xiamen",
          "companyName": "ABB（厦门工业中心）",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】了解一次/二次回路、断路器、互感器与 IEC/GB 基础概念"
        },
        {
          "companyId": "abb-xiamen",
          "companyName": "ABB（厦门工业中心）",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】理解开关柜一次/二次方案概念上手报价更快"
        },
        {
          "companyId": "schneider-xiamen",
          "companyName": "施耐德电气（厦门）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】了解中低压配电与开关柜出厂测试基本流程"
        },
        {
          "companyId": "schneider-xiamen",
          "companyName": "施耐德电气（厦门）",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】了解施耐德配电产品线或开关柜架构更易获青睐"
        },
        {
          "companyId": "tianma-xiamen",
          "companyName": "天马微电子（厦门）",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】懂高压供配电倒闸、UPS 备电与继电保护原理极大加分"
        },
        {
          "companyId": "sanan-opto",
          "companyName": "三安光电（厦门/泉州）",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】懂高压配电倒闸、UPS 备电切换与继电保护原理非常加分"
        },
        {
          "companyId": "uscxm",
          "companyName": "联芯集成电路",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】掌握晶圆厂双电源切换、UPS 备电与继电保护整定基础极加分"
        },
        {
          "companyId": "silan-xiamen",
          "companyName": "士兰集科 / 士兰明镓",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】熟悉双电源自动切换（ATS）、UPS 与继电保护基础极加分"
        },
        {
          "companyId": "sinochem-quanzhou",
          "companyName": "中化泉州石化",
          "roleId": "fab-equip",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【石化强电核心底线】大型炼化总变电站与装置配电高度依赖高低压开关柜、防跳二次回路与继电保护动作逻辑"
        },
        {
          "companyId": "sinochem-quanzhou",
          "companyName": "中化泉州石化",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【供配电设计底线】熟悉厂区变电站主接线、继电保护配合及双电源备自投（BZT）原理"
        },
        {
          "companyId": "xiamen-tungsten",
          "companyName": "厦门钨业 / 厦钨新能",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【厂区供配电加分】材料冶炼与正极烧结用电负荷大，懂中低压变配电一次/二次回路很加分"
        },
        {
          "companyId": "huadian-xm",
          "companyName": "厦门华电开关",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网核心壁垒】官网电气设计 JD 明确要求熟悉开关柜一次方案图、二次原理图设计、IEC/GB/DL 标准及继电保护知识"
        },
        {
          "companyId": "huadian-xm",
          "companyName": "厦门华电开关",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确指向】过程质量岗点名控制“漏气、绝缘击穿、拒分”三大核心缺陷并监督试验"
        },
        {
          "companyId": "huadian-xm",
          "companyName": "厦门华电开关",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【技术支持底线】系统掌握高低压开关柜与断路器技术原理才能准确回应客户选型与运行咨询"
        },
        {
          "companyId": "dejishen-xm",
          "companyName": "德基申（厦门）电气",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】直接要求“对微机继电保护、配电自动化等电力产品有一定了解”，掌握柱上开关/环网柜一二次融合逻辑"
        },
        {
          "companyId": "dejishen-xm",
          "companyName": "德基申（厦门）电气",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【技术支持底座】只有理解配电自动化保护整定与一二次开关配合才能准确向客户讲解配置方案"
        },
        {
          "companyId": "dejishen-xm",
          "companyName": "德基申（厦门）电气",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【检测核心依据】验证短路与不同中性点接地方式下的接地故障动作逻辑与开关分合闸配合"
        },
        {
          "companyId": "minghan-xm",
          "companyName": "厦门明翰电气",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 核心要求】熟悉中低压成套开关柜电气原理与一次/二次回路配合"
        },
        {
          "companyId": "minghan-xm",
          "companyName": "厦门明翰电气",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网售后/售前核心】熟悉电力系统一二次设备原理及 35kV 及以下继电保护基础"
        },
        {
          "companyId": "motic-electric-xm",
          "companyName": "麦克奥迪（厦门）电气",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【行业核心底线】理解 10kV–40.5kV 中压开关柜固封极柱、绝缘套管在一次主回路中的绝缘配合要求"
        },
        {
          "companyId": "motic-electric-xm",
          "companyName": "麦克奥迪（厦门）电气",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【行业衔接加分】了解开关柜整机出厂试验要求更易理解客户端对绝缘件的检验标准"
        },
        {
          "companyId": "motic-electric-xm",
          "companyName": "麦克奥迪（厦门）电气",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【业务理解底线】熟悉开关柜及输配电设备额定电压、电流与短时耐受电流等核心参数"
        },
        {
          "companyId": "fourfaith-xm",
          "companyName": "厦门四信（四信数字科技）",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【智慧电力子公司加分】了解配网 DTU/FTU 遥信遥测遥控与故障指示器在配电网中的作用极吃香"
        },
        {
          "companyId": "xuji-xiamen",
          "companyName": "许继（厦门）智能电力设备",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【行业核心底线】理解 10kV–220kV 开关柜/GIS 汇控柜断路器分合闸、闭锁及微机继保配合逻辑"
        },
        {
          "companyId": "xuji-xiamen",
          "companyName": "许继（厦门）智能电力设备",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【试验调试核心】熟悉断路器/隔离开关/接地开关二次控制与电气联锁动作验证逻辑"
        },
        {
          "companyId": "xuji-xiamen",
          "companyName": "许继（厦门）智能电力设备",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【技术支持核心】准确理解电网对开关设备的额定电压、开断电流、温升与保护配合指标"
        }
      ]
    },
    {
      "name": "质量工具与 8D/RCA 分析",
      "category": "工程与软实力",
      "companyCount": 14,
      "companyPct": 40,
      "mustCompanyCount": 4,
      "plusCompanyCount": 10,
      "roleCount": 4,
      "roleIds": [
        "ee-test",
        "tech-support",
        "fab-equip",
        "equip-elec"
      ],
      "mustRoleCount": 4,
      "plusRoleCount": 13,
      "totalRoleMentions": 17,
      "evidences": [
        {
          "companyId": "schneider-xiamen",
          "companyName": "施耐德电气（厦门）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】了解测试质量缺陷统计、8D/RCA 根因分析与 FMEA 基本概念更易通过外企质量面"
        },
        {
          "companyId": "intretech",
          "companyName": "盈趣科技",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】配合 DQE/研发团队推动测试问题闭环解决"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实验室/质量加分】了解 MSA（测量系统分析）或 8D 问题闭环方法更契合测试技术岗"
        },
        {
          "companyId": "kinglong",
          "companyName": "金龙客车",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 明确要求】质量工程师岗位点名考核质量管理体系与质量分析方法"
        },
        {
          "companyId": "kinglong",
          "companyName": "金龙客车",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 职责加分】推动重大批量质量问题根因闭环与整改效果跟踪"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【QA 岗明确加分】熟悉 8D、FMEA 或实验设计（DOE）思维极契合厦门 QA 岗"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【制程/质量加分】厦门理工双选会明确招收质量工程师，懂 8D/FMEA 很加分"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【CQE 核心加分】面向品牌客户输出规范 8D 改善报告（5Why 根因分析）"
        },
        {
          "companyId": "xiamen-tungsten",
          "companyName": "厦门钨业 / 厦钨新能",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【重复停机复盘加分】用 5Why/鱼骨图根治产线高频电气故障，契合精益制造要求"
        },
        {
          "companyId": "huadian-xm",
          "companyName": "厦门华电开关",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网质量部核心】质量部岗位明确要求运用 QC7 大手法、8D、PFMEA、PCP 与根因分析推动问题闭环"
        },
        {
          "companyId": "hprt-xm",
          "companyName": "厦门汉印实业",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开职责核实】汉印售后技术支持与品质对接岗明确要求协助输出客诉 8D 根因分析报告"
        },
        {
          "companyId": "dejishen-xm",
          "companyName": "德基申（厦门）电气",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【客诉闭环加分】协助对返修开关或终端开展根因分析并推动产线改进"
        },
        {
          "companyId": "motic-electric-xm",
          "companyName": "麦克奥迪（厦门）电气",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【DQE/客诉质量核心】熟练运用鱼骨图、5Why、8D 与 MSA 思维协助定位试产及客诉质量根因"
        },
        {
          "companyId": "eastasia-mach-xm",
          "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 要求】明文要求熟悉质量管理与质量保证体系，便于跟进客户端问题闭环"
        },
        {
          "companyId": "wain-xm",
          "companyName": "厦门唯恩电气（WAIN）",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】QE 校招明文要求了解 QC 七大手法、8D、5Why、SPC、FMEA 基础理论并落地跟学"
        },
        {
          "companyId": "wain-xm",
          "companyName": "厦门唯恩电气（WAIN）",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 点名】新能源研发校招直接列出需系统学习 DFMEA、8D、5Why 与鱼骨图复盘"
        },
        {
          "companyId": "xuji-xiamen",
          "companyName": "许继（厦门）智能电力设备",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【质量改善加分】能用 5Why/鱼骨图协助分析调试阶段重复出现的接线或器件不良"
        }
      ]
    },
    {
      "name": "变频器与电机调试",
      "category": "PLC与自动化",
      "companyCount": 13,
      "companyPct": 37,
      "mustCompanyCount": 4,
      "plusCompanyCount": 9,
      "roleCount": 4,
      "roleIds": [
        "equip-elec",
        "plc-debug",
        "tech-support",
        "fab-equip"
      ],
      "mustRoleCount": 5,
      "plusRoleCount": 16,
      "totalRoleMentions": 21,
      "evidences": [
        {
          "companyId": "nflg",
          "companyName": "南方路机",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】懂三相异步电机启停与变频调速基本原理（与电机学衔接）"
        },
        {
          "companyId": "nflg",
          "companyName": "南方路机",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】了解变频器启停控制与模拟量/通信调速基础"
        },
        {
          "companyId": "nflg",
          "companyName": "南方路机",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】了解电机过载与变频器常见故障码含义"
        },
        {
          "companyId": "jomoo",
          "companyName": "九牧集团（智能工厂）",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】熟悉伺服驱动、变频器参数整定及电机控制原理在灯塔工厂产线很实用"
        },
        {
          "companyId": "ttm-quanzhou",
          "companyName": "铁拓机械",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】熟悉搅拌/输送皮带三相异步电机与变频调速参数设置"
        },
        {
          "companyId": "ttm-quanzhou",
          "companyName": "铁拓机械",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】了解现场电机过载保护与变频器报障复位流程"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】会设置变频器或步进/伺服基础参数便于跟线调试"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【联调加分】掌握传送带变频器与步进/伺服电机点动、回零及限位参数设置"
        },
        {
          "companyId": "sinochem-quanzhou",
          "companyName": "中化泉州石化",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【动力设备加分】了解大型离心压缩机/泵类变频调速、软起动与电机保护参数整定"
        },
        {
          "companyId": "sinochem-quanzhou",
          "companyName": "中化泉州石化",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【节能技改加分】炼化企业机泵变频节能改造多，懂高压/低压变频器原理很实用"
        },
        {
          "companyId": "xiamen-tungsten",
          "companyName": "厦门钨业 / 厦钨新能",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 明确要求】掌握变频器、伺服驱动及电机控制参数整定与启停调试"
        },
        {
          "companyId": "xiamen-tungsten",
          "companyName": "厦门钨业 / 厦钨新能",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【产线驱动加分】懂产线风机、水泵及传送带变频调速器参数替换与报警复位"
        },
        {
          "companyId": "quangong-qz",
          "companyName": "福建泉工股份",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【成套装备加分】了解振动电机、输送带变频调速与软启动参数设定"
        },
        {
          "companyId": "quangong-qz",
          "companyName": "福建泉工股份",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【现场调试加分】熟悉现场电网波动下变频器报警复位与电机参数核对"
        },
        {
          "companyId": "haiwell-xm",
          "companyName": "厦门海为科技（Haiwell）",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【招聘 JD 加分】本地技术支持招聘明确提及了解变频器与伺服驱动调试"
        },
        {
          "companyId": "hengan-qz",
          "companyName": "恒安集团（晋江/泉州基地）",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【高速线加分】了解三相异步电机、变频调速与多段张力同步控制基础"
        },
        {
          "companyId": "hengan-qz",
          "companyName": "恒安集团（晋江/泉州基地）",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【产线控制底线】理解变频器参数整定、伺服/步进电机驱动控制与高速同步基本概念"
        },
        {
          "companyId": "siert-xm",
          "companyName": "厦门航天思尔特",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算底线】理解变频器、伺服驱动与常用电机控制应用基础"
        },
        {
          "companyId": "eastasia-mach-xm",
          "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【产品核心基因】捷豹核心卖点即永磁变频螺杆机，电机拖动与变频调速参数最对口"
        },
        {
          "companyId": "eastasia-mach-xm",
          "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【售后/选型底座】理解空压机功率匹配、变频节能核算与常见变频报警代码含义"
        },
        {
          "companyId": "qunfeng-qz",
          "companyName": "福建群峰机械",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【驱动联调加分】熟悉振动电机、输送带变频器及双伺服驱动基础启停与故障复位"
        }
      ]
    },
    {
      "name": "C 语言与自动化脚本基础",
      "category": "软件与脚本",
      "companyCount": 13,
      "companyPct": 37,
      "mustCompanyCount": 0,
      "plusCompanyCount": 13,
      "roleCount": 3,
      "roleIds": [
        "ee-test",
        "plc-debug",
        "equip-elec"
      ],
      "mustRoleCount": 0,
      "plusRoleCount": 14,
      "totalRoleMentions": 14,
      "evidences": [
        {
          "companyId": "kehua-data",
          "companyName": "科华数据",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】会用 Python/C 处理测试数据或辅助自动化测试脚本"
        },
        {
          "companyId": "abb-xiamen",
          "companyName": "ABB（厦门工业中心）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】测试开发实习生会 Python/C/VBA 做测试数据处理极加分"
        },
        {
          "companyId": "hithium",
          "companyName": "海辰储能",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】会 Python/Excel 脚本批量处理测试曲线数据大加分"
        },
        {
          "companyId": "hongfa",
          "companyName": "宏发股份",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】测试设备升级或自动数据采集方向会 C/Python/LabVIEW 基础加分"
        },
        {
          "companyId": "tianma-xiamen",
          "companyName": "天马微电子（厦门）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】了解测试程序脚本或数据处理工具可提升效率"
        },
        {
          "companyId": "sanan-opto",
          "companyName": "三安光电（厦门/泉州）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】会用 Python/Excel 或脚本批量清洗芯片测试数据更优"
        },
        {
          "companyId": "silan-xiamen",
          "companyName": "士兰集科 / 士兰明镓",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】会用 C/C++ 或脚本工具处理 ATE 测试数据或编写简易测试程序极加分"
        },
        {
          "companyId": "intretech",
          "companyName": "盈趣科技",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】会写基础自动化测试脚本可更好衔接盈趣 ITTS 测试数据平台"
        },
        {
          "companyId": "intretech",
          "companyName": "盈趣科技",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 加分】熟悉 C/C++/Python 等任一编程用于测试逻辑编写加分"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【测试能力开发加分】会 Python/C 处理海量充放电曲线或配合自动化测试平台非常加分"
        },
        {
          "companyId": "xiamen-tungsten",
          "companyName": "厦门钨业 / 厦钨新能",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【数字化升级加分】厦钨新能重视工业互联网/AI 预测性维护数据清洗，懂代码基础更出彩"
        },
        {
          "companyId": "haiwell-xm",
          "companyName": "厦门海为科技（Haiwell）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【测试提效加分】懂 C 语言或自动化测试脚本有助于配合嵌入式软件/PC 上位机测试"
        },
        {
          "companyId": "evada-xm",
          "companyName": "厦门爱维达电子",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【软件协同加分】官网软件岗要求 ARM 嵌入式 C 编程与 PWM 调制基础，懂 C 更易软硬协同"
        },
        {
          "companyId": "fourfaith-xm",
          "companyName": "厦门四信（四信数字科技）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【自动化测试加分】会用简单脚本解析串口/网络压力测试日志能显著提升测试效率"
        }
      ]
    },
    {
      "name": "EPLAN 电气设计软件",
      "category": "电气制图与选型",
      "companyCount": 11,
      "companyPct": 31,
      "mustCompanyCount": 1,
      "plusCompanyCount": 10,
      "roleCount": 1,
      "roleIds": [
        "equip-elec"
      ],
      "mustRoleCount": 1,
      "plusRoleCount": 10,
      "totalRoleMentions": 11,
      "evidences": [
        {
          "companyId": "abb-xiamen",
          "companyName": "ABB（厦门工业中心）",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】会使用 EPLAN Electric P8 绘制二次原理图、导出端子表与物料 BOM 清单更有竞争优势"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】会用 EPLAN 自动生成端子排表与 BOM 清单效率更高"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【效率加分】会用 EPLAN 生成线号与自动 BOM 清单更契合智造工程部门"
        },
        {
          "companyId": "xiamen-tungsten",
          "companyName": "厦门钨业 / 厦钨新能",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【岗位点名加分】部分厦钨电气工程师 JD 直接点名优先会用 EPLAN 出线号与端子排表"
        },
        {
          "companyId": "quangong-qz",
          "companyName": "福建泉工股份",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确点名】官网人才中心明确要求熟练操作 EPLAN、Pro Panel（接线图、BOM、Smart Wiring 等）"
        },
        {
          "companyId": "huadian-xm",
          "companyName": "厦门华电开关",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【跨企对标加分】在开关柜二次标准化与项目数据库设计中熟练用 EPLAN 相比 ABB/施耐德同样通用"
        },
        {
          "companyId": "dejishen-xm",
          "companyName": "德基申（厦门）电气",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【成套标准化加分】用于提高一二次融合环网箱/开关柜二次标准化出图与端子表生成效率"
        },
        {
          "companyId": "siert-xm",
          "companyName": "厦门航天思尔特",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【校招折算加分】掌握 EPLAN 自动线号与端子排报表导出更具竞争力"
        },
        {
          "companyId": "minghan-xm",
          "companyName": "厦门明翰电气",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【横向对标加分】掌握 EPLAN 标准化端子排表与线号自动生成更易对接成套厂"
        },
        {
          "companyId": "qunfeng-qz",
          "companyName": "福建群峰机械",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【标准化加分】掌握 EPLAN 自动化端子表与 BOM 导出更贴合成套装备企业升级方向"
        },
        {
          "companyId": "xuji-xiamen",
          "companyName": "许继（厦门）智能电力设备",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【效率加分】掌握 EPLAN 跨页关联与自动生成线号/BOM 在大型成套开关厂非常实用"
        }
      ]
    },
    {
      "name": "电力电子拓扑（整流/斩波/逆变）",
      "category": "基础理论",
      "companyCount": 6,
      "companyPct": 17,
      "mustCompanyCount": 2,
      "plusCompanyCount": 4,
      "roleCount": 3,
      "roleIds": [
        "ee-test",
        "equip-elec",
        "tech-support"
      ],
      "mustRoleCount": 5,
      "plusRoleCount": 5,
      "totalRoleMentions": 10,
      "evidences": [
        {
          "companyId": "kehua-data",
          "companyName": "科华数据",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】懂 Buck/Boost/单相三相整流与逆变基本工作模态及 PWM 原理"
        },
        {
          "companyId": "kehua-data",
          "companyName": "科华数据",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】理解 AC/DC、DC/DC、DC/AC 基本变换电路"
        },
        {
          "companyId": "kehua-data",
          "companyName": "科华数据",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习底线】能用通俗语言讲清 UPS、逆变器、储能变流器是怎么工作的"
        },
        {
          "companyId": "hithium",
          "companyName": "海辰储能",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】理解储能变流器 PCS 与直流变换基础原理"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【电源研发方向加分】若投递逆变电源/AIDC UPS 方向，需扎实掌握 DC/DC 与逆变拓扑"
        },
        {
          "companyId": "kinglong",
          "companyName": "金龙客车",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【三电加分】理解车载电机控制器（逆变器）与高压 DC/DC 变换原理"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【电源制品加分】显示器和电视内部含反激/LLC 开关电源与 LED 背光驱动，对口电力电子"
        },
        {
          "companyId": "evada-xm",
          "companyName": "厦门爱维达电子",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 明确要求】掌握各种电力电子电路拓扑工作原理，理解逆变与 UPS 变换过程"
        },
        {
          "companyId": "evada-xm",
          "companyName": "厦门爱维达电子",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【官网 JD 核心要求】熟练掌握整流、DC/DC、逆变等电力电子拓扑及电感变压器基本作用"
        },
        {
          "companyId": "evada-xm",
          "companyName": "厦门爱维达电子",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【技术支持加分】懂在线式双变换 UPS 与逆变器基本原理更能讲透技术方案"
        }
      ]
    },
    {
      "name": "测试上位机基础（LabVIEW / C#）",
      "category": "软件与脚本",
      "companyCount": 5,
      "companyPct": 14,
      "mustCompanyCount": 1,
      "plusCompanyCount": 4,
      "roleCount": 3,
      "roleIds": [
        "fab-equip",
        "ee-test",
        "plc-debug"
      ],
      "mustRoleCount": 1,
      "plusRoleCount": 6,
      "totalRoleMentions": 7,
      "evidences": [
        {
          "companyId": "fara-electronics",
          "companyName": "法拉电子",
          "roleId": "fab-equip",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【官网明确优先项】了解上位机编程软件（如 C# 或 LabVIEW）者优先"
        },
        {
          "companyId": "fara-electronics",
          "companyName": "法拉电子",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】掌握上位机（LabVIEW/C#）或脚本统计大批量测试数据更优"
        },
        {
          "companyId": "intretech",
          "companyName": "盈趣科技",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】了解上位机与仪器通信（VISA/串口）在海沧测试部非常吃香"
        },
        {
          "companyId": "intretech",
          "companyName": "盈趣科技",
          "roleId": "plc-debug",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【公开 JD 明确要求】ITTS 与自动化测试系统高频考察 C#/上位机及数据采集基础"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【智能制造明确加分】新能安智能制造条线单列上位机开发岗，懂 C#/.NET 或 LabVIEW 极吃香"
        },
        {
          "companyId": "runner-xiamen",
          "companyName": "建霖家居（智能制造）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【自动化测试加分】会用简单脚本或上位机协助搭建产线电控板自动测试治具"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【产线自动化加分】冠捷产线自动化测试与 MES 集成重视 C#/脚本基础"
        }
      ]
    },
    {
      "name": "储能系统架构（BMS / PCS / EMS）",
      "category": "基础理论",
      "companyCount": 5,
      "companyPct": 14,
      "mustCompanyCount": 1,
      "plusCompanyCount": 4,
      "roleCount": 4,
      "roleIds": [
        "tech-support",
        "equip-elec",
        "plc-debug",
        "ee-test"
      ],
      "mustRoleCount": 1,
      "plusRoleCount": 6,
      "totalRoleMentions": 7,
      "evidences": [
        {
          "companyId": "hithium",
          "companyName": "海辰储能",
          "roleId": "tech-support",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【实习底线】理解储能系统里电池簇、BMS、PCS、EMS 各自干什么"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【储能电气方向加分】理解电池簇高压盒（BDU）、BMS 与 PCS 接口架构"
        },
        {
          "companyId": "kinglong",
          "companyName": "金龙客车",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【迁移加分】懂锂电池包 BMS 采样与高压配电箱设计可平滑迁移至新能源客车三电"
        },
        {
          "companyId": "minghan-xm",
          "companyName": "厦门明翰电气",
          "roleId": "plc-debug",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【业务延伸加分】了解储能变流升压一体机及智慧储能系统架构有助对接新能源项目"
        },
        {
          "companyId": "evada-xm",
          "companyName": "厦门爱维达电子",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【产品拓展加分】了解 IP66 储能变流器 PCS 与光储一体机系统接口逻辑"
        },
        {
          "companyId": "evada-xm",
          "companyName": "厦门爱维达电子",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【业务加分】了解储能 PCS 直流侧电池接口与并网控制需求"
        },
        {
          "companyId": "evada-xm",
          "companyName": "厦门爱维达电子",
          "roleId": "tech-support",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【方案拓展加分】了解光储一体机及数据中心备电整体架构"
        }
      ]
    },
    {
      "name": "Altium Designer 硬件/PCB 基础",
      "category": "电气制图与选型",
      "companyCount": 5,
      "companyPct": 14,
      "mustCompanyCount": 1,
      "plusCompanyCount": 4,
      "roleCount": 2,
      "roleIds": [
        "equip-elec",
        "ee-test"
      ],
      "mustRoleCount": 1,
      "plusRoleCount": 4,
      "totalRoleMentions": 5,
      "evidences": [
        {
          "companyId": "kehua-data",
          "companyName": "科华数据",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】若偏功率/控制单板方向，会 Altium Designer 或 Multisim/PSIM 仿真大加分"
        },
        {
          "companyId": "intretech",
          "companyName": "盈趣科技",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【硬件助理方向加分】了解 AD 原理图与 PCB 基础有助切入盈趣智能控制板硬件研发"
        },
        {
          "companyId": "haiwell-xm",
          "companyName": "厦门海为科技（Haiwell）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【硬件衔接加分】会看原理图和 PCB 走线（官网点名 DXP/Orcad 等 EDA 工具）有助定位 EMC 耦合点"
        },
        {
          "companyId": "hprt-xm",
          "companyName": "厦门汉印实业",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【北森 JD 加分】J10435 明确要求“熟练使用一种以上硬件设计软件，配合指导 PCB 设计”"
        },
        {
          "companyId": "evada-xm",
          "companyName": "厦门爱维达电子",
          "roleId": "equip-elec",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【单板硬件底线】会用 AD/EDA 工具查看硬件原理图与 PCB 功率环路布局"
        }
      ]
    },
    {
      "name": "功率分析仪与电子负载",
      "category": "仪器测试",
      "companyCount": 4,
      "companyPct": 11,
      "mustCompanyCount": 1,
      "plusCompanyCount": 3,
      "roleCount": 1,
      "roleIds": [
        "ee-test"
      ],
      "mustRoleCount": 1,
      "plusRoleCount": 3,
      "totalRoleMentions": 4,
      "evidences": [
        {
          "companyId": "kehua-data",
          "companyName": "科华数据",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】了解可编程交直流电源、电子负载与功率分析仪原理（入职可带教）"
        },
        {
          "companyId": "silan-xiamen",
          "companyName": "士兰集科 / 士兰明镓",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【实习加分】了解大功率器件测试中的电参数测量与开尔文四线制接线常识"
        },
        {
          "companyId": "tpv-xiamen",
          "companyName": "冠捷显示科技（厦门）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【电源测试加分】测试电视电源板待机功耗、整机转换效率与动态负载响应"
        },
        {
          "companyId": "evada-xm",
          "companyName": "厦门爱维达电子",
          "roleId": "ee-test",
          "level": "must",
          "jdSourceType": "campus-ref",
          "detail": "【电源测试底线】理解电子负载拉载与电源效率、功率因数测量基本接线规范"
        }
      ]
    },
    {
      "name": "竞赛或电源实测项目经历",
      "category": "工程与软实力",
      "companyCount": 3,
      "companyPct": 9,
      "mustCompanyCount": 0,
      "plusCompanyCount": 3,
      "roleCount": 2,
      "roleIds": [
        "ee-test",
        "equip-elec"
      ],
      "mustRoleCount": 0,
      "plusRoleCount": 3,
      "totalRoleMentions": 3,
      "evidences": [
        {
          "companyId": "kehua-data",
          "companyName": "科华数据",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】有电赛、Multisim 仿真复现或实验室电源调试闭环经历极加分"
        },
        {
          "companyId": "hprt-xm",
          "companyName": "厦门汉印实业",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【北森 JD 加分】J10435 优先考虑有电子类产品硬件开发项目经历的本科生"
        },
        {
          "companyId": "evada-xm",
          "companyName": "厦门爱维达电子",
          "roleId": "equip-elec",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【官网明确优先项】有逆变器、UPS 或电赛电源开发/仿真经历优先考虑"
        }
      ]
    },
    {
      "name": "电池充放电与环境可靠性测试设备",
      "category": "仪器测试",
      "companyCount": 2,
      "companyPct": 6,
      "mustCompanyCount": 0,
      "plusCompanyCount": 2,
      "roleCount": 1,
      "roleIds": [
        "ee-test"
      ],
      "mustRoleCount": 0,
      "plusRoleCount": 2,
      "totalRoleMentions": 2,
      "evidences": [
        {
          "companyId": "hithium",
          "companyName": "海辰储能",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "real-intern-jd",
          "detail": "【实习加分】了解充放电测试机、温湿度箱或锂电测试流程优先（入职带教）"
        },
        {
          "companyId": "xiamen-ampace",
          "companyName": "厦门新能安（Ampace）",
          "roleId": "ee-test",
          "level": "plus",
          "jdSourceType": "campus-ref",
          "detail": "【行业对口加分】了解锂电充放电测试柜、高低温箱及可靠性试验安全操作红线"
        }
      ]
    }
  ],
  "roleStats": [
    {
      "roleId": "equip-elec",
      "roleName": "设备电气 / 电气设计实习生",
      "shortName": "电气设计实习",
      "category": "设计与集成",
      "companyCount": 29,
      "companies": [
        {
          "id": "kehua-data",
          "name": "科华数据",
          "city": "厦门",
          "officialTitles": [
            "电气工程师实习生",
            "硬件研发实习生（数字能源/UPS）"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "极少出差"
        },
        {
          "id": "nflg",
          "name": "南方路机",
          "city": "泉州",
          "officialTitles": [
            "电气工程师实习生（智控事业部）",
            "成套装备电气设计实习生"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "实习期厂内为主（转正偶尔出差）"
        },
        {
          "id": "abb-xiamen",
          "name": "ABB（厦门工业中心）",
          "city": "厦门",
          "officialTitles": [
            "电气设计实习生",
            "助理研发工程师实习生（中低压开关柜方向）"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "极少出差"
        },
        {
          "id": "hithium",
          "name": "海辰储能",
          "city": "厦门",
          "officialTitles": [
            "电气工程师实习生（储能系统/工厂电气方向）"
          ],
          "shiftWork": "无倒班（节奏较快）",
          "travelLevel": "极少出差"
        },
        {
          "id": "hongfa",
          "name": "宏发股份",
          "city": "厦门",
          "officialTitles": [
            "电气工程师实习生",
            "自动化产线电气设计实习生"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "极少出差"
        },
        {
          "id": "fara-electronics",
          "name": "法拉电子",
          "city": "厦门",
          "officialTitles": [
            "电气工程师（产线技改与自动化方向）",
            "工艺 / 设备电气工程岗（参照校招折算）"
          ],
          "shiftWork": "以白班研发/工程作息为主",
          "travelLevel": "极少出差"
        },
        {
          "id": "tianma-xiamen",
          "name": "天马微电子（厦门）",
          "city": "厦门",
          "officialTitles": [
            "厂务电气工程师实习生（Facility）",
            "厂务动力系统工程实习生"
          ],
          "shiftWork": "工程规划岗以白班为主；厂务运行值班岗需保障 24h 供电而涉及轮班（面试需确认）",
          "travelLevel": "极少出差"
        },
        {
          "id": "sanan-opto",
          "name": "三安光电（厦门/泉州）",
          "city": "厦门/泉州",
          "officialTitles": [
            "厂务电气 / 动力工程师（参照校招初级岗折算）",
            "洁净厂房供配电运维技术岗"
          ],
          "shiftWork": "工程规划偏白班；运行保障需配合 24h 值班或轮流值守",
          "travelLevel": "极少出差"
        },
        {
          "id": "uscxm",
          "name": "联芯集成电路",
          "city": "厦门",
          "officialTitles": [
            "厂务电力 / 电气工程师（Facilities · 参照校招折算）",
            "晶圆厂动力配电系统运维工程岗"
          ],
          "shiftWork": "部分厂务系统偏行政班，但动力供电保障存在白夜班轮流值守或节假日值班（面试需确认）",
          "travelLevel": "极少出差"
        },
        {
          "id": "silan-xiamen",
          "name": "士兰集科 / 士兰明镓",
          "city": "厦门",
          "officialTitles": [
            "厂务电气 / 动力系统维护工程师（参照校招及社招同类岗折算）",
            "洁净室供配电及自控设施运维岗"
          ],
          "shiftWork": "工程技术偏白班，动力供电运行保障涉及轮流值班",
          "travelLevel": "极少出差"
        },
        {
          "id": "jomoo",
          "name": "九牧集团（智能工厂）",
          "city": "泉州",
          "officialTitles": [
            "电气设计百川生（NCSS 真实校招 JD，6.5–7.5K/月，南安）",
            "生产技术（电气工程方向 · 参照校招折算）"
          ],
          "shiftWork": "以白班现场及工程办公为主，技改上线期间配合车间排期",
          "travelLevel": "极少出差"
        },
        {
          "id": "ttm-quanzhou",
          "name": "铁拓机械",
          "city": "泉州",
          "officialTitles": [
            "电气工程师（研发三部 · 参照官网 JD 折算）",
            "成套装备电控设计与装配指导岗"
          ],
          "shiftWork": "常白班周末双休（车间装配联调节点按项目协调）",
          "travelLevel": "实习期以泉州洛江基地研发与厂内装配为主"
        },
        {
          "id": "intretech",
          "name": "盈趣科技",
          "city": "厦门",
          "officialTitles": [
            "硬件助理工程师 / 电子助理工程师（参照校/社招折算）",
            "自动化设备电气工程师（海沧智造）"
          ],
          "shiftWork": "常白班为主",
          "travelLevel": "极少出差"
        },
        {
          "id": "xiamen-ampace",
          "name": "厦门新能安（Ampace）",
          "city": "厦门",
          "officialTitles": [
            "电气设计工程师（智能制造 · 参照校招折算）",
            "厂房电气工程师 / 电气线束工程师 / 储能电气研发"
          ],
          "shiftWork": "研发及电气设计岗以常白班为主（设备交付调试节点需现场配合加班）",
          "travelLevel": "极少出差"
        },
        {
          "id": "kinglong",
          "name": "金龙客车",
          "city": "厦门",
          "officialTitles": [
            "技术研发工程师（整车电气设计 / 新能源三电系统匹配 · 参照校招折算）"
          ],
          "shiftWork": "常白班为主（校招入职含半年车间轮岗）",
          "travelLevel": "极少出差（立足厦门集美基地）"
        },
        {
          "id": "runner-xiamen",
          "name": "建霖家居（智能制造）",
          "city": "厦门",
          "officialTitles": [
            "自动化 PLC 电控设计 / 自动化设计（校招未来引擎 · 漳州/厦门基地折算）",
            "设备电气工程师 / 智能电控助理工程师（集美智能制造体系）"
          ],
          "shiftWork": "研发及非标电控设计岗常白班为主（双休，新产线现场导入节点可能有加班）",
          "travelLevel": "以厦门集美/灌口厂区为主（部分自动化设计岗涉及跨至漳州厂区协同）"
        },
        {
          "id": "sinochem-quanzhou",
          "name": "中化泉州石化",
          "city": "泉州",
          "officialTitles": [
            "技术储备岗（电气类/自动化控制类 · 参照硕士新苗计划折算）",
            "全厂供配电与电气技改技术员（长白班技术管理参照）"
          ],
          "shiftWork": "技术管理与技改类岗位多为五天八小时常白班（注：本科生校招起步主渠道为需倒班的生产运行岗）",
          "travelLevel": "极少出差（常驻泉州市惠安县泉惠石化工业园区）"
        },
        {
          "id": "xiamen-tungsten",
          "name": "厦门钨业 / 厦钨新能",
          "city": "厦门",
          "officialTitles": [
            "电气工程师（产线电气设计与非标自动化改造 · 参照校/社招折算）",
            "厂务供配电与电气技改助理工程师（海沧/集美基地）"
          ],
          "shiftWork": "工程设计与厂务技术岗以五天八小时常白班为主（金鹭公开标注 5 天 7.5 小时，项目停产技改窗口期需现场跟进）",
          "travelLevel": "低（主要在厦门海沧/集美/同安基地内部协同，极少长期出差）"
        },
        {
          "id": "quangong-qz",
          "name": "福建泉工股份",
          "city": "泉州",
          "officialTitles": [
            "电气工程师（参照官网人才中心 JD 折算 · 研发/电控设计方向）",
            "成套装备电控设计与 BOM 助理实习生"
          ],
          "shiftWork": "标准 8 小时双休制（新机台研发联调或出厂前检验节点需配合车间进度）",
          "travelLevel": "实习期以泉州台商区基地研发与电控车间为主"
        },
        {
          "id": "huadian-xm",
          "name": "厦门华电开关",
          "city": "厦门",
          "officialTitles": [
            "校招 | 技术储备工程师·电气设计/研发轮岗方向（官网在招 20 人）",
            "开关柜电气设计助理实习生（参照 PDS-AIS 二次设计与一次方案图职责折算）"
          ],
          "shiftWork": "标准双休常白班制（研发样机验证或重点项目出厂验收节点配合加班）",
          "travelLevel": "设计助理以厦门湖里区火炬园总部为主；转入技术储备轮岗后需配合国网/南网现场技术交底"
        },
        {
          "id": "dejishen-xm",
          "name": "德基申（厦门）电气",
          "city": "厦门",
          "officialTitles": [
            "电气工程师·配电二次电气与接线图纸方向（官网在招口径 · 折算储干/实习）",
            "一二次融合柱上断路器/环网箱电气制图助理"
          ],
          "shiftWork": "标准白班（投标或重点电网交付图纸赶节点时需配合加班）",
          "travelLevel": "以海沧区东孚海投工业园设计办公为主，极少长期驻外"
        },
        {
          "id": "siert-xm",
          "name": "厦门航天思尔特",
          "city": "厦门",
          "officialTitles": [
            "电气设计工程师（非标自动化）",
            "电控柜装配助理 / 电气制图实习生"
          ],
          "shiftWork": "白班为主",
          "travelLevel": "以集美厂内坐班/车间配合为主"
        },
        {
          "id": "minghan-xm",
          "name": "厦门明翰电气",
          "city": "厦门",
          "officialTitles": [
            "电气设计工程师（成套开关柜 · 优秀应届生亦可）",
            "配电电气制图助理实习生"
          ],
          "shiftWork": "常白班为主",
          "travelLevel": "翔安园区坐班为主，极少出差"
        },
        {
          "id": "evada-xm",
          "name": "厦门爱维达电子",
          "city": "厦门",
          "officialTitles": [
            "硬件工程师助理（UPS / 储能 PCS · 参照校招折算）",
            "电力电子功率硬件实习生"
          ],
          "shiftWork": "五天八小时常白班",
          "travelLevel": "极少出差（厦门海沧研发中心）"
        },
        {
          "id": "motic-electric-xm",
          "name": "麦克奥迪（厦门）电气",
          "city": "厦门",
          "officialTitles": [
            "电气研发助理 / 仿真设计助理实习生（参照校招及社招折算）",
            "高压绝缘部件结构与电场设计助理"
          ],
          "shiftWork": "常规常白班（研发试制节点配合排班，官网配 19:00/20:30 加班班车）",
          "travelLevel": "极少出差（立足厦门翔安火炬园基地）"
        },
        {
          "id": "eastasia-mach-xm",
          "name": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
          "city": "厦门",
          "officialTitles": [
            "电气设计助理实习生（空压机控制柜与变频驱动方向 · 折算）",
            "永磁变频电控与台架测试辅助跟岗生"
          ],
          "shiftWork": "研发及电气设计岗位常白班为主（项目交付期偶有加班）",
          "travelLevel": "极少出差（常驻厦门同安研发制造基地）"
        },
        {
          "id": "wain-xm",
          "name": "厦门唯恩电气（WAIN）",
          "city": "厦门",
          "officialTitles": [
            "研发工程师（新能源 · 校园招聘全职 · 官网 id=82）",
            "研发工程师（线束 · 校园招聘全职 · 官网 id=91 · 电气/机械专业可投）"
          ],
          "shiftWork": "官网校招明文周末双休（研发标准白班制）",
          "travelLevel": "极少出差（立足翔安总部研发中心）"
        },
        {
          "id": "qunfeng-qz",
          "name": "福建群峰机械",
          "city": "泉州",
          "officialTitles": [
            "电气设计助理实习生（成套建机与环保装备方向 · 折算）"
          ],
          "shiftWork": "常规白班工作制（交付节点配合加班，具体单双休待确认）",
          "travelLevel": "极少出差（立足泉州南安滨江研发中心）"
        },
        {
          "id": "xuji-xiamen",
          "name": "许继（厦门）智能电力设备",
          "city": "厦门",
          "officialTitles": [
            "工程设计岗（双选会参考本科 5,000–7,500 元/月 · 参照折算）",
            "产品设计 / 电气设计助理实习生（厦门许继）"
          ],
          "shiftWork": "常规常白班标准工时（重点项目出图或交付节点配合加班）",
          "travelLevel": "以厦门翔安翔海路 6 号基地办公室及装配车间为主，较少出差"
        }
      ],
      "skills": [
        {
          "name": "电气原理图识读",
          "category": "电气制图与选型",
          "count": 29,
          "pct": 100,
          "mustCount": 29,
          "plusCount": 0,
          "companyEntries": [
            {
              "companyId": "kehua-data",
              "companyName": "科华数据",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】能读懂中低压控制与电源原理图"
            },
            {
              "companyId": "nflg",
              "companyName": "南方路机",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【实习底线】面试高频必查：能读懂常见电机启停、自锁互锁与控制柜原理图"
            },
            {
              "companyId": "abb-xiamen",
              "companyName": "ABB（厦门工业中心）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】能看懂基本强弱电控制与配电原理图"
            },
            {
              "companyId": "hithium",
              "companyName": "海辰储能",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】能准确识读储能/工业电气原理图"
            },
            {
              "companyId": "hongfa",
              "companyName": "宏发股份",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】能读懂自动化非标产线控制回路图纸"
            },
            {
              "companyId": "fara-electronics",
              "companyName": "法拉电子",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】能准确读懂并核对产线电气控制柜原理图"
            },
            {
              "companyId": "tianma-xiamen",
              "companyName": "天马微电子（厦门）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】能读懂厂区高低压一次/二次配电系统图"
            },
            {
              "companyId": "sanan-opto",
              "companyName": "三安光电（厦门/泉州）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】能读懂厂务高低压一次/二次配电接线图"
            },
            {
              "companyId": "uscxm",
              "companyName": "联芯集成电路",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】能读懂厂务高低压一次/二次配电系统图"
            },
            {
              "companyId": "silan-xiamen",
              "companyName": "士兰集科 / 士兰明镓",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】能读懂工业厂房高低压配电系统图与二次控制回路"
            },
            {
              "companyId": "jomoo",
              "companyName": "九牧集团（智能工厂）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招 JD 底线】能读懂并整理工厂自动化设备及配电控制回路原理图"
            },
            {
              "companyId": "ttm-quanzhou",
              "companyName": "铁拓机械",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 折算底线】能读懂成套装备主回路、动力配电与控制面板接线原理图"
            },
            {
              "companyId": "intretech",
              "companyName": "盈趣科技",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】能读懂控制系统电气图或电子硬件功能模块原理图"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 折算底线】熟练识读设备电控原理图或储能/厂房配电系统图"
            },
            {
              "companyId": "kinglong",
              "companyName": "金龙客车",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】能准确读懂整车电源分配、起动控制及三电高压互锁原理图"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 折算底线】能准确读懂非标自动化产线与控制柜一次/二次控制原理图"
            },
            {
              "companyId": "sinochem-quanzhou",
              "companyName": "中化泉州石化",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【技术管理底线】能读懂大型工矿企业全厂供配电单线图与电机控制原理图"
            },
            {
              "companyId": "xiamen-tungsten",
              "companyName": "厦门钨业 / 厦钨新能",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【电气设计底线】熟练读懂动力配电回路、窑炉温控柜与自动化控制柜原理图"
            },
            {
              "companyId": "quangong-qz",
              "companyName": "福建泉工股份",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 折算底线】能读懂成套装备主回路动力配电、液压泵站启停及安全互锁控制原理图"
            },
            {
              "companyId": "huadian-xm",
              "companyName": "厦门华电开关",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 折算底线】能独立读懂断路器分合闸控制、防跳回路与综保接入二次图"
            },
            {
              "companyId": "dejishen-xm",
              "companyName": "德基申（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 核心底线】独立识读配电终端二次控制、防跳、电压电流互感器采样及航插接线图"
            },
            {
              "companyId": "siert-xm",
              "companyName": "厦门航天思尔特",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】熟悉强弱电控制回路、端子号与二次接线识读"
            },
            {
              "companyId": "minghan-xm",
              "companyName": "厦门明翰电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 折算底线】能读懂开关柜断路器控制、互锁及保护二次原理图"
            },
            {
              "companyId": "evada-xm",
              "companyName": "厦门爱维达电子",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【硬件底线】能看懂电源控制板、功率级母线及驱动隔离电路原理图"
            },
            {
              "companyId": "motic-electric-xm",
              "companyName": "麦克奥迪（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开岗位折算底线】能读懂中高压输配电设备一次接线图与绝缘结构装配图"
            },
            {
              "companyId": "eastasia-mach-xm",
              "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【核心产品底线】能读懂 380V 三相空压机主回路、变频器外围接线与保护控制电路图"
            },
            {
              "companyId": "wain-xm",
              "companyName": "厦门唯恩电气（WAIN）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【线束研发底线】能读懂装备系统间电气连接定义、线束回路分配与接插件针脚定义"
            },
            {
              "companyId": "qunfeng-qz",
              "companyName": "福建群峰机械",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【电气设计底线】准确理解大型工业装备动力主回路、急停安全回路与控制二次回路"
            },
            {
              "companyId": "xuji-xiamen",
              "companyName": "许继（厦门）智能电力设备",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】能准确读懂电网一次主接线图及二次控制、信号与联锁原理图"
            }
          ]
        },
        {
          "name": "低压配电与元器件选型",
          "category": "电气制图与选型",
          "count": 28,
          "pct": 97,
          "mustCount": 25,
          "plusCount": 3,
          "companyEntries": [
            {
              "companyId": "kehua-data",
              "companyName": "科华数据",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】了解常见开关、电容、电感、接触器基本参数含义"
            },
            {
              "companyId": "nflg",
              "companyName": "南方路机",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【实习底线】认识断路器、接触器、热继电器、中间继电器、开关电源等基础件"
            },
            {
              "companyId": "abb-xiamen",
              "companyName": "ABB（厦门工业中心）",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】了解常见低压断路器/继电器选型规范"
            },
            {
              "companyId": "hithium",
              "companyName": "海辰储能",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】了解高低压配电基础及常见开关、继电器、线缆概念"
            },
            {
              "companyId": "hongfa",
              "companyName": "宏发股份",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】认识继电器、接触器、开关电源与常见工业传感器"
            },
            {
              "companyId": "fara-electronics",
              "companyName": "法拉电子",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】熟悉接触器、断路器、继电器与常见工业传感元件"
            },
            {
              "companyId": "tianma-xiamen",
              "companyName": "天马微电子（厦门）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】熟悉断路器、变压器、继电保护及配电安全常识"
            },
            {
              "companyId": "sanan-opto",
              "companyName": "三安光电（厦门/泉州）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】熟悉断路器、变压器、开关柜及强电安全操作规范"
            },
            {
              "companyId": "uscxm",
              "companyName": "联芯集成电路",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】熟悉高低压开关柜、断路器、UPS 与基础继保常识"
            },
            {
              "companyId": "silan-xiamen",
              "companyName": "士兰集科 / 士兰明镓",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】掌握断路器、接触器、配电柜器件常识与强电安全规程"
            },
            {
              "companyId": "jomoo",
              "companyName": "九牧集团（智能工厂）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招 JD 底线】熟悉传感器、变频器、断路器、接触器等常见低压电器规格"
            },
            {
              "companyId": "ttm-quanzhou",
              "companyName": "铁拓机械",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 折算底线】熟悉搅拌站控制柜常见断路器、接触器、热继电器及保护器件"
            },
            {
              "companyId": "intretech",
              "companyName": "盈趣科技",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】熟悉工业继电器、开关电源、接插件及常见阻容感功率器件参数"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 要求】掌握低压配电元件选型、控制柜布线与电气安全设计规范"
            },
            {
              "companyId": "kinglong",
              "companyName": "金龙客车",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】熟悉车载继电器、熔断器、接触器与导线线径选型逻辑"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【电控设计底线】熟悉控制柜断路器、中间继电器、接触器、开关电源及安全光栅选型"
            },
            {
              "companyId": "sinochem-quanzhou",
              "companyName": "中化泉州石化",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【技改选型底线】能按电机功率、防爆等级与短路容量核算开关与电缆选型"
            },
            {
              "companyId": "xiamen-tungsten",
              "companyName": "厦门钨业 / 厦钨新能",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 要求】熟悉断路器、接触器、热继电器、安全继电器及大功率加热调功器选型"
            },
            {
              "companyId": "quangong-qz",
              "companyName": "福建泉工股份",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 折算底线】熟悉成型机控制柜常用断路器、接触器、热继电器、安全继电器及开关电源选型"
            },
            {
              "companyId": "huadian-xm",
              "companyName": "厦门华电开关",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】研发及设计岗均强调结合中低压开关与二次元器件开展配柜选型与标准化降本"
            },
            {
              "companyId": "dejishen-xm",
              "companyName": "德基申（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【方案配置底线】协助核对控制电源、航插端子、后备蓄电池、微型断路器与采样互感器选型"
            },
            {
              "companyId": "siert-xm",
              "companyName": "厦门航天思尔特",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】了解断路器、接触器、中间继电器与开关电源基础选型"
            },
            {
              "companyId": "minghan-xm",
              "companyName": "厦门明翰电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【成套设计底线】了解断路器、接触器、微机综保及互感器基础选型规则"
            },
            {
              "companyId": "evada-xm",
              "companyName": "厦门爱维达电子",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【整机集成加分】了解工频/模块化 UPS 输入输出断路器、继电器与浪涌器件选型"
            },
            {
              "companyId": "eastasia-mach-xm",
              "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【电控柜底线】掌握断路器、接触器、热继电器、开关电源、温度/压力传感器选型核算"
            },
            {
              "companyId": "wain-xm",
              "companyName": "厦门唯恩电气（WAIN）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【线束/连接选型加分】理解额定电流、载流量线径匹配、爬电距离与防护等级选型逻辑"
            },
            {
              "companyId": "qunfeng-qz",
              "companyName": "福建群峰机械",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【成套控制柜底线】根据大功率振动/搅拌电机负荷核算断路器、接触器与热保护选型"
            },
            {
              "companyId": "xuji-xiamen",
              "companyName": "许继（厦门）智能电力设备",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【配柜设计底线】熟悉二次空开、继电器、转换开关、端子排及辅助触点等常用器件规格"
            }
          ]
        },
        {
          "name": "AutoCAD / EPLAN 电气制图",
          "category": "电气制图与选型",
          "count": 28,
          "pct": 97,
          "mustCount": 21,
          "plusCount": 7,
          "companyEntries": [
            {
              "companyId": "kehua-data",
              "companyName": "科华数据",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】熟悉 AutoCAD 或 EPLAN 基础绘图的本科生更容易脱颖而出"
            },
            {
              "companyId": "nflg",
              "companyName": "南方路机",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【实习底线】至少会用 AutoCAD 画标准电气原理图，懂 EPLAN 极加分"
            },
            {
              "companyId": "abb-xiamen",
              "companyName": "ABB（厦门工业中心）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】能用 AutoCAD 进行基础电气制图与图纸修改（规范图层、线号与元器件符号）"
            },
            {
              "companyId": "hithium",
              "companyName": "海辰储能",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】会用 AutoCAD / EPLAN 绘图，偏板级方向会 Altium Designer 更优"
            },
            {
              "companyId": "hongfa",
              "companyName": "宏发股份",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】熟悉 AutoCAD 基础绘图（懂 EPLAN 更优）"
            },
            {
              "companyId": "fara-electronics",
              "companyName": "法拉电子",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】会用 AutoCAD 绘制电气原理图与接线图"
            },
            {
              "companyId": "tianma-xiamen",
              "companyName": "天马微电子（厦门）",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】会用 AutoCAD 查阅或修改厂务配电改造图纸"
            },
            {
              "companyId": "sanan-opto",
              "companyName": "三安光电（厦门/泉州）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】会用 AutoCAD 查阅与修改厂务动力配电图纸"
            },
            {
              "companyId": "uscxm",
              "companyName": "联芯集成电路",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】会用 AutoCAD 查阅或修订厂务配电施工图纸"
            },
            {
              "companyId": "silan-xiamen",
              "companyName": "士兰集科 / 士兰明镓",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】会用 AutoCAD 查阅或修订厂务配电施工图纸"
            },
            {
              "companyId": "jomoo",
              "companyName": "九牧集团（智能工厂）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招明确优先项】熟练使用 AutoCAD（或 EPLAN）绘制与修订电气图纸"
            },
            {
              "companyId": "ttm-quanzhou",
              "companyName": "铁拓机械",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】官方任职要求第一条点名熟练使用 AutoCAD 绘制电气图纸"
            },
            {
              "companyId": "intretech",
              "companyName": "盈趣科技",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】会用 AutoCAD 绘制设备接线图与面板布置图"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 明确要求】熟练使用 AutoCAD（或 EPLAN）绘制规范电气图纸与接线图"
            },
            {
              "companyId": "kinglong",
              "companyName": "金龙客车",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 要求】简章明确要求“掌握相关设计软件”，需熟练用 CAD 画电气原理图"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招简章明确要求】2027 校招明确要求掌握 CAD 等设计软件，需能规范绘电气图"
            },
            {
              "companyId": "sinochem-quanzhou",
              "companyName": "中化泉州石化",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【工程资料底线】熟练用 AutoCAD 修改并归档厂区变配电及装置电气图纸"
            },
            {
              "companyId": "xiamen-tungsten",
              "companyName": "厦门钨业 / 厦钨新能",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 明确要求】熟练使用 AutoCAD 或 EPLAN 绘制电气原理图、控制柜接线图与 BOM"
            },
            {
              "companyId": "quangong-qz",
              "companyName": "福建泉工股份",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 折算底线】熟悉 IEC/GB 电气制图规范，能完成标准化控制柜图纸绘制与修订"
            },
            {
              "companyId": "huadian-xm",
              "companyName": "厦门华电开关",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】技术储备岗明文要求负责或协助 CAD/CAE 图纸绘制及开关柜电气设计软件应用"
            },
            {
              "companyId": "dejishen-xm",
              "companyName": "德基申（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 核心要求】明确负责“根据客户需求设计出配电终端二次电气和接线图纸”"
            },
            {
              "companyId": "siert-xm",
              "companyName": "厦门航天思尔特",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】会用 AutoCAD 或 EPLAN 进行基础电气制图与图纸修改"
            },
            {
              "companyId": "minghan-xm",
              "companyName": "厦门明翰电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】熟练掌握 CAD 等电气制图软件进行成套出图与改图"
            },
            {
              "companyId": "motic-electric-xm",
              "companyName": "麦克奥迪（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 明确要求】仿真与研发岗位明确要求熟练使用 CAD 制图工具"
            },
            {
              "companyId": "eastasia-mach-xm",
              "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【设计岗位底线】熟练使用 AutoCAD 绘制标准化电控柜图纸与接线图"
            },
            {
              "companyId": "wain-xm",
              "companyName": "厦门唯恩电气（WAIN）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】线束与新能源研发校招明确要求了解或快速学习 CAD 绘制 2D 图纸"
            },
            {
              "companyId": "qunfeng-qz",
              "companyName": "福建群峰机械",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【行业通用工具】第三方社招明确常用 AutoCAD、EPLAN 完成成套设备原理图与接线表绘制"
            },
            {
              "companyId": "xuji-xiamen",
              "companyName": "许继（厦门）智能电力设备",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【工程设计核心】熟练使用 AutoCAD（或 EPLAN）绘制及修改标准化电气二次图纸与端子表"
            }
          ]
        },
        {
          "name": "电路与模数电基础",
          "category": "基础理论",
          "count": 23,
          "pct": 79,
          "mustCount": 20,
          "plusCount": 3,
          "companyEntries": [
            {
              "companyId": "kehua-data",
              "companyName": "科华数据",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】具备扎实电路与模数电理论基础"
            },
            {
              "companyId": "abb-xiamen",
              "companyName": "ABB（厦门工业中心）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】扎实的电路与模数电理论基础"
            },
            {
              "companyId": "hithium",
              "companyName": "海辰储能",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】扎实掌握电路分析、电力电子与自动控制原理"
            },
            {
              "companyId": "hongfa",
              "companyName": "宏发股份",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】扎实的电路基础与基本电气控制知识"
            },
            {
              "companyId": "fara-electronics",
              "companyName": "法拉电子",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】扎实的电路分析与电气控制理论功底"
            },
            {
              "companyId": "tianma-xiamen",
              "companyName": "天马微电子（厦门）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】电气工程及其自动化核心对口：扎实的电路与供配电基础"
            },
            {
              "companyId": "sanan-opto",
              "companyName": "三安光电（厦门/泉州）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】电气工程及其自动化核心对口：扎实的电路与供配电基础"
            },
            {
              "companyId": "uscxm",
              "companyName": "联芯集成电路",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】电气工程及其自动化核心对口：扎实的电路与电力系统基础"
            },
            {
              "companyId": "silan-xiamen",
              "companyName": "士兰集科 / 士兰明镓",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】电气工程及其自动化核心对口：扎实的电路与电力系统基础"
            },
            {
              "companyId": "jomoo",
              "companyName": "九牧集团（智能工厂）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招 JD 底线】本科电气工程/自动化专业对口，对电气参数与电路原理敏感"
            },
            {
              "companyId": "ttm-quanzhou",
              "companyName": "铁拓机械",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】全日制本科电气自动化/控制工程专业核心电路与控制基础"
            },
            {
              "companyId": "intretech",
              "companyName": "盈趣科技",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】扎实的电路与模拟/数字电子技术基本功"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】具备扎实电路、电力电子及电机拖动基础知识"
            },
            {
              "companyId": "kinglong",
              "companyName": "金龙客车",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】扎实掌握电路分析、电机学与电力电子基本原理"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】扎实电路与电机拖动基础，兼顾智能电控产品基础供电与驱动认知"
            },
            {
              "companyId": "sinochem-quanzhou",
              "companyName": "中化泉州石化",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【理论加分】扎实的三相交流电路、对称分量与功率因数补偿理论基础"
            },
            {
              "companyId": "xiamen-tungsten",
              "companyName": "厦门钨业 / 厦钨新能",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【理论底线】扎实的三相交流配电、功率因数与工业控制基础"
            },
            {
              "companyId": "quangong-qz",
              "companyName": "福建泉工股份",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【工科本科底线】扎实的强弱电隔离、三相功率配电及自动化控制原理基础"
            },
            {
              "companyId": "dejishen-xm",
              "companyName": "德基申（厦门）电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【采样与保护基础】理解零序/相序电流互感器采样信号调理及后备电源充放电管理电路"
            },
            {
              "companyId": "siert-xm",
              "companyName": "厦门航天思尔特",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】掌握直流 24 V 控制回路与三相交流供电基本原理"
            },
            {
              "companyId": "evada-xm",
              "companyName": "厦门爱维达电子",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】扎实的模电、数电与电路分析理论功底"
            },
            {
              "companyId": "motic-electric-xm",
              "companyName": "麦克奥迪（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【工科本科底线】扎实的电路、电磁场与电气工程基础理论功底"
            },
            {
              "companyId": "qunfeng-qz",
              "companyName": "福建群峰机械",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【理论底座】扎实的三相交流配电、电拖控制与电磁抗干扰基础知识"
            }
          ]
        },
        {
          "name": "技术文档与测试报告编写",
          "category": "工程与软实力",
          "count": 19,
          "pct": 66,
          "mustCount": 5,
          "plusCount": 14,
          "companyEntries": [
            {
              "companyId": "nflg",
              "companyName": "南方路机",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】协助整理操作规程与出厂电气说明书"
            },
            {
              "companyId": "hithium",
              "companyName": "海辰储能",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】协助整理电气规范与验证报告"
            },
            {
              "companyId": "fara-electronics",
              "companyName": "法拉电子",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】协助编写工艺文件、FMEA 与调试作业手册"
            },
            {
              "companyId": "tianma-xiamen",
              "companyName": "天马微电子（厦门）",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】严谨细心，能规范记录电力巡检与 EHS 安全台账"
            },
            {
              "companyId": "sanan-opto",
              "companyName": "三安光电（厦门/泉州）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】严谨细心，能规范整理配电巡检台账与安全记录"
            },
            {
              "companyId": "jomoo",
              "companyName": "九牧集团（智能工厂）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【校招 JD 要求】协助完成电气台账、程序备份与技术文档编制"
            },
            {
              "companyId": "ttm-quanzhou",
              "companyName": "铁拓机械",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 要求】协助编制电气控制系统规范与出厂技术说明文档"
            },
            {
              "companyId": "intretech",
              "companyName": "盈趣科技",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】严谨记录硬件变更与物料替代评估报告"
            },
            {
              "companyId": "sinochem-quanzhou",
              "companyName": "中化泉州石化",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【技术管理加分】能起草技改方案对比表、技术协议与月度能耗分析报告"
            },
            {
              "companyId": "xiamen-tungsten",
              "companyName": "厦门钨业 / 厦钨新能",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【项目验收加分】协助编制设备技术协议、验收标准与竣工电气资料"
            },
            {
              "companyId": "quangong-qz",
              "companyName": "福建泉工股份",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】能规范编写电控设计说明、BOM 变更单与出厂技术文档"
            },
            {
              "companyId": "huadian-xm",
              "companyName": "厦门华电开关",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】技术储备岗需协助完成生产图纸细化、技术文档及方案响应文件编制"
            },
            {
              "companyId": "dejishen-xm",
              "companyName": "德基申（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】负责“建立健全产品资料库与产品推广方案”及技术配置文档编制"
            },
            {
              "companyId": "siert-xm",
              "companyName": "厦门航天思尔特",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算加分】能规范输出 BOM 清单与出厂通电检查记录"
            },
            {
              "companyId": "minghan-xm",
              "companyName": "厦门明翰电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【标准化加分】能规范编制开关柜技术协议参数表与标准化文档"
            },
            {
              "companyId": "motic-electric-xm",
              "companyName": "麦克奥迪（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【研发底线】规范整理研发设计计算书、试制跟踪表与仿真对比记录"
            },
            {
              "companyId": "wain-xm",
              "companyName": "厦门唯恩电气（WAIN）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 要求】负责研发工作计划、工程变更记录、仿真核对与试样验证文档归档"
            },
            {
              "companyId": "qunfeng-qz",
              "companyName": "福建群峰机械",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【研发归档底线】准确整理 BOM 物料表、线号规范与电气技术说明书"
            },
            {
              "companyId": "xuji-xiamen",
              "companyName": "许继（厦门）智能电力设备",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【央企规范底线】严谨整理工程设计说明书、技术协议偏离表与图档变更记录"
            }
          ]
        },
        {
          "name": "SolidWorks 机械识图基础",
          "category": "电气制图与选型",
          "count": 14,
          "pct": 48,
          "mustCount": 1,
          "plusCount": 13,
          "companyEntries": [
            {
              "companyId": "nflg",
              "companyName": "南方路机",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】了解基础机械图纸便于配合电柜安装定位"
            },
            {
              "companyId": "abb-xiamen",
              "companyName": "ABB（厦门工业中心）",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】了解 Creo / SolidWorks 三维看图方便与结构配合"
            },
            {
              "companyId": "hongfa",
              "companyName": "宏发股份",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】会看 SolidWorks 装配图方便对接非标自动化机械团队"
            },
            {
              "companyId": "ttm-quanzhou",
              "companyName": "铁拓机械",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确加分/要求】研发三部 JD 明确提及 Inventor/SolidWorks 等三维软件配合电控柜布局"
            },
            {
              "companyId": "intretech",
              "companyName": "盈趣科技",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【自动化设备方向加分】能核对测试治具与设备电箱结构空间配合"
            },
            {
              "companyId": "kinglong",
              "companyName": "金龙客车",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【车企协同加分】能看懂整车三维布置图，核对线束走线与配电盒安装空间"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【机械协同加分】研发类校招机械/自动化混招，懂三维机械装配图便于协调安装空间"
            },
            {
              "companyId": "quangong-qz",
              "companyName": "福建泉工股份",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【协同加分】能读懂机械/液压三维装配图以便协调传感器、限位开关及电控柜安装位置"
            },
            {
              "companyId": "huadian-xm",
              "companyName": "厦门华电开关",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【跨部门协同加分】官网工艺/结构岗明确使用 SolidWorks，会看三维柜体装配图有助避免电气干涉"
            },
            {
              "companyId": "siert-xm",
              "companyName": "厦门航天思尔特",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算加分】能看懂电控柜钣金开孔与设备布局图便于与机械协作"
            },
            {
              "companyId": "minghan-xm",
              "companyName": "厦门明翰电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【跨专业协作加分】官网低压柜机械岗使用 SolidWorks，会看柜体/铜排结构图有助协同"
            },
            {
              "companyId": "motic-electric-xm",
              "companyName": "麦克奥迪（厦门）电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【极强加分】环氧浇注绝缘件与模具、装配尺寸紧密耦合，会看三维结构/公差图非常吃香"
            },
            {
              "companyId": "wain-xm",
              "companyName": "厦门唯恩电气（WAIN）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】连接器与线束强依赖机电结构配合，要求了解 NX/Creo/SolidWorks 等三维图纸"
            },
            {
              "companyId": "xuji-xiamen",
              "companyName": "许继（厦门）智能电力设备",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【跨专业加分】高压 GIS 汇控柜与机构箱结构紧凑，能看懂三维机械配合与开孔图更佳"
            }
          ]
        },
        {
          "name": "中低压开关柜一次/二次回路与继保",
          "category": "基础理论",
          "count": 12,
          "pct": 41,
          "mustCount": 6,
          "plusCount": 6,
          "companyEntries": [
            {
              "companyId": "abb-xiamen",
              "companyName": "ABB（厦门工业中心）",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】了解一次/二次回路、断路器、互感器与 IEC/GB 基础概念"
            },
            {
              "companyId": "tianma-xiamen",
              "companyName": "天马微电子（厦门）",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】懂高压供配电倒闸、UPS 备电与继电保护原理极大加分"
            },
            {
              "companyId": "sanan-opto",
              "companyName": "三安光电（厦门/泉州）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】懂高压配电倒闸、UPS 备电切换与继电保护原理非常加分"
            },
            {
              "companyId": "uscxm",
              "companyName": "联芯集成电路",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】掌握晶圆厂双电源切换、UPS 备电与继电保护整定基础极加分"
            },
            {
              "companyId": "silan-xiamen",
              "companyName": "士兰集科 / 士兰明镓",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】熟悉双电源自动切换（ATS）、UPS 与继电保护基础极加分"
            },
            {
              "companyId": "sinochem-quanzhou",
              "companyName": "中化泉州石化",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【供配电设计底线】熟悉厂区变电站主接线、继电保护配合及双电源备自投（BZT）原理"
            },
            {
              "companyId": "xiamen-tungsten",
              "companyName": "厦门钨业 / 厦钨新能",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【厂区供配电加分】材料冶炼与正极烧结用电负荷大，懂中低压变配电一次/二次回路很加分"
            },
            {
              "companyId": "huadian-xm",
              "companyName": "厦门华电开关",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网核心壁垒】官网电气设计 JD 明确要求熟悉开关柜一次方案图、二次原理图设计、IEC/GB/DL 标准及继电保护知识"
            },
            {
              "companyId": "dejishen-xm",
              "companyName": "德基申（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】直接要求“对微机继电保护、配电自动化等电力产品有一定了解”，掌握柱上开关/环网柜一二次融合逻辑"
            },
            {
              "companyId": "minghan-xm",
              "companyName": "厦门明翰电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 核心要求】熟悉中低压成套开关柜电气原理与一次/二次回路配合"
            },
            {
              "companyId": "motic-electric-xm",
              "companyName": "麦克奥迪（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【行业核心底线】理解 10kV–40.5kV 中压开关柜固封极柱、绝缘套管在一次主回路中的绝缘配合要求"
            },
            {
              "companyId": "xuji-xiamen",
              "companyName": "许继（厦门）智能电力设备",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【行业核心底线】理解 10kV–220kV 开关柜/GIS 汇控柜断路器分合闸、闭锁及微机继保配合逻辑"
            }
          ]
        },
        {
          "name": "EPLAN 电气设计软件",
          "category": "电气制图与选型",
          "count": 11,
          "pct": 38,
          "mustCount": 1,
          "plusCount": 10,
          "companyEntries": [
            {
              "companyId": "abb-xiamen",
              "companyName": "ABB（厦门工业中心）",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】会使用 EPLAN Electric P8 绘制二次原理图、导出端子表与物料 BOM 清单更有竞争优势"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】会用 EPLAN 自动生成端子排表与 BOM 清单效率更高"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【效率加分】会用 EPLAN 生成线号与自动 BOM 清单更契合智造工程部门"
            },
            {
              "companyId": "xiamen-tungsten",
              "companyName": "厦门钨业 / 厦钨新能",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【岗位点名加分】部分厦钨电气工程师 JD 直接点名优先会用 EPLAN 出线号与端子排表"
            },
            {
              "companyId": "quangong-qz",
              "companyName": "福建泉工股份",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确点名】官网人才中心明确要求熟练操作 EPLAN、Pro Panel（接线图、BOM、Smart Wiring 等）"
            },
            {
              "companyId": "huadian-xm",
              "companyName": "厦门华电开关",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【跨企对标加分】在开关柜二次标准化与项目数据库设计中熟练用 EPLAN 相比 ABB/施耐德同样通用"
            },
            {
              "companyId": "dejishen-xm",
              "companyName": "德基申（厦门）电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【成套标准化加分】用于提高一二次融合环网箱/开关柜二次标准化出图与端子表生成效率"
            },
            {
              "companyId": "siert-xm",
              "companyName": "厦门航天思尔特",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算加分】掌握 EPLAN 自动线号与端子排报表导出更具竞争力"
            },
            {
              "companyId": "minghan-xm",
              "companyName": "厦门明翰电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【横向对标加分】掌握 EPLAN 标准化端子排表与线号自动生成更易对接成套厂"
            },
            {
              "companyId": "qunfeng-qz",
              "companyName": "福建群峰机械",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【标准化加分】掌握 EPLAN 自动化端子表与 BOM 导出更贴合成套装备企业升级方向"
            },
            {
              "companyId": "xuji-xiamen",
              "companyName": "许继（厦门）智能电力设备",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【效率加分】掌握 EPLAN 跨页关联与自动生成线号/BOM 在大型成套开关厂非常实用"
            }
          ]
        },
        {
          "name": "主流 PLC 编程（西门子/三菱等）",
          "category": "PLC与自动化",
          "count": 8,
          "pct": 28,
          "mustCount": 0,
          "plusCount": 8,
          "companyEntries": [
            {
              "companyId": "nflg",
              "companyName": "南方路机",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】了解西门子 S7-1200/1500 或三菱基本梯形图逻辑即可明显加分"
            },
            {
              "companyId": "hongfa",
              "companyName": "宏发股份",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】懂三菱/西门子/欧姆龙 PLC 基础控制逻辑极受自动化部门欢迎"
            },
            {
              "companyId": "fara-electronics",
              "companyName": "法拉电子",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】掌握 PLC 基础控制逻辑在技改方向非常吃香"
            },
            {
              "companyId": "jomoo",
              "companyName": "九牧集团（智能工厂）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【校招明确优先项】JD 明确写出「掌握 CAD、PLC 基础者优先」"
            },
            {
              "companyId": "ttm-quanzhou",
              "companyName": "铁拓机械",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】了解西门子等主流 PLC 基础有助于与研发三部程序编写无缝协同"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【PLC 电控设计明确加分】建霖非标产线同时看重画图+PLC 联调一体化能力"
            },
            {
              "companyId": "quangong-qz",
              "companyName": "福建泉工股份",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确衔接】熟悉西门子 S7-1200/1500（TIA Portal）能大幅提升与控制程序设计的协同效率"
            },
            {
              "companyId": "eastasia-mach-xm",
              "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【电控线索要求】第三方电气工程师线索涉及 PLC 原理与联控逻辑调试"
            }
          ]
        },
        {
          "name": "英语读写与技术交流",
          "category": "工程与软实力",
          "count": 6,
          "pct": 21,
          "mustCount": 3,
          "plusCount": 3,
          "companyEntries": [
            {
              "companyId": "abb-xiamen",
              "companyName": "ABB（厦门工业中心）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】具备良好英语读写能力，能看懂英文产品手册与处理英文邮件"
            },
            {
              "companyId": "uscxm",
              "companyName": "联芯集成电路",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】能阅读进口高低压设备英文技术说明书与监控界面"
            },
            {
              "companyId": "sinochem-quanzhou",
              "companyName": "中化泉州石化",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招硬门槛】CET-4 ≥ 425 分，且涉及进口大型机组配套电气资料阅读"
            },
            {
              "companyId": "huadian-xm",
              "companyName": "厦门华电开关",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 27 届统考要求】技术储备工程师与校招简章全部明文要求“良好的英语听说读写能力”"
            },
            {
              "companyId": "motic-electric-xm",
              "companyName": "麦克奥迪（厦门）电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【外企客户协同加分】产品直供 ABB 等国际一线电力装备大厂，能看懂 IEC 高压标准原文优先"
            },
            {
              "companyId": "xuji-xiamen",
              "companyName": "许继（厦门）智能电力设备",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【集团海外业务加分】能看懂 IEC 开关设备英文标准及海外项目技术规范"
            }
          ]
        },
        {
          "name": "电力电子拓扑（整流/斩波/逆变）",
          "category": "基础理论",
          "count": 4,
          "pct": 14,
          "mustCount": 2,
          "plusCount": 2,
          "companyEntries": [
            {
              "companyId": "kehua-data",
              "companyName": "科华数据",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】理解 AC/DC、DC/DC、DC/AC 基本变换电路"
            },
            {
              "companyId": "hithium",
              "companyName": "海辰储能",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】理解储能变流器 PCS 与直流变换基础原理"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【电源研发方向加分】若投递逆变电源/AIDC UPS 方向，需扎实掌握 DC/DC 与逆变拓扑"
            },
            {
              "companyId": "evada-xm",
              "companyName": "厦门爱维达电子",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 核心要求】熟练掌握整流、DC/DC、逆变等电力电子拓扑及电感变压器基本作用"
            }
          ]
        },
        {
          "name": "变频器与电机调试",
          "category": "PLC与自动化",
          "count": 3,
          "pct": 10,
          "mustCount": 1,
          "plusCount": 2,
          "companyEntries": [
            {
              "companyId": "nflg",
              "companyName": "南方路机",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】懂三相异步电机启停与变频调速基本原理（与电机学衔接）"
            },
            {
              "companyId": "sinochem-quanzhou",
              "companyName": "中化泉州石化",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【节能技改加分】炼化企业机泵变频节能改造多，懂高压/低压变频器原理很实用"
            },
            {
              "companyId": "eastasia-mach-xm",
              "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【产品核心基因】捷豹核心卖点即永磁变频螺杆机，电机拖动与变频调速参数最对口"
            }
          ]
        },
        {
          "name": "Altium Designer 硬件/PCB 基础",
          "category": "电气制图与选型",
          "count": 3,
          "pct": 10,
          "mustCount": 1,
          "plusCount": 2,
          "companyEntries": [
            {
              "companyId": "kehua-data",
              "companyName": "科华数据",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】若偏功率/控制单板方向，会 Altium Designer 或 Multisim/PSIM 仿真大加分"
            },
            {
              "companyId": "intretech",
              "companyName": "盈趣科技",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【硬件助理方向加分】了解 AD 原理图与 PCB 基础有助切入盈趣智能控制板硬件研发"
            },
            {
              "companyId": "evada-xm",
              "companyName": "厦门爱维达电子",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【单板硬件底线】会用 AD/EDA 工具查看硬件原理图与 PCB 功率环路布局"
            }
          ]
        },
        {
          "name": "储能系统架构（BMS / PCS / EMS）",
          "category": "基础理论",
          "count": 3,
          "pct": 10,
          "mustCount": 0,
          "plusCount": 3,
          "companyEntries": [
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【储能电气方向加分】理解电池簇高压盒（BDU）、BMS 与 PCS 接口架构"
            },
            {
              "companyId": "kinglong",
              "companyName": "金龙客车",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【迁移加分】懂锂电池包 BMS 采样与高压配电箱设计可平滑迁移至新能源客车三电"
            },
            {
              "companyId": "evada-xm",
              "companyName": "厦门爱维达电子",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【业务加分】了解储能 PCS 直流侧电池接口与并网控制需求"
            }
          ]
        },
        {
          "name": "Modbus / CAN / RS485 通信",
          "category": "通信协议",
          "count": 3,
          "pct": 10,
          "mustCount": 0,
          "plusCount": 3,
          "companyEntries": [
            {
              "companyId": "kinglong",
              "companyName": "金龙客车",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【整车电控加分】了解车载 CAN 总线物理层终端电阻与网络拓扑"
            },
            {
              "companyId": "dejishen-xm",
              "companyName": "德基申（厦门）电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【配电自动化加分】FTU/DTU 通过现场总线、以太网或 RS485 与后台主站及子单元实现遥信遥测遥控交互"
            },
            {
              "companyId": "eastasia-mach-xm",
              "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【多机联控加分】空压机控制器与变频器、物联网监控模块之间广泛采用 RS485/Modbus 通讯"
            }
          ]
        },
        {
          "name": "现场故障诊断与排故思维",
          "category": "工程与软实力",
          "count": 2,
          "pct": 7,
          "mustCount": 1,
          "plusCount": 1,
          "companyEntries": [
            {
              "companyId": "uscxm",
              "companyName": "联芯集成电路",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】安全红线意识拉满，具备水电气突发异常冷静排查逻辑"
            },
            {
              "companyId": "silan-xiamen",
              "companyName": "士兰集科 / 士兰明镓",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】具备高压安全红线意识与冷静的故障隔离思路"
            }
          ]
        },
        {
          "name": "示波器与万用表实操",
          "category": "仪器测试",
          "count": 2,
          "pct": 7,
          "mustCount": 0,
          "plusCount": 2,
          "companyEntries": [
            {
              "companyId": "intretech",
              "companyName": "盈趣科技",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】会动手上电排查电源轨电压、纹波与信号通断"
            },
            {
              "companyId": "eastasia-mach-xm",
              "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【试车台架加分】用万用表/钳形表/示波器辅助排查变频器报障与三相电流不平衡"
            }
          ]
        },
        {
          "name": "安规与 EMC 测试基础",
          "category": "仪器测试",
          "count": 1,
          "pct": 3,
          "mustCount": 0,
          "plusCount": 1,
          "companyEntries": [
            {
              "companyId": "motic-electric-xm",
              "companyName": "麦克奥迪（厦门）电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【高压绝缘核心加分】理解电气间隙、爬电距离、工频耐压与雷电冲击绝缘配合概念"
            }
          ]
        },
        {
          "name": "竞赛或电源实测项目经历",
          "category": "工程与软实力",
          "count": 1,
          "pct": 3,
          "mustCount": 0,
          "plusCount": 1,
          "companyEntries": [
            {
              "companyId": "evada-xm",
              "companyName": "厦门爱维达电子",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【官网明确优先项】有逆变器、UPS 或电赛电源开发/仿真经历优先考虑"
            }
          ]
        },
        {
          "name": "质量工具与 8D/RCA 分析",
          "category": "工程与软实力",
          "count": 1,
          "pct": 3,
          "mustCount": 0,
          "plusCount": 1,
          "companyEntries": [
            {
              "companyId": "wain-xm",
              "companyName": "厦门唯恩电气（WAIN）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 点名】新能源研发校招直接列出需系统学习 DFMEA、8D、5Why 与鱼骨图复盘"
            }
          ]
        },
        {
          "name": "C 语言与自动化脚本基础",
          "category": "软件与脚本",
          "count": 1,
          "pct": 3,
          "mustCount": 0,
          "plusCount": 1,
          "companyEntries": [
            {
              "companyId": "evada-xm",
              "companyName": "厦门爱维达电子",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【软件协同加分】官网软件岗要求 ARM 嵌入式 C 编程与 PWM 调制基础，懂 C 更易软硬协同"
            }
          ]
        }
      ],
      "travelCounts": {
        "极少出差": 12,
        "实习期厂内为主（转正偶尔出差）": 1,
        "实习期以泉州洛江基地研发与厂内装配为主": 1,
        "极少出差（立足厦门集美基地）": 1,
        "以厦门集美/灌口厂区为主（部分自动化设计岗涉及跨至漳州厂区协同）": 1,
        "极少出差（常驻泉州市惠安县泉惠石化工业园区）": 1,
        "低（主要在厦门海沧/集美/同安基地内部协同，极少长期出差）": 1,
        "实习期以泉州台商区基地研发与电控车间为主": 1,
        "设计助理以厦门湖里区火炬园总部为主；转入技术储备轮岗后需配合国网/南网现场技术交底": 1,
        "以海沧区东孚海投工业园设计办公为主，极少长期驻外": 1,
        "以集美厂内坐班/车间配合为主": 1,
        "翔安园区坐班为主，极少出差": 1,
        "极少出差（厦门海沧研发中心）": 1,
        "极少出差（立足厦门翔安火炬园基地）": 1,
        "极少出差（常驻厦门同安研发制造基地）": 1,
        "极少出差（立足翔安总部研发中心）": 1,
        "极少出差（立足泉州南安滨江研发中心）": 1,
        "以厦门翔安翔海路 6 号基地办公室及装配车间为主，较少出差": 1
      },
      "shiftCounts": {
        "无倒班": 4,
        "无倒班（节奏较快）": 1,
        "以白班研发/工程作息为主": 1,
        "工程规划岗以白班为主；厂务运行值班岗需保障 24h 供电而涉及轮班（面试需确认）": 1,
        "工程规划偏白班；运行保障需配合 24h 值班或轮流值守": 1,
        "部分厂务系统偏行政班，但动力供电保障存在白夜班轮流值守或节假日值班（面试需确认）": 1,
        "工程技术偏白班，动力供电运行保障涉及轮流值班": 1,
        "以白班现场及工程办公为主，技改上线期间配合车间排期": 1,
        "常白班周末双休（车间装配联调节点按项目协调）": 1,
        "常白班为主": 2,
        "研发及电气设计岗以常白班为主（设备交付调试节点需现场配合加班）": 1,
        "常白班为主（校招入职含半年车间轮岗）": 1,
        "研发及非标电控设计岗常白班为主（双休，新产线现场导入节点可能有加班）": 1,
        "技术管理与技改类岗位多为五天八小时常白班（注：本科生校招起步主渠道为需倒班的生产运行岗）": 1,
        "工程设计与厂务技术岗以五天八小时常白班为主（金鹭公开标注 5 天 7.5 小时，项目停产技改窗口期需现场跟进）": 1,
        "标准 8 小时双休制（新机台研发联调或出厂前检验节点需配合车间进度）": 1,
        "标准双休常白班制（研发样机验证或重点项目出厂验收节点配合加班）": 1,
        "标准白班（投标或重点电网交付图纸赶节点时需配合加班）": 1,
        "白班为主": 1,
        "五天八小时常白班": 1,
        "常规常白班（研发试制节点配合排班，官网配 19:00/20:30 加班班车）": 1,
        "研发及电气设计岗位常白班为主（项目交付期偶有加班）": 1,
        "官网校招明文周末双休（研发标准白班制）": 1,
        "常规白班工作制（交付节点配合加班，具体单双休待确认）": 1,
        "常规常白班标准工时（重点项目出图或交付节点配合加班）": 1
      }
    },
    {
      "roleId": "plc-debug",
      "roleName": "PLC 控制与自动化调试实习生",
      "shortName": "PLC 调试实习",
      "category": "控制与调试",
      "companyCount": 16,
      "companies": [
        {
          "id": "nflg",
          "name": "南方路机",
          "city": "泉州",
          "officialTitles": [
            "PLC 调试实习生",
            "自动化控制实习生（智控方向）"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "实习期厂内联调为主，转正后中～高频出差"
        },
        {
          "id": "jomoo",
          "name": "九牧集团（智能工厂）",
          "city": "泉州",
          "officialTitles": [
            "生产技术（电气 / 自动化方向 · 参照校招折算）",
            "PLC 编程与非标自动化设备调试工程师（南安灯塔工厂）"
          ],
          "shiftWork": "自动化与技改岗偏白班为主，产线大修或设备联调阶段需配合现场加班",
          "travelLevel": "极少出差（集中在南安各园区）"
        },
        {
          "id": "ttm-quanzhou",
          "name": "铁拓机械",
          "city": "泉州",
          "officialTitles": [
            "PLC 与 HMI 控制工程师（参照官网电气工程师职责拆解）",
            "成套装备自动化联调实习生"
          ],
          "shiftWork": "无流水线倒班（整机出厂联调阶段配合调试节点）",
          "travelLevel": "实习期厂内联调为主（转正后配合售后疑难处理偶有出差）"
        },
        {
          "id": "intretech",
          "name": "盈趣科技",
          "city": "厦门",
          "officialTitles": [
            "自动化项目助理工程师 / 电控调试（含子公司厦门攸信 · 参照折算）",
            "自动化测试系统开发与产线设备调试岗"
          ],
          "shiftWork": "常白班为主（产线设备导入及交付联调期间配合加班）",
          "travelLevel": "以厦门海沧园区及周边基地为主，出差较少"
        },
        {
          "id": "xiamen-ampace",
          "name": "厦门新能安（Ampace）",
          "city": "厦门",
          "officialTitles": [
            "电气设计（PLC 控制方向） / 上位机软件开发工程师（参照折算）",
            "产线自动化调试工程师（智能制造体系）"
          ],
          "shiftWork": "以常白班为主（产线新设备上线联调期会有阶段性加班）",
          "travelLevel": "极少出差"
        },
        {
          "id": "runner-xiamen",
          "name": "建霖家居（智能制造）",
          "city": "厦门",
          "officialTitles": [
            "机器人储干（研发/本科 · 厦门基地 · 参照校招折算）",
            "自动化 PLC 电控调试工程师（集美/漳州智能制造产线）"
          ],
          "shiftWork": "以常白班为主（产线停机改造或新设备上线调试阶段需配合车间窗口时间）",
          "travelLevel": "以厦门集美/灌口基地为主（偶有协同漳州基地可能）"
        },
        {
          "id": "tpv-xiamen",
          "name": "冠捷显示科技（厦门）",
          "city": "厦门",
          "officialTitles": [
            "产线自动化升级 / 机器人二次开发应用工程师（厦门翔安 · 参照校/社招折算）",
            "MES 数位化工程师 / 自动化治具调试助理"
          ],
          "shiftWork": "工程与自动化研发支持岗常白班为主（产线停机改造窗口期需配合夜间或周末调试）",
          "travelLevel": "极少出差（立足翔安基地，偶有与福清基地技术交流）"
        },
        {
          "id": "sinochem-quanzhou",
          "name": "中化泉州石化",
          "city": "泉州",
          "officialTitles": [
            "生产运行岗（仪表与自动化控制方向 · 2026/2027 校招本科直签）",
            "DCS / ESD 仪控系统运维助理工程师"
          ],
          "shiftWork": "生产装置仪控维护/值守岗需配合倒班或值班（具体班制视分配部门而定，长白班检维修科室除外）",
          "travelLevel": "几乎不出差（常驻惠安泉惠石化工业园区）"
        },
        {
          "id": "xiamen-tungsten",
          "name": "厦门钨业 / 厦钨新能",
          "city": "厦门",
          "officialTitles": [
            "电气自动化工程师（厦钨新能海沧基地 · 参照校/社招折算）",
            "自动化控制 / PLC 与工业数字化助理工程师（PLC/DCS/SCADA 方向）"
          ],
          "shiftWork": "自动化工程开发岗以常白班为主（新产线安装联调及窑炉/机台停机改造窗口需配合现场跟进）",
          "travelLevel": "立足海沧/集美厂区则出差少（若参与宁德/三明/成都/海外新基地筹建，可能涉及阶段性出差）"
        },
        {
          "id": "quangong-qz",
          "name": "福建泉工股份",
          "city": "泉州",
          "officialTitles": [
            "PLC 与触摸屏调试工程师（参照官网电气工程师职责拆解）",
            "成套装备电控联调助理实习生"
          ],
          "shiftWork": "研发联调常规白班双休（整机出厂检验抢交期节点需配合车间调试排期）",
          "travelLevel": "实习期以泉州台商区厂内联调为主（转正后复杂项目偶有现场技术支援）"
        },
        {
          "id": "haiwell-xm",
          "name": "厦门海为科技（Haiwell）",
          "city": "厦门",
          "officialTitles": [
            "PLC 与工业组态应用实习生（参照官网区域技术工程师职责折算）",
            "自动化解决方案与工控演示台调试助理（集美软件园三期）"
          ],
          "shiftWork": "5 天 8 小时周末双休（8:30–17:15，如挂技术支持组可能参与周六轮值调休）",
          "travelLevel": "厦门集美软件园三期/翔安基地为主（注意区别全国驻点型区域技术岗位）"
        },
        {
          "id": "hengan-qz",
          "name": "恒安集团（晋江/泉州基地）",
          "city": "泉州",
          "officialTitles": [
            "电气工程师 / 自动化工程师（参照恒安集团晋江产线自动化招聘口径折算）",
            "智能产线 PLC 与 SCADA 技改助理"
          ],
          "shiftWork": "自动化技改与中控支持岗以白班为主，但在产线停机窗口抢修或新线改造联调阶段需配合车间夜班/周末停机时间调试",
          "travelLevel": "以晋江安海恒安工业城智能工厂内部为主，极少外出出差"
        },
        {
          "id": "siert-xm",
          "name": "厦门航天思尔特",
          "city": "厦门",
          "officialTitles": [
            "电气调试工程师（机器人/智能物流）",
            "PLC 程序调试员 / 自动化助理"
          ],
          "shiftWork": "白班为主（非标联调期可能加班）",
          "travelLevel": "厂内联调为主，转正或现场交付岗需出差"
        },
        {
          "id": "minghan-xm",
          "name": "厦门明翰电气",
          "city": "厦门",
          "officialTitles": [
            "项目工程师（电气自动化产品 · 折算实习/助理）",
            "配网自动化与工控调试助理"
          ],
          "shiftWork": "常白班为主",
          "travelLevel": "翔安园区项目支持为主，偶需配合现场交付"
        },
        {
          "id": "fourfaith-xm",
          "name": "厦门四信（四信数字科技）",
          "city": "厦门",
          "officialTitles": [
            "工业物联网网关与 PLC 协议联调助理（四信工业业务方向折算）"
          ],
          "shiftWork": "常规白班工作制",
          "travelLevel": "实验室联调在集美总部为主（配合客户工业现场网关部署时偶有短差）"
        },
        {
          "id": "qunfeng-qz",
          "name": "福建群峰机械",
          "city": "泉州",
          "officialTitles": [
            "厂内电气与 PLC 调试助理实习生（参照社招调试岗折算）",
            "砌块/固废成套产线出厂联调跟岗生"
          ],
          "shiftWork": "厂内白班为主（出厂试产交付节点偶有加班，须提前确认是否单休或大小周）",
          "travelLevel": "厂内联调实习固定在泉州南安滨江基地（注：正式现场调试岗出差频繁）"
        }
      ],
      "skills": [
        {
          "name": "主流 PLC 编程（西门子/三菱等）",
          "category": "PLC与自动化",
          "count": 16,
          "pct": 100,
          "mustCount": 16,
          "plusCount": 0,
          "companyEntries": [
            {
              "companyId": "nflg",
              "companyName": "南方路机",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【实习底线】掌握至少一种主流 PLC（西门子/三菱）基础编程思维与 I/O 概念"
            },
            {
              "companyId": "jomoo",
              "companyName": "九牧集团（智能工厂）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】官方岗位明确优先与核心要求：掌握西门子/三菱 PLC 基础与程序逻辑"
            },
            {
              "companyId": "ttm-quanzhou",
              "companyName": "铁拓机械",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 折算底线】研发三部职责明确包含 PLC 程序编写与运行调试"
            },
            {
              "companyId": "intretech",
              "companyName": "盈趣科技",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 要求】熟悉 PLC 控制逻辑与非标自动化设备联调"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 要求】熟悉西门子/三菱等主流 PLC 编程逻辑与产线设备控制联调"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开岗位核心】熟悉西门子或三菱 PLC 梯形图逻辑、定时计数及安全互锁编程"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 要求】掌握三菱/西门子/欧姆龙等主流 PLC 逻辑编程与联机监控"
            },
            {
              "companyId": "sinochem-quanzhou",
              "companyName": "中化泉州石化",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【自控折算底线】掌握顺控、联锁逻辑与数字/模拟量信号处理，便于向化工 DCS/ESD 迁移"
            },
            {
              "companyId": "xiamen-tungsten",
              "companyName": "厦门钨业 / 厦钨新能",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开岗位核心底线】精通西门子/三菱等主流 PLC 逻辑编程、联机监控与产线程序优化"
            },
            {
              "companyId": "quangong-qz",
              "companyName": "福建泉工股份",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确点名】官网明确要求精通西门子 TIA Portal（S7-1200/1500）等 PLC 编程软件"
            },
            {
              "companyId": "haiwell-xm",
              "companyName": "厦门海为科技（Haiwell）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】熟练 PLC 编程与调试（懂西门子/三菱逻辑即可快速迁移海为 PLC，熟悉海为生态更优）"
            },
            {
              "companyId": "hengan-qz",
              "companyName": "恒安集团（晋江/泉州基地）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【自动化核心】熟练掌握西门子 S7 系列、三菱或欧姆龙等主流 PLC 逻辑编程与硬件组态"
            },
            {
              "companyId": "siert-xm",
              "companyName": "厦门航天思尔特",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】熟悉西门子/三菱等主流 PLC 基础编程与控制逻辑"
            },
            {
              "companyId": "minghan-xm",
              "companyName": "厦门明翰电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【工控业务底线】了解工控系统常见 PLC 逻辑控制与 I/O 信号调试"
            },
            {
              "companyId": "fourfaith-xm",
              "companyName": "厦门四信（四信数字科技）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【联调适配底线】了解主流 PLC 数据区地址与通讯配置（注：四信不以编写复杂产线 PLC 控制为主业，而是做网关数据采集对接）"
            },
            {
              "companyId": "qunfeng-qz",
              "companyName": "福建群峰机械",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【重工产线核心】大型砌块/固废整线高度依赖主流 PLC 逻辑与安全联锁（企业主力品牌面试时确认）"
            }
          ]
        },
        {
          "name": "HMI 触摸屏与组态软件",
          "category": "PLC与自动化",
          "count": 16,
          "pct": 100,
          "mustCount": 6,
          "plusCount": 10,
          "companyEntries": [
            {
              "companyId": "nflg",
              "companyName": "南方路机",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】了解触摸屏或组态画面与 PLC 变量绑定的基本方式"
            },
            {
              "companyId": "jomoo",
              "companyName": "九牧集团（智能工厂）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】会做基础 HMI 人机界面组态与报警页面方便参与产线调试"
            },
            {
              "companyId": "ttm-quanzhou",
              "companyName": "铁拓机械",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 折算底线】官网明确列出负责「PLC 程序及 HMI 程序编写」"
            },
            {
              "companyId": "intretech",
              "companyName": "盈趣科技",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】能搭建工装调试人机交互与报警诊断界面"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】能协助修改 HMI 设备调试画面与报警诊断页"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【产线标配】能修改 HMI 按钮、IO 监控与报警诊断画面以便产线操作员使用"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 要求】会编写触摸屏调试界面与产线手动调试画面"
            },
            {
              "companyId": "sinochem-quanzhou",
              "companyName": "中化泉州石化",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【DCS/监控通用底线】理解工控组态画面、趋势曲线、报警分级与联锁旁路逻辑概念"
            },
            {
              "companyId": "xiamen-tungsten",
              "companyName": "厦门钨业 / 厦钨新能",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【人机监控加分】会修改产线触摸屏与 SCADA 监控界面报警与手动调试页"
            },
            {
              "companyId": "quangong-qz",
              "companyName": "福建泉工股份",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确点名】官网明确要求熟练掌握触摸屏（HMI）编程、报警组态与人机交互画面开发"
            },
            {
              "companyId": "haiwell-xm",
              "companyName": "厦门海为科技（Haiwell）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】熟练人机界面（HMI）及 SCADA 组态画面开发与变量绑定"
            },
            {
              "companyId": "hengan-qz",
              "companyName": "恒安集团（晋江/泉州基地）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【中控协同核心】熟悉产线 HMI 画面参数设定及 SCADA 监控报警变量映射"
            },
            {
              "companyId": "siert-xm",
              "companyName": "厦门航天思尔特",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算加分】会基础 HMI 界面联调与报警页面测试更有优势"
            },
            {
              "companyId": "minghan-xm",
              "companyName": "厦门明翰电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【能源管理加分】了解综合能源管理系统/配电管家上位组态逻辑更易切入项目"
            },
            {
              "companyId": "fourfaith-xm",
              "companyName": "厦门四信（四信数字科技）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【云组态协同加分】理解上位机组态监控画面与变量绑定逻辑便于对接物联网云平台"
            },
            {
              "companyId": "qunfeng-qz",
              "companyName": "福建群峰机械",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【人机联调加分】核对触摸屏手动调试页、参数设定与故障报警弹窗映射"
            }
          ]
        },
        {
          "name": "电气原理图识读",
          "category": "电气制图与选型",
          "count": 15,
          "pct": 94,
          "mustCount": 15,
          "plusCount": 0,
          "companyEntries": [
            {
              "companyId": "nflg",
              "companyName": "南方路机",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【实习底线】能按原理图对照查控制柜端子和 I/O 信号"
            },
            {
              "companyId": "jomoo",
              "companyName": "九牧集团（智能工厂）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】能读懂非标自动化设备电柜图纸与传感器/执行器接线图"
            },
            {
              "companyId": "ttm-quanzhou",
              "companyName": "铁拓机械",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】能对照图纸快速核对控制柜 I/O 点表与外部传感器接线"
            },
            {
              "companyId": "intretech",
              "companyName": "盈趣科技",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】能读懂非标测试治具与产线控制柜电控接线图"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】能对照控制柜图纸排查 PLC 输入输出信号接线与继电器联锁"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【现场调试底线】能顺着图纸查清传感器 PNP/NPN 接线、电磁阀与 PLC I/O 映射"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 要求】熟练识读自动化非标改造控制柜电气原理图与 I/O 分配"
            },
            {
              "companyId": "sinochem-quanzhou",
              "companyName": "中化泉州石化",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【机柜间接线底线】能看懂仪控机柜供电分配、安全栅及电磁阀联锁控制回路图"
            },
            {
              "companyId": "xiamen-tungsten",
              "companyName": "厦门钨业 / 厦钨新能",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【自动化调试底线】能顺着产线电控柜图纸快速核对强弱电接线、安全回路与 PLC 点位"
            },
            {
              "companyId": "quangong-qz",
              "companyName": "福建泉工股份",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【联调底线】能对照电控图纸在现场快速定位 PLC DI/DO 模块、继电器与执行机构接线"
            },
            {
              "companyId": "haiwell-xm",
              "companyName": "厦门海为科技（Haiwell）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 折算底线】能独立读懂工控演示箱与常规电控柜强弱电原理图"
            },
            {
              "companyId": "hengan-qz",
              "companyName": "恒安集团（晋江/泉州基地）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【技改底线】能对照多页复杂产线电控图纸定位 PLC 模块地址、伺服使能与安全回路"
            },
            {
              "companyId": "siert-xm",
              "companyName": "厦门航天思尔特",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】能准确识读非标自动化设备电气原理图与二次回路"
            },
            {
              "companyId": "minghan-xm",
              "companyName": "厦门明翰电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 折算底线】能对照工控与配电自动化图纸核查接线与接口信号"
            },
            {
              "companyId": "qunfeng-qz",
              "companyName": "福建群峰机械",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【厂内联调底线】8 周实习核心产出即完整读懂一套成套砖机电气控制柜原理图与端子接线"
            }
          ]
        },
        {
          "name": "现场故障诊断与排故思维",
          "category": "工程与软实力",
          "count": 15,
          "pct": 94,
          "mustCount": 14,
          "plusCount": 1,
          "companyEntries": [
            {
              "companyId": "nflg",
              "companyName": "南方路机",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【实习底线】具备按信号链排查传感器/继电器/输出异常的逻辑思维"
            },
            {
              "companyId": "jomoo",
              "companyName": "九牧集团（智能工厂）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】具备现场设备电气异常排查能力，能适应智造车间现场节奏"
            },
            {
              "companyId": "ttm-quanzhou",
              "companyName": "铁拓机械",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【仰恩访企实证】座谈明确提出对电气控制、设备调试与运维检修排故能力的要求"
            },
            {
              "companyId": "intretech",
              "companyName": "盈趣科技",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】能定位传感器、气缸电磁阀或测试通信中断等产线联调异常"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】具备联调信号丢帧、传感器误动作与运动超限的排查能力"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 要求】具备动手能力与现场排查工装卡阻、信号丢失问题的思维"
            },
            {
              "companyId": "sinochem-quanzhou",
              "companyName": "中化泉州石化",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【安全仪表底线】遇到 4–20mA 信号波动、调节阀卡涩或联锁误动作能逐段排查（现场变送器→安全栅→卡件）"
            },
            {
              "companyId": "xiamen-tungsten",
              "companyName": "厦门钨业 / 厦钨新能",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【车间联调加分】具备快速定位现场传感器失效、通信掉线或变频器过流报障能力"
            },
            {
              "companyId": "quangong-qz",
              "companyName": "福建泉工股份",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【联调底线】具备结合 PLC 在线监控与信号链排查传感器、电磁阀或联锁卡点的能力"
            },
            {
              "companyId": "haiwell-xm",
              "companyName": "厦门海为科技（Haiwell）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【工控调试底线】能快速判断通信掉线、寄存器地址错位还是外部接线异常"
            },
            {
              "companyId": "hengan-qz",
              "companyName": "恒安集团（晋江/泉州基地）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【调试底线】能定位工业现场由总线丢包、电磁干扰或硬件接线松动引起的自动化联锁异常"
            },
            {
              "companyId": "siert-xm",
              "companyName": "厦门航天思尔特",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】具备良好的动手接线及现场电气信号排查能力"
            },
            {
              "companyId": "minghan-xm",
              "companyName": "厦门明翰电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网项目岗明确要求】分析与解决问题能力强，能逐级排查测试与联调异常"
            },
            {
              "companyId": "fourfaith-xm",
              "companyName": "厦门四信（四信数字科技）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【联调排错底线】排查波特率、站号、字节序或接线极性导致的网关采集失败"
            },
            {
              "companyId": "qunfeng-qz",
              "companyName": "福建群峰机械",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【出厂调试底线】掌握从供电→继电器/保险→传感器→PLC 输入输出的逐段排查逻辑"
            }
          ]
        },
        {
          "name": "Modbus / CAN / RS485 通信",
          "category": "通信协议",
          "count": 14,
          "pct": 88,
          "mustCount": 3,
          "plusCount": 11,
          "companyEntries": [
            {
              "companyId": "jomoo",
              "companyName": "九牧集团（智能工厂）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】了解 Modbus/Profinet 等工业现场总线与仪表通信调试"
            },
            {
              "companyId": "ttm-quanzhou",
              "companyName": "铁拓机械",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】了解工业现场称重仪表、温控器与 PLC 之间的串口/总线通信"
            },
            {
              "companyId": "intretech",
              "companyName": "盈趣科技",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 加分】熟悉工业现场总线与仪器串口通信协议更易切入 ITTS 集成"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【联调加分】熟悉 Modbus/RS485 或电池测试常用的 CAN 通信协议"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【数字化加分】了解 Modbus/RS485 或以太网协议对接 MES 数据采集与机器人通信"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【联调加分】了解串口/Modbus 与工业以太网通信以便对接扫码枪、治具与 MES"
            },
            {
              "companyId": "sinochem-quanzhou",
              "companyName": "中化泉州石化",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【仪控通信加分】理解现场总线、Modbus 与串口通信在大型炼化系统子站集成中的作用"
            },
            {
              "companyId": "xiamen-tungsten",
              "companyName": "厦门钨业 / 厦钨新能",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【智能工厂重点】公开岗位明确涉及 Profinet/Modbus 与 OPC UA/MQTT 对接 MES 系统"
            },
            {
              "companyId": "quangong-qz",
              "companyName": "福建泉工股份",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】具备一定工业网络系统集成与现场总线/串口通信组建经验很加分"
            },
            {
              "companyId": "haiwell-xm",
              "companyName": "厦门海为科技（Haiwell）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【工控原厂核心】PLC、HMI、网关（Cloud Box）与第三方仪表/变频器联动高度依赖 Modbus-RTU/TCP 与 RS-485"
            },
            {
              "companyId": "hengan-qz",
              "companyName": "恒安集团（晋江/泉州基地）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【智能工厂加分】用于打通底层 PLC、仪表传感器、码垛机器人与 SCADA 数据采集网关"
            },
            {
              "companyId": "siert-xm",
              "companyName": "厦门航天思尔特",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算加分】了解工业现场总线或串口通信便于对接机器人与上位机"
            },
            {
              "companyId": "minghan-xm",
              "companyName": "厦门明翰电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【配网终端加分】明翰自动化研发 DTU/TTU 与通讯管理终端，懂 Modbus/RS485 极加分"
            },
            {
              "companyId": "fourfaith-xm",
              "companyName": "厦门四信（四信数字科技）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【工业网关核心】工业网关与下位机 PLC 对接高度依赖 Modbus-RTU/TCP、串口与工业以太网"
            }
          ]
        },
        {
          "name": "变频器与电机调试",
          "category": "PLC与自动化",
          "count": 11,
          "pct": 69,
          "mustCount": 3,
          "plusCount": 8,
          "companyEntries": [
            {
              "companyId": "nflg",
              "companyName": "南方路机",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】了解变频器启停控制与模拟量/通信调速基础"
            },
            {
              "companyId": "jomoo",
              "companyName": "九牧集团（智能工厂）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】熟悉伺服驱动、变频器参数整定及电机控制原理在灯塔工厂产线很实用"
            },
            {
              "companyId": "ttm-quanzhou",
              "companyName": "铁拓机械",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】熟悉搅拌/输送皮带三相异步电机与变频调速参数设置"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】会设置变频器或步进/伺服基础参数便于跟线调试"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【联调加分】掌握传送带变频器与步进/伺服电机点动、回零及限位参数设置"
            },
            {
              "companyId": "xiamen-tungsten",
              "companyName": "厦门钨业 / 厦钨新能",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 明确要求】掌握变频器、伺服驱动及电机控制参数整定与启停调试"
            },
            {
              "companyId": "quangong-qz",
              "companyName": "福建泉工股份",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【成套装备加分】了解振动电机、输送带变频调速与软启动参数设定"
            },
            {
              "companyId": "haiwell-xm",
              "companyName": "厦门海为科技（Haiwell）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【招聘 JD 加分】本地技术支持招聘明确提及了解变频器与伺服驱动调试"
            },
            {
              "companyId": "hengan-qz",
              "companyName": "恒安集团（晋江/泉州基地）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【产线控制底线】理解变频器参数整定、伺服/步进电机驱动控制与高速同步基本概念"
            },
            {
              "companyId": "siert-xm",
              "companyName": "厦门航天思尔特",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】理解变频器、伺服驱动与常用电机控制应用基础"
            },
            {
              "companyId": "qunfeng-qz",
              "companyName": "福建群峰机械",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【驱动联调加分】熟悉振动电机、输送带变频器及双伺服驱动基础启停与故障复位"
            }
          ]
        },
        {
          "name": "AutoCAD / EPLAN 电气制图",
          "category": "电气制图与选型",
          "count": 6,
          "pct": 38,
          "mustCount": 2,
          "plusCount": 4,
          "companyEntries": [
            {
              "companyId": "intretech",
              "companyName": "盈趣科技",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】会画简单工装电控原理图便于独立承担小型改造"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 要求】会使用 AutoCAD（或 EPLAN）绘制改造项目电气图纸"
            },
            {
              "companyId": "xiamen-tungsten",
              "companyName": "厦门钨业 / 厦钨新能",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【图档修改加分】技改调试中能独立使用 AutoCAD 或 EPLAN 更新修改局部接线图"
            },
            {
              "companyId": "haiwell-xm",
              "companyName": "厦门海为科技（Haiwell）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确点名】官网要求熟练 CAD 绘图，能辅助绘制标准电控柜与接线图"
            },
            {
              "companyId": "hengan-qz",
              "companyName": "恒安集团（晋江/泉州基地）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【技改绘图加分】新设备改造与线号变更需同步修订电气原理图与端子图"
            },
            {
              "companyId": "minghan-xm",
              "companyName": "厦门明翰电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网项目岗明确要求】熟练使用 CAD 等制图软件辅助项目技术支持"
            }
          ]
        },
        {
          "name": "技术文档与测试报告编写",
          "category": "工程与软实力",
          "count": 5,
          "pct": 31,
          "mustCount": 0,
          "plusCount": 5,
          "companyEntries": [
            {
              "companyId": "jomoo",
              "companyName": "九牧集团（智能工厂）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】规范整理程序备份、调试台账与技改验收文档"
            },
            {
              "companyId": "sinochem-quanzhou",
              "companyName": "中化泉州石化",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【央企安全管理加分】规范记录联锁校验表单与仪表检修变更台账"
            },
            {
              "companyId": "quangong-qz",
              "companyName": "福建泉工股份",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 要求】能独立整理 PLC 程序说明、I/O 点表与出厂调试报告"
            },
            {
              "companyId": "fourfaith-xm",
              "companyName": "厦门四信（四信数字科技）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【应用案例加分】编写不同型号 PLC 接入四信工业网关的图文实操指南"
            },
            {
              "companyId": "qunfeng-qz",
              "companyName": "福建群峰机械",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【测试规范加分】用规范表格沉淀出厂通电测试项、I/O 核对表与排故案例"
            }
          ]
        },
        {
          "name": "机械识图与气动液压基础",
          "category": "产线设备运维",
          "count": 4,
          "pct": 25,
          "mustCount": 1,
          "plusCount": 3,
          "companyEntries": [
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【智能装配加分】厨卫/净水装配专机大量采用气缸夹具，懂电磁阀与气路调试极实用"
            },
            {
              "companyId": "quangong-qz",
              "companyName": "福建泉工股份",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【装备特性加分】制砖成型机大量依赖液压站与比例阀控制，懂液压电磁阀换向原理更易上手调试"
            },
            {
              "companyId": "siert-xm",
              "companyName": "厦门航天思尔特",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算加分】了解气动执行元件与工装夹具联动反馈更易上手"
            },
            {
              "companyId": "qunfeng-qz",
              "companyName": "福建群峰机械",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【机电液装备核心】砖机与压机采用大量液压比例阀、电磁换向阀与气缸执行机构，懂机电液联动极关键"
            }
          ]
        },
        {
          "name": "测试上位机基础（LabVIEW / C#）",
          "category": "软件与脚本",
          "count": 3,
          "pct": 19,
          "mustCount": 1,
          "plusCount": 2,
          "companyEntries": [
            {
              "companyId": "intretech",
              "companyName": "盈趣科技",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 明确要求】ITTS 与自动化测试系统高频考察 C#/上位机及数据采集基础"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【智能制造明确加分】新能安智能制造条线单列上位机开发岗，懂 C#/.NET 或 LabVIEW 极吃香"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【产线自动化加分】冠捷产线自动化测试与 MES 集成重视 C#/脚本基础"
            }
          ]
        },
        {
          "name": "低压配电与元器件选型",
          "category": "电气制图与选型",
          "count": 3,
          "pct": 19,
          "mustCount": 0,
          "plusCount": 3,
          "companyEntries": [
            {
              "companyId": "nflg",
              "companyName": "南方路机",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】认识现场常见光电开关、接近开关与电磁阀接线"
            },
            {
              "companyId": "ttm-quanzhou",
              "companyName": "铁拓机械",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】熟悉控制柜继电器、传感器与电源模块接线规格"
            },
            {
              "companyId": "haiwell-xm",
              "companyName": "厦门海为科技（Haiwell）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】熟悉低压配电常识与常见继电器、开关电源、接触器选型应用"
            }
          ]
        },
        {
          "name": "英语读写与技术交流",
          "category": "工程与软实力",
          "count": 2,
          "pct": 13,
          "mustCount": 1,
          "plusCount": 1,
          "companyEntries": [
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【厦门机器人/自动化线索加分】部分公开线索明确要求 CET-4 以阅读进口设备/机器人手册"
            },
            {
              "companyId": "sinochem-quanzhou",
              "companyName": "中化泉州石化",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招简章明确硬门槛】CET-4 ≥ 425 分硬性要求，同时便于阅读进口仪表与 DCS 英文手册"
            }
          ]
        },
        {
          "name": "C 语言与自动化脚本基础",
          "category": "软件与脚本",
          "count": 2,
          "pct": 13,
          "mustCount": 0,
          "plusCount": 2,
          "companyEntries": [
            {
              "companyId": "intretech",
              "companyName": "盈趣科技",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 加分】熟悉 C/C++/Python 等任一编程用于测试逻辑编写加分"
            },
            {
              "companyId": "xiamen-tungsten",
              "companyName": "厦门钨业 / 厦钨新能",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【数字化升级加分】厦钨新能重视工业互联网/AI 预测性维护数据清洗，懂代码基础更出彩"
            }
          ]
        },
        {
          "name": "储能系统架构（BMS / PCS / EMS）",
          "category": "基础理论",
          "count": 1,
          "pct": 6,
          "mustCount": 0,
          "plusCount": 1,
          "companyEntries": [
            {
              "companyId": "minghan-xm",
              "companyName": "厦门明翰电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【业务延伸加分】了解储能变流升压一体机及智慧储能系统架构有助对接新能源项目"
            }
          ]
        },
        {
          "name": "电路与模数电基础",
          "category": "基础理论",
          "count": 1,
          "pct": 6,
          "mustCount": 0,
          "plusCount": 1,
          "companyEntries": [
            {
              "companyId": "hengan-qz",
              "companyName": "恒安集团（晋江/泉州基地）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【工科基础】理解强弱电隔离、模拟量 4–20mA 抗干扰接地与电源分配"
            }
          ]
        },
        {
          "name": "示波器与万用表实操",
          "category": "仪器测试",
          "count": 1,
          "pct": 6,
          "mustCount": 0,
          "plusCount": 1,
          "companyEntries": [
            {
              "companyId": "sinochem-quanzhou",
              "companyName": "中化泉州石化",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【回路校准加分】熟练用万用表测量 24VDC 回路电压与 4–20mA 标准电流信号"
            }
          ]
        }
      ],
      "travelCounts": {
        "实习期厂内联调为主，转正后中～高频出差": 1,
        "极少出差（集中在南安各园区）": 1,
        "实习期厂内联调为主（转正后配合售后疑难处理偶有出差）": 1,
        "以厦门海沧园区及周边基地为主，出差较少": 1,
        "极少出差": 1,
        "以厦门集美/灌口基地为主（偶有协同漳州基地可能）": 1,
        "极少出差（立足翔安基地，偶有与福清基地技术交流）": 1,
        "几乎不出差（常驻惠安泉惠石化工业园区）": 1,
        "立足海沧/集美厂区则出差少（若参与宁德/三明/成都/海外新基地筹建，可能涉及阶段性出差）": 1,
        "实习期以泉州台商区厂内联调为主（转正后复杂项目偶有现场技术支援）": 1,
        "厦门集美软件园三期/翔安基地为主（注意区别全国驻点型区域技术岗位）": 1,
        "以晋江安海恒安工业城智能工厂内部为主，极少外出出差": 1,
        "厂内联调为主，转正或现场交付岗需出差": 1,
        "翔安园区项目支持为主，偶需配合现场交付": 1,
        "实验室联调在集美总部为主（配合客户工业现场网关部署时偶有短差）": 1,
        "厂内联调实习固定在泉州南安滨江基地（注：正式现场调试岗出差频繁）": 1
      },
      "shiftCounts": {
        "无倒班": 1,
        "自动化与技改岗偏白班为主，产线大修或设备联调阶段需配合现场加班": 1,
        "无流水线倒班（整机出厂联调阶段配合调试节点）": 1,
        "常白班为主（产线设备导入及交付联调期间配合加班）": 1,
        "以常白班为主（产线新设备上线联调期会有阶段性加班）": 1,
        "以常白班为主（产线停机改造或新设备上线调试阶段需配合车间窗口时间）": 1,
        "工程与自动化研发支持岗常白班为主（产线停机改造窗口期需配合夜间或周末调试）": 1,
        "生产装置仪控维护/值守岗需配合倒班或值班（具体班制视分配部门而定，长白班检维修科室除外）": 1,
        "自动化工程开发岗以常白班为主（新产线安装联调及窑炉/机台停机改造窗口需配合现场跟进）": 1,
        "研发联调常规白班双休（整机出厂检验抢交期节点需配合车间调试排期）": 1,
        "5 天 8 小时周末双休（8:30–17:15，如挂技术支持组可能参与周六轮值调休）": 1,
        "自动化技改与中控支持岗以白班为主，但在产线停机窗口抢修或新线改造联调阶段需配合车间夜班/周末停机时间调试": 1,
        "白班为主（非标联调期可能加班）": 1,
        "常白班为主": 1,
        "常规白班工作制": 1,
        "厂内白班为主（出厂试产交付节点偶有加班，须提前确认是否单休或大小周）": 1
      }
    },
    {
      "roleId": "fab-equip",
      "roleName": "产线设备 / 维护工程实习生",
      "shortName": "设备工程实习",
      "category": "产线运维与改善",
      "companyCount": 17,
      "companies": [
        {
          "id": "abb-xiamen",
          "name": "ABB（厦门工业中心）",
          "city": "厦门",
          "officialTitles": [
            "设备维护实习生",
            "生产工程 / 精益改善实习生"
          ],
          "shiftWork": "实习生一般跟随白班导师（具体排班以部门为准，待核实）",
          "travelLevel": "极少出差"
        },
        {
          "id": "hithium",
          "name": "海辰储能",
          "city": "厦门",
          "officialTitles": [
            "设备工程师实习生（同安智能工厂）",
            "产线自动化实习生"
          ],
          "shiftWork": "产线 24h 运转，转正后可能两班倒/白夜班（实习期排班面试时务必确认）",
          "travelLevel": "极少出差"
        },
        {
          "id": "hongfa",
          "name": "宏发股份",
          "city": "厦门",
          "officialTitles": [
            "设备工程师实习生（自动化装配线）",
            "自动化 / TPM 技术实习生"
          ],
          "shiftWork": "以白班一线跟岗为主（具体看车间排班，待核实）",
          "travelLevel": "极少出差"
        },
        {
          "id": "fara-electronics",
          "name": "法拉电子",
          "city": "厦门",
          "officialTitles": [
            "设备工程师（参照校招初级岗折算）",
            "产线设备维护与自动化技术岗"
          ],
          "shiftWork": "部分产线设备岗涉及倒班或跟班（以分厂为准，待核实）",
          "travelLevel": "极少出差"
        },
        {
          "id": "tianma-xiamen",
          "name": "天马微电子（厦门）",
          "city": "厦门",
          "officialTitles": [
            "设备工程师实习生（Array / Cell / Module 段）",
            "产线设备技术员实习生（厦门翔安基地）"
          ],
          "shiftWork": "产线 7×24 运转，多涉及白夜班两班倒或轮班值守（实习期跟班制视科室而定）",
          "travelLevel": "极少出差"
        },
        {
          "id": "sanan-opto",
          "name": "三安光电（厦门/泉州）",
          "city": "厦门/泉州",
          "officialTitles": [
            "设备工程师（参照校招初级岗折算）",
            "半导体设备 / 自动化机台技术员实习生（厦门/泉州基地）"
          ],
          "shiftWork": "技术员多涉及两班倒；工程师长白班为主但需轮流值班或 On-call",
          "travelLevel": "极少出差"
        },
        {
          "id": "uscxm",
          "name": "联芯集成电路",
          "city": "厦门",
          "officialTitles": [
            "设备工程师实习生（EE · 暑期提前批）",
            "12 寸晶圆制造设备工程实习生（薄膜 / 刻蚀 / 光刻 / 扩散段）"
          ],
          "shiftWork": "暑期实习以跟白班导师为主；转正后一线 EE 前期大概率涉及倒班（做二休二/四班两运转）或轮流 On-call",
          "travelLevel": "极少出差"
        },
        {
          "id": "silan-xiamen",
          "name": "士兰集科 / 士兰明镓",
          "city": "厦门",
          "officialTitles": [
            "生产实习生（士兰明镓 · 芯片制程与高精设备操作真实实习 JD）",
            "设备工程师（士兰集科 · 参照校招本科 80 人需求折算）"
          ],
          "shiftWork": "生产实习生明确两班倒（8:00–20:00 / 20:00–8:00，月休 4–6 天）；正式设备工程师通常涉及轮班或 On-call",
          "travelLevel": "极少出差"
        },
        {
          "id": "jomoo",
          "name": "九牧集团（智能工厂）",
          "city": "泉州",
          "officialTitles": [
            "自动化产线设备运维工程师（南安灯塔工厂 · 参照校/社招折算）",
            "生产设备管理与点检技术岗"
          ],
          "shiftWork": "工程管理偏白班，部分连续生产工段或黑灯产线值守需配合排班/值班",
          "travelLevel": "极少出差"
        },
        {
          "id": "xiamen-ampace",
          "name": "厦门新能安（Ampace）",
          "city": "厦门",
          "officialTitles": [
            "“芯”跃计划—设备技术储备干部（同安智能制造 · 参照折算）",
            "智能设备工程师 / 机械设备改善工程师 / 厂房运维工程师"
          ],
          "shiftWork": "制造产线运转强度高，转正后「设备技术/厂房运维」可能涉及白夜班轮值或车间跟产加班",
          "travelLevel": "极少出差（集中在同安基地）"
        },
        {
          "id": "runner-xiamen",
          "name": "建霖家居（智能制造）",
          "city": "厦门",
          "officialTitles": [
            "智造营运类（PE / IE / 产线设备工程方向 · 参照校招折算）",
            "智能产线设备维护与自动化改善工程师（集美/灌口工厂）"
          ],
          "shiftWork": "制造营运及车间设备岗随生产排期运转，部分产线维护岗可能涉及倒班或节前跟产加班（面试需确认具体分厂）",
          "travelLevel": "极少出差（集中在集美天凤路及灌口工业区）"
        },
        {
          "id": "tpv-xiamen",
          "name": "冠捷显示科技（厦门）",
          "city": "厦门",
          "officialTitles": [
            "自动化设备工程师 / 设备技术储备干部（翔安产线 · 参照校/社招折算）",
            "SMT 工艺工程师 / 制程与质量工程师（厦门翔安）"
          ],
          "shiftWork": "本科工程师岗长白班为主（含紧急故障值班）；高职/一线设备与 SMT 技术员岗多为恒温车间两班倒",
          "travelLevel": "极少出差（立足厦门翔安火炬产业区）"
        },
        {
          "id": "sinochem-quanzhou",
          "name": "中化泉州石化",
          "city": "泉州",
          "officialTitles": [
            "生产运行岗（电气运行与变电站维护方向 · 2026/2027 校招本科直签）",
            "炼化动力与高低压配电运维助理工程师"
          ],
          "shiftWork": "需长期倒班（炼化装置及变电站运行岗通常实行四班三倒，配对应倒班/夜班津贴）",
          "travelLevel": "几乎不出差（常驻泉州市惠安县泉惠石化工业园区）"
        },
        {
          "id": "xiamen-tungsten",
          "name": "厦门钨业 / 厦钨新能",
          "city": "厦门",
          "officialTitles": [
            "设备工程师 / 装备工程师（本科新能源产线运维与技改 · 参照校/社招折算）",
            "生产运营储备干部（电气/机电设备与现场管理方向 · 本科）"
          ],
          "shiftWork": "工程技术岗多常白班；「生产运营储备干部」及部分产线一线设备维护岗在车间培养期或跟产阶段可能涉及跟班/倒班",
          "travelLevel": "极少出差（常驻海沧/集美/同安对应工厂基地）"
        },
        {
          "id": "hengan-qz",
          "name": "恒安集团（晋江/泉州基地）",
          "city": "泉州",
          "officialTitles": [
            "生产管培生·设备方向（参照 NCSS/高校校招简章折算 · 本科 5–7K/月）",
            "高速产线电气设备运维与 TPM 点检助理"
          ],
          "shiftWork": "基层培养/运维跟班期通常需配合产线两班倒或三班倒（具体轮班周期依晋江对应事业部而定）",
          "travelLevel": "固定在晋江安海恒安工业城厂区内工作，基本不出差（投递时需确认分配基地为晋江而非外省分公司）"
        },
        {
          "id": "hprt-xm",
          "name": "厦门汉印实业",
          "city": "厦门",
          "officialTitles": [
            "工程部试产与生产技术支持助理（官网研发中心公开分部）",
            "自动化/产线工装治具与制程设备助理工程师"
          ],
          "shiftWork": "工程技术与工装岗以白班为主（新品量产爬坡阶段需配合车间跟线试产）",
          "travelLevel": "往返于湖里总部与同安榕源路生产基地之间，基本无跨省出差"
        },
        {
          "id": "eastasia-mach-xm",
          "name": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
          "city": "厦门",
          "officialTitles": [
            "设备工程师助理 / 新基地设备验收实习生（参照官网生产部门设备主管折算）",
            "IE 与产线自动化改善实习生（官网明文欢迎优秀应届毕业生）"
          ],
          "shiftWork": "设备管理与 IE 部门常规白班为主（新基地搬迁与产线试车节点可能配合加班）",
          "travelLevel": "极少出差（立足厦门同安西柯与同翔高新城两座制造基地）"
        }
      ],
      "skills": [
        {
          "name": "电气原理图识读",
          "category": "电气制图与选型",
          "count": 17,
          "pct": 100,
          "mustCount": 17,
          "plusCount": 0,
          "companyEntries": [
            {
              "companyId": "abb-xiamen",
              "companyName": "ABB（厦门工业中心）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】能看懂基础产线电气原理图"
            },
            {
              "companyId": "hithium",
              "companyName": "海辰储能",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】能看懂自动化产线基础电气原理图"
            },
            {
              "companyId": "hongfa",
              "companyName": "宏发股份",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】能看懂车间自动化机台基础电气图纸"
            },
            {
              "companyId": "fara-electronics",
              "companyName": "法拉电子",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】能读懂自动化产线电气控制回路与元器件图纸"
            },
            {
              "companyId": "tianma-xiamen",
              "companyName": "天马微电子（厦门）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】能看懂自动化机台基础电气与控制信号图纸"
            },
            {
              "companyId": "sanan-opto",
              "companyName": "三安光电（厦门/泉州）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】能看懂半导体产线机台基础强弱电与控制信号图纸"
            },
            {
              "companyId": "uscxm",
              "companyName": "联芯集成电路",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【实习底线】能看懂精密机电设备的电气控制与传感器信号回路"
            },
            {
              "companyId": "silan-xiamen",
              "companyName": "士兰集科 / 士兰明镓",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【校招折算底线】能看懂半导体精密机台控制柜图纸与传感器接线逻辑"
            },
            {
              "companyId": "jomoo",
              "companyName": "九牧集团（智能工厂）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】能看懂产线设备强弱电供电与安全互锁回路"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 折算底线】能读懂自动化产线与设备电控柜一次/二次电气原理图"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【设备运维底线】能对照车间设备电控柜图纸快速定位开关、继电器及执行元件"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 要求】能读懂电子制造设备电控柜原理图与传感器接线图"
            },
            {
              "companyId": "sinochem-quanzhou",
              "companyName": "中化泉州石化",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【运行维护底线】能准确识读配电系统一次主接线图、二次控制回路与电机启停联锁图"
            },
            {
              "companyId": "xiamen-tungsten",
              "companyName": "厦门钨业 / 厦钨新能",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【设备运维底线】能读懂车间专机与温控/动力配电柜电气原理图并定位异常点"
            },
            {
              "companyId": "hengan-qz",
              "companyName": "恒安集团（晋江/泉州基地）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【产线运维底线】能读懂高速包装/复合机台电控柜主回路与安全联锁二次原理图"
            },
            {
              "companyId": "hprt-xm",
              "companyName": "厦门汉印实业",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【工程治具底线】读懂自动测试治具、气动压合工装与流水线电控柜接线原理图"
            },
            {
              "companyId": "eastasia-mach-xm",
              "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【产线设备底线】能读懂数控机床、空压机试车台及车间自动化专机控制柜原理图"
            }
          ]
        },
        {
          "name": "现场故障诊断与排故思维",
          "category": "工程与软实力",
          "count": 17,
          "pct": 100,
          "mustCount": 17,
          "plusCount": 0,
          "companyEntries": [
            {
              "companyId": "abb-xiamen",
              "companyName": "ABB（厦门工业中心）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】动手能力强，有条理排查产线设备小故障的潜质"
            },
            {
              "companyId": "hithium",
              "companyName": "海辰储能",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】动手能力强、抗压、能适应制造工厂现场节奏"
            },
            {
              "companyId": "hongfa",
              "companyName": "宏发股份",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】动手意愿强、愿意深入制造一线查问题"
            },
            {
              "companyId": "fara-electronics",
              "companyName": "法拉电子",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】踏实肯干、乐于深入车间一线排查设备异常"
            },
            {
              "companyId": "tianma-xiamen",
              "companyName": "天马微电子（厦门）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】抗压能力强、动手意愿足，接受穿无尘服与产线快节奏"
            },
            {
              "companyId": "sanan-opto",
              "companyName": "三安光电（厦门/泉州）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】动手意愿强、抗压，能适应穿无尘服进洁净室跟班"
            },
            {
              "companyId": "uscxm",
              "companyName": "联芯集成电路",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【实习底线】动手意愿强、极度抗压，明确接受无尘服环境与未来产线倒班节奏"
            },
            {
              "companyId": "silan-xiamen",
              "companyName": "士兰集科 / 士兰明镓",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】抗压踏实，明确适应穿无尘服、两班倒（12 小时制）或产线值班节奏"
            },
            {
              "companyId": "jomoo",
              "companyName": "九牧集团（智能工厂）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】具备快速排查现场传感器、继电器及执行器异常的条理性"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 要求】能配合排查设备急停、传感器误触发或电气动作超时等现场问题"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 要求】对产线突发停机能从供电、气源、传感器信号逐步定位根因"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【产线设备底线】快速定位产线急停、气缸卡阻、供电故障或 AOI 误报警原因"
            },
            {
              "companyId": "sinochem-quanzhou",
              "companyName": "中化泉州石化",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【7×24 连续生产底线】面对晃电、跳闸或电机过载报警能按安全规程分段排查定位"
            },
            {
              "companyId": "xiamen-tungsten",
              "companyName": "厦门钨业 / 厦钨新能",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【产线保产底线】具备二分法排查电机过载、传感器误触发与加热控温异常的逻辑"
            },
            {
              "companyId": "hengan-qz",
              "companyName": "恒安集团（晋江/泉州基地）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【连续产线底线】24 小时高速线容错率低，需具备快速隔离传感器、电机过载或控制信号故障的思路"
            },
            {
              "companyId": "hprt-xm",
              "companyName": "厦门汉印实业",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【试产保产核心】快速定位 SMT 周边或自动化测试治具接触不良、传感器误触发问题"
            },
            {
              "companyId": "eastasia-mach-xm",
              "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 要求】负责设备故障应急处理与动手排查，强调工作主动性与实操分析能力"
            }
          ]
        },
        {
          "name": "设备点检保养（PM）与 OEE 改善",
          "category": "产线设备运维",
          "count": 17,
          "pct": 100,
          "mustCount": 16,
          "plusCount": 1,
          "companyEntries": [
            {
              "companyId": "abb-xiamen",
              "companyName": "ABB（厦门工业中心）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】理解设备点检、预防性保养与精益效率改善基本概念"
            },
            {
              "companyId": "hithium",
              "companyName": "海辰储能",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】了解工厂 PM 保养、FAT/SAT 验收与 OEE 概念"
            },
            {
              "companyId": "hongfa",
              "companyName": "宏发股份",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】理解 TPM 全员生产维护、预防性保养与提效思路"
            },
            {
              "companyId": "fara-electronics",
              "companyName": "法拉电子",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】具备设备点检、预防性保养与规程记录意识"
            },
            {
              "companyId": "tianma-xiamen",
              "companyName": "天马微电子（厦门）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】理解设备点检、PM 保养、Uptime/OEE 与安全生产（LOTO）意识"
            },
            {
              "companyId": "sanan-opto",
              "companyName": "三安光电（厦门/泉州）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】理解设备点检保养（TPM/PM）、SOP 与安全锁止意识"
            },
            {
              "companyId": "uscxm",
              "companyName": "联芯集成电路",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【实习底线】理解设备点检 PM、标准作业程序（SOP）及晶圆厂安全红线"
            },
            {
              "companyId": "silan-xiamen",
              "companyName": "士兰集科 / 士兰明镓",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】理解设备点检保养（PM）、异常处理流程与洁净室 SOP 红线"
            },
            {
              "companyId": "jomoo",
              "companyName": "九牧集团（智能工厂）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】理解设备点检保养制度、设备台账及故障停机数据分析"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【“芯”跃计划/设备岗底线】理解设备点检维护流程、预防性保养与 OEE 效率改进概念"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【智造营运核心】理解设备预防性保养（PM）体系、备件台账与产线 OEE 改善方法"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 明确要求】执行 TPM 设备保养计划，统计分析故障率与提升 OEE"
            },
            {
              "companyId": "sinochem-quanzhou",
              "companyName": "中化泉州石化",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【流程工业底线】规范执行变电所与旋转电机定时巡检、红外测温及预防性维护计划"
            },
            {
              "companyId": "xiamen-tungsten",
              "companyName": "厦门钨业 / 厦钨新能",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 明确要求】负责 TPM 设备点检维护、降低设备故障率并提升产线 OEE"
            },
            {
              "companyId": "hengan-qz",
              "companyName": "恒安集团（晋江/泉州基地）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招简章核心】简章明确要求学习设备点检保养、精益管理（TPM）及提升设备综合效率 OEE"
            },
            {
              "companyId": "hprt-xm",
              "companyName": "厦门汉印实业",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【产线工程底线】围绕 40+ 条机芯与整机产线开展设备日常点检、治具保养与停机改善"
            },
            {
              "companyId": "eastasia-mach-xm",
              "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】设备主管职责首条即负责设备巡检维保、备件管控与设备利用率提升"
            }
          ]
        },
        {
          "name": "机械识图与气动液压基础",
          "category": "产线设备运维",
          "count": 16,
          "pct": 94,
          "mustCount": 1,
          "plusCount": 15,
          "companyEntries": [
            {
              "companyId": "abb-xiamen",
              "companyName": "ABB（厦门工业中心）",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】能看懂基础机械图或了解气动元件更优"
            },
            {
              "companyId": "hithium",
              "companyName": "海辰储能",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】能看懂简单机械装配图与气动回路"
            },
            {
              "companyId": "hongfa",
              "companyName": "宏发股份",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】熟悉气缸、电磁阀等自动化装配常用气动元件"
            },
            {
              "companyId": "fara-electronics",
              "companyName": "法拉电子",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】能看懂基本工装机械图、了解气缸与张力控制基础更优"
            },
            {
              "companyId": "tianma-xiamen",
              "companyName": "天马微电子（厦门）",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】懂基础机械传动、气动/真空阀门元件更易上手"
            },
            {
              "companyId": "sanan-opto",
              "companyName": "三安光电（厦门/泉州）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】懂基础机械传动、真空与气动阀门元件更易上手机台维护"
            },
            {
              "companyId": "uscxm",
              "companyName": "联芯集成电路",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】懂机械拆装、真空泵或气动控制原理上手更快"
            },
            {
              "companyId": "silan-xiamen",
              "companyName": "士兰集科 / 士兰明镓",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】了解机械传动、真空系统与气动阀门控制上手更快"
            },
            {
              "companyId": "jomoo",
              "companyName": "九牧集团（智能工厂）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】熟悉气动电磁阀、气缸及机械传动结构维护更易上手黑灯工厂机台"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【智能制造加分】锂电产线大量使用气动夹具与机械手，懂气路与机械配合很实用"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【制造车间加分】懂气缸、电磁阀、真空吸盘及机械传动结构能解决大半产线小故障"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 要求】懂气动、液压原理与机械识图，应对产线自动锁附与上下料机构"
            },
            {
              "companyId": "xiamen-tungsten",
              "companyName": "厦门钨业 / 厦钨新能",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【机电协同底线】粉体输送、自动压制与包装线大量涉及气动阀、机械传动与三维装配识图"
            },
            {
              "companyId": "hengan-qz",
              "companyName": "恒安集团（晋江/泉州基地）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【机电结合加分】卫生用品与高速分切产线大量使用气动电磁阀、真空吸附与伺服传动机构"
            },
            {
              "companyId": "hprt-xm",
              "companyName": "厦门汉印实业",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【工装治具加分】自动测试治具大量结合气缸夹紧、导轨定位与微动开关反馈"
            },
            {
              "companyId": "eastasia-mach-xm",
              "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【旋转机械装备加分】压缩机/真空泵厂区大量涉及气动阀、液压夹具与机械装配结构"
            }
          ]
        },
        {
          "name": "主流 PLC 编程（西门子/三菱等）",
          "category": "PLC与自动化",
          "count": 15,
          "pct": 88,
          "mustCount": 0,
          "plusCount": 15,
          "companyEntries": [
            {
              "companyId": "abb-xiamen",
              "companyName": "ABB（厦门工业中心）",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】懂西门子/ABB AC500 等 PLC 基础逻辑大加分"
            },
            {
              "companyId": "hithium",
              "companyName": "海辰储能",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】熟悉西门子/三菱 PLC 编程或工业机器人基础者极优先"
            },
            {
              "companyId": "hongfa",
              "companyName": "宏发股份",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】会在线看 PLC I/O 状态辅助查产线卡料/停机极加分"
            },
            {
              "companyId": "fara-electronics",
              "companyName": "法拉电子",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【官网明确优先项】掌握 PLC 编程（梯形图或 ST 语言）者优先考虑"
            },
            {
              "companyId": "tianma-xiamen",
              "companyName": "天马微电子（厦门）",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】熟悉 PLC 逻辑或传感器信号诊断在设备科非常加分"
            },
            {
              "companyId": "sanan-opto",
              "companyName": "三安光电（厦门/泉州）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】熟悉 PLC 控制逻辑或自动化机台数控基础在设备科很加分"
            },
            {
              "companyId": "uscxm",
              "companyName": "联芯集成电路",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】在校有 PLC 编程或电气控制实战项目经历在 EE 面试很加分"
            },
            {
              "companyId": "silan-xiamen",
              "companyName": "士兰集科 / 士兰明镓",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】熟悉 PLC 控制逻辑或工业自动化机电控制项目在设备岗面试加分"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【智能设备加分】具备西门子/三菱等 PLC 基础，能看懂程序报警点更受制造部青睐"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【智能产线加分】能联机看懂 PLC 监控状态与报警点位在智能工厂非常实用"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【设备工程加分】熟悉三菱/西门子/欧姆龙 PLC 基础以辅助产线自动化设备排故"
            },
            {
              "companyId": "xiamen-tungsten",
              "companyName": "厦门钨业 / 厦钨新能",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【高级排故加分】能联机查看 PLC 监控状态与报警地址大幅缩短停机排查时间"
            },
            {
              "companyId": "hengan-qz",
              "companyName": "恒安集团（晋江/泉州基地）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【校招简章加分】会看 PLC 在线监控梯形图与 IO 状态可显著提升车间排故效率"
            },
            {
              "companyId": "hprt-xm",
              "companyName": "厦门汉印实业",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【产线自动化加分】用于理解同安基地自动装配、老化与包装线体 PLC 控制逻辑"
            },
            {
              "companyId": "eastasia-mach-xm",
              "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【新厂产线升级加分】同翔新基地自动化产线与试车系统涉及 PLC 信号联锁排查"
            }
          ]
        },
        {
          "name": "技术文档与测试报告编写",
          "category": "工程与软实力",
          "count": 11,
          "pct": 65,
          "mustCount": 3,
          "plusCount": 8,
          "companyEntries": [
            {
              "companyId": "abb-xiamen",
              "companyName": "ABB（厦门工业中心）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】协助更新标准作业指导书（SOP）"
            },
            {
              "companyId": "tianma-xiamen",
              "companyName": "天马微电子（厦门）",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】能规范协助编写 SOP 与机台故障复盘记录"
            },
            {
              "companyId": "sanan-opto",
              "companyName": "三安光电（厦门/泉州）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】能规范协助撰写设备保养记录与异常复盘档案"
            },
            {
              "companyId": "uscxm",
              "companyName": "联芯集成电路",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】能条理清晰完成暑期项目总结 PPT 与结业答辩"
            },
            {
              "companyId": "jomoo",
              "companyName": "九牧集团（智能工厂）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】规范编写设备点检 SOP 与故障复盘记录"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【车间规范加分】协助整理设备点检表、故障履历表与标准化作业指导书（SOP）"
            },
            {
              "companyId": "sinochem-quanzhou",
              "companyName": "中化泉州石化",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【央企规范加分】规范编写交接班日志、电气预防性试验报告及缺陷分析总结"
            },
            {
              "companyId": "xiamen-tungsten",
              "companyName": "厦门钨业 / 厦钨新能",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【标准化加分】编写设备操作规程、PM 点检清单与验收归档资料"
            },
            {
              "companyId": "hengan-qz",
              "companyName": "恒安集团（晋江/泉州基地）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【运维规范底线】规范撰写设备故障复盘单、点检作业指导书（SOP）与备件消耗记录"
            },
            {
              "companyId": "hprt-xm",
              "companyName": "厦门汉印实业",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【工程部规范】编制新产品试产技术总结、治具点检表与标准作业指导书（SOP）"
            },
            {
              "companyId": "eastasia-mach-xm",
              "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【新基地验收加分】规范编制设备点检表单、验收纪要与日常运维 SOP 手册"
            }
          ]
        },
        {
          "name": "电路与模数电基础",
          "category": "基础理论",
          "count": 6,
          "pct": 35,
          "mustCount": 6,
          "plusCount": 0,
          "companyEntries": [
            {
              "companyId": "hithium",
              "companyName": "海辰储能",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】具备扎实电工学、电路或自动控制基础"
            },
            {
              "companyId": "fara-electronics",
              "companyName": "法拉电子",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】扎实的电气、自动控制或机电一体化基础理论"
            },
            {
              "companyId": "tianma-xiamen",
              "companyName": "天马微电子（厦门）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】具备电工学、电路及基础自动控制知识"
            },
            {
              "companyId": "sanan-opto",
              "companyName": "三安光电（厦门/泉州）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】具备扎实的电路分析、电工学与自动控制基础"
            },
            {
              "companyId": "uscxm",
              "companyName": "联芯集成电路",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【实习底线】扎实的电路、电子技术与自动控制工科基础"
            },
            {
              "companyId": "silan-xiamen",
              "companyName": "士兰集科 / 士兰明镓",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习/校招底线】具备扎实的电路分析、电子技术与自动控制工科基础"
            }
          ]
        },
        {
          "name": "低压配电与元器件选型",
          "category": "电气制图与选型",
          "count": 5,
          "pct": 29,
          "mustCount": 2,
          "plusCount": 3,
          "companyEntries": [
            {
              "companyId": "jomoo",
              "companyName": "九牧集团（智能工厂）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】熟悉厂区车间配电箱开关、保护器与安全接地规范"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【厂房/设备加分】熟悉车间常用断路器、继电器、开关电源与伺服/变频外围器件"
            },
            {
              "companyId": "sinochem-quanzhou",
              "companyName": "中化泉州石化",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【车间运维加分】熟悉塑壳断路器、接触器、热继电器及防爆电气器件参数与替换规格"
            },
            {
              "companyId": "hengan-qz",
              "companyName": "恒安集团（晋江/泉州基地）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【设备维护底线】熟悉接触器、继电器、开关电源、急停安全模块与传感器等常损备件规格替换"
            },
            {
              "companyId": "hprt-xm",
              "companyName": "厦门汉印实业",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【工装搭建底线】熟悉开关电源、继电器、光电开关、电磁阀及安全光栅等常用工装器件"
            }
          ]
        },
        {
          "name": "英语读写与技术交流",
          "category": "工程与软实力",
          "count": 3,
          "pct": 18,
          "mustCount": 2,
          "plusCount": 1,
          "companyEntries": [
            {
              "companyId": "uscxm",
              "companyName": "联芯集成电路",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【实习底线】台资背景晶圆厂，能读懂英文设备界面、英文 SOP 与部分英文测评"
            },
            {
              "companyId": "silan-xiamen",
              "companyName": "士兰集科 / 士兰明镓",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【校招明确项】简章要求投递附四六级，能读懂进口机台英文界面与手册"
            },
            {
              "companyId": "sinochem-quanzhou",
              "companyName": "中化泉州石化",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招简章明确硬门槛】2026/2027 校招明确要求 CET-4 ≥ 425 分（或同等官方外语证明）"
            }
          ]
        },
        {
          "name": "变频器与电机调试",
          "category": "PLC与自动化",
          "count": 3,
          "pct": 18,
          "mustCount": 0,
          "plusCount": 3,
          "companyEntries": [
            {
              "companyId": "sinochem-quanzhou",
              "companyName": "中化泉州石化",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【动力设备加分】了解大型离心压缩机/泵类变频调速、软起动与电机保护参数整定"
            },
            {
              "companyId": "xiamen-tungsten",
              "companyName": "厦门钨业 / 厦钨新能",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【产线驱动加分】懂产线风机、水泵及传送带变频调速器参数替换与报警复位"
            },
            {
              "companyId": "hengan-qz",
              "companyName": "恒安集团（晋江/泉州基地）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【高速线加分】了解三相异步电机、变频调速与多段张力同步控制基础"
            }
          ]
        },
        {
          "name": "AutoCAD / EPLAN 电气制图",
          "category": "电气制图与选型",
          "count": 2,
          "pct": 12,
          "mustCount": 1,
          "plusCount": 1,
          "companyEntries": [
            {
              "companyId": "hprt-xm",
              "companyName": "厦门汉印实业",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【治具设计加分】绘制工装治具电控接线图与控制盒开孔图纸"
            },
            {
              "companyId": "eastasia-mach-xm",
              "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】设备主管与 IE 工程师均明文要求熟练使用 AutoCAD 制图软件"
            }
          ]
        },
        {
          "name": "质量工具与 8D/RCA 分析",
          "category": "工程与软实力",
          "count": 2,
          "pct": 12,
          "mustCount": 0,
          "plusCount": 2,
          "companyEntries": [
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【制程/质量加分】厦门理工双选会明确招收质量工程师，懂 8D/FMEA 很加分"
            },
            {
              "companyId": "xiamen-tungsten",
              "companyName": "厦门钨业 / 厦钨新能",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【重复停机复盘加分】用 5Why/鱼骨图根治产线高频电气故障，契合精益制造要求"
            }
          ]
        },
        {
          "name": "中低压开关柜一次/二次回路与继保",
          "category": "基础理论",
          "count": 1,
          "pct": 6,
          "mustCount": 1,
          "plusCount": 0,
          "companyEntries": [
            {
              "companyId": "sinochem-quanzhou",
              "companyName": "中化泉州石化",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【石化强电核心底线】大型炼化总变电站与装置配电高度依赖高低压开关柜、防跳二次回路与继电保护动作逻辑"
            }
          ]
        },
        {
          "name": "测试上位机基础（LabVIEW / C#）",
          "category": "软件与脚本",
          "count": 1,
          "pct": 6,
          "mustCount": 0,
          "plusCount": 1,
          "companyEntries": [
            {
              "companyId": "fara-electronics",
              "companyName": "法拉电子",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【官网明确优先项】了解上位机编程软件（如 C# 或 LabVIEW）者优先"
            }
          ]
        }
      ],
      "travelCounts": {
        "极少出差": 9,
        "极少出差（集中在同安基地）": 1,
        "极少出差（集中在集美天凤路及灌口工业区）": 1,
        "极少出差（立足厦门翔安火炬产业区）": 1,
        "几乎不出差（常驻泉州市惠安县泉惠石化工业园区）": 1,
        "极少出差（常驻海沧/集美/同安对应工厂基地）": 1,
        "固定在晋江安海恒安工业城厂区内工作，基本不出差（投递时需确认分配基地为晋江而非外省分公司）": 1,
        "往返于湖里总部与同安榕源路生产基地之间，基本无跨省出差": 1,
        "极少出差（立足厦门同安西柯与同翔高新城两座制造基地）": 1
      },
      "shiftCounts": {
        "实习生一般跟随白班导师（具体排班以部门为准，待核实）": 1,
        "产线 24h 运转，转正后可能两班倒/白夜班（实习期排班面试时务必确认）": 1,
        "以白班一线跟岗为主（具体看车间排班，待核实）": 1,
        "部分产线设备岗涉及倒班或跟班（以分厂为准，待核实）": 1,
        "产线 7×24 运转，多涉及白夜班两班倒或轮班值守（实习期跟班制视科室而定）": 1,
        "技术员多涉及两班倒；工程师长白班为主但需轮流值班或 On-call": 1,
        "暑期实习以跟白班导师为主；转正后一线 EE 前期大概率涉及倒班（做二休二/四班两运转）或轮流 On-call": 1,
        "生产实习生明确两班倒（8:00–20:00 / 20:00–8:00，月休 4–6 天）；正式设备工程师通常涉及轮班或 On-call": 1,
        "工程管理偏白班，部分连续生产工段或黑灯产线值守需配合排班/值班": 1,
        "制造产线运转强度高，转正后「设备技术/厂房运维」可能涉及白夜班轮值或车间跟产加班": 1,
        "制造营运及车间设备岗随生产排期运转，部分产线维护岗可能涉及倒班或节前跟产加班（面试需确认具体分厂）": 1,
        "本科工程师岗长白班为主（含紧急故障值班）；高职/一线设备与 SMT 技术员岗多为恒温车间两班倒": 1,
        "需长期倒班（炼化装置及变电站运行岗通常实行四班三倒，配对应倒班/夜班津贴）": 1,
        "工程技术岗多常白班；「生产运营储备干部」及部分产线一线设备维护岗在车间培养期或跟产阶段可能涉及跟班/倒班": 1,
        "基层培养/运维跟班期通常需配合产线两班倒或三班倒（具体轮班周期依晋江对应事业部而定）": 1,
        "工程技术与工装岗以白班为主（新品量产爬坡阶段需配合车间跟线试产）": 1,
        "设备管理与 IE 部门常规白班为主（新基地搬迁与产线试车节点可能配合加班）": 1
      }
    },
    {
      "roleId": "ee-test",
      "roleName": "电气 / 硬件产品测试实习生",
      "shortName": "产品测试实习",
      "category": "研发验证与质量",
      "companyCount": 23,
      "companies": [
        {
          "id": "kehua-data",
          "name": "科华数据",
          "city": "厦门",
          "officialTitles": [
            "硬件测试实习生（电力电子/电源方向）",
            "测试工程师实习生"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "极少出差"
        },
        {
          "id": "abb-xiamen",
          "name": "ABB（厦门工业中心）",
          "city": "厦门",
          "officialTitles": [
            "测试开发实习生",
            "过程质量实习生（电气/开关设备方向）"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "极少出差"
        },
        {
          "id": "hithium",
          "name": "海辰储能",
          "city": "厦门",
          "officialTitles": [
            "电气件/系统测试实习生",
            "实验室测试验证实习生（CNAS/TUV 中心）"
          ],
          "shiftWork": "无固定倒班（视测试排期可能加班）",
          "travelLevel": "极少出差"
        },
        {
          "id": "hongfa",
          "name": "宏发股份",
          "city": "厦门",
          "officialTitles": [
            "电气测试实习生",
            "质量 / 可靠性试验实习生（检测分析方向）"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "极少出差"
        },
        {
          "id": "schneider-xiamen",
          "name": "施耐德电气（厦门）",
          "city": "厦门",
          "officialTitles": [
            "测试工程师实习生（开关柜/电力模块出厂测试）",
            "过程质量 / 项目质量实习生"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "极少出差"
        },
        {
          "id": "fara-electronics",
          "name": "法拉电子",
          "city": "厦门",
          "officialTitles": [
            "测试工程师 / 质量与工艺试验岗（参照校招折算）",
            "薄膜电容器电性能测试辅助岗"
          ],
          "shiftWork": "研发/质量实验室常白班为主（产线质量支援视情况）",
          "travelLevel": "极少出差"
        },
        {
          "id": "tianma-xiamen",
          "name": "天马微电子（厦门）",
          "city": "厦门",
          "officialTitles": [
            "产品测试实习生（Array / Module 电测方向）",
            "显示光学与电性能测试实习生"
          ],
          "shiftWork": "产线电测多需穿无尘服并可能涉及两班倒；研发实验室测试相对偏白班",
          "travelLevel": "极少出差"
        },
        {
          "id": "sanan-opto",
          "name": "三安光电（厦门/泉州）",
          "city": "厦门/泉州",
          "officialTitles": [
            "电性能 / 可靠性测试工程师（参照校招折算）",
            "芯片测试 / 品质技术员实习生（化合物半导体方向）"
          ],
          "shiftWork": "实验室研发测试偏白班；产线品质/芯片测试技术员多涉及两班倒",
          "travelLevel": "极少出差"
        },
        {
          "id": "silan-xiamen",
          "name": "士兰集科 / 士兰明镓",
          "city": "厦门",
          "officialTitles": [
            "测试设备工程师（参照校招本科岗折算）",
            "测试工艺工程师 / ATE 芯片测试工程师（参照校招折算）"
          ],
          "shiftWork": "测试工艺/开发偏白班跟产；测试设备维护视产线需求可能涉及轮班或值班",
          "travelLevel": "极少出差"
        },
        {
          "id": "intretech",
          "name": "盈趣科技",
          "city": "厦门",
          "officialTitles": [
            "硬件测试工程师 / 测试实习生（参照校/社招折算）",
            "产品验证与可靠性测试助理工程师（海沧）"
          ],
          "shiftWork": "常白班为主（试产爬坡验证节点可能阶段性加班）",
          "travelLevel": "极少出差（集中在海沧产业园）"
        },
        {
          "id": "xiamen-ampace",
          "name": "厦门新能安（Ampace）",
          "city": "厦门",
          "officialTitles": [
            "“芯”跃计划—测试技术储备干部 / 测试工程师（同安 · 参照折算）",
            "硬件测试 / 系统测试 / 测试能力开发技术员（智能化实验室）"
          ],
          "shiftWork": "实验室常白班为主（可靠性测试验证周期长时可能轮班巡检或加班）",
          "travelLevel": "极少出差（立足厦门同安实验室）"
        },
        {
          "id": "kinglong",
          "name": "金龙客车",
          "city": "厦门",
          "officialTitles": [
            "技术研发工程师（新能源三电测试与验证方向 · 参照校招折算）",
            "工艺工程师（电调工艺/下线检测） / 质量工程师（集美）"
          ],
          "shiftWork": "研发测试岗常白班；电调工艺与车间轮岗阶段跟随产线正常作息",
          "travelLevel": "以集美厂区及周边路试为主，较少长期外派"
        },
        {
          "id": "runner-xiamen",
          "name": "建霖家居（智能制造）",
          "city": "厦门",
          "officialTitles": [
            "QA 工程师 / 品质策划（厦门研发·本科 · 参照校招折算）",
            "电子与电控产品测试助理工程师（国家 CNAS 实验室/智能电控中心）"
          ],
          "shiftWork": "实验室与 QA 研发岗以常白班双休为主（长周期可靠性测试需跟进节点状态）",
          "travelLevel": "极少出差（立足厦门集美总部与 CNAS 实验室）"
        },
        {
          "id": "tpv-xiamen",
          "name": "冠捷显示科技（厦门）",
          "city": "厦门",
          "officialTitles": [
            "测试工程师（硬件、可靠性、性能方向 · 厦门 · 参照校招折算）",
            "电源制品工程师 / 硬件测试助理工程师（翔安研发与品保）"
          ],
          "shiftWork": "研发测试与品保工程岗以五天八小时常白班为主（注意不要错投成车间两班倒的一线测试技术员）",
          "travelLevel": "极少出差（立足厦门翔安翔海路基地）"
        },
        {
          "id": "haiwell-xm",
          "name": "厦门海为科技（Haiwell）",
          "city": "厦门",
          "officialTitles": [
            "测试工程师（官网在招 · 嵌入式/PC/工控产品测试折算）",
            "硬件测试与 EMC 验证助理实习生"
          ],
          "shiftWork": "5 天 8 小时周末双休（8:30–17:15，项目临近量产认证节点偶有加班）",
          "travelLevel": "极少出差（集中在集美软件园三期研发部与翔安制造中心）"
        },
        {
          "id": "huadian-xm",
          "name": "厦门华电开关",
          "city": "厦门",
          "officialTitles": [
            "校招 | 产品质量工程师 / 过程质量工程师（官网质量部在招各 2 人 · 明确招电气/电力系统本科）",
            "开关柜出厂试验（FAT）与质量验证实习生"
          ],
          "shiftWork": "质量工程与试验部门常规标准双休常白班（批量紧急交付或海外 FAT 集中验收期需配合进度加班）",
          "travelLevel": "以厦门火炬园/围里工厂检验试验室及产线为主，极少长期驻外（偶随重点质量问题或客户验收沟通）"
        },
        {
          "id": "hprt-xm",
          "name": "厦门汉印实业",
          "city": "厦门",
          "officialTitles": [
            "测试工程师(J10093 · 北森官网在招 · 本科电子类)",
            "硬件工程师（校招·板级测试与试产导入方向）(J10435)"
          ],
          "shiftWork": "常规白班（新品试产及集中验证节点配合研发项目进度加班）",
          "travelLevel": "固定在厦门湖里总部实验室或同安制造基地测试，极少出差"
        },
        {
          "id": "dejishen-xm",
          "name": "德基申（厦门）电气",
          "city": "厦门",
          "officialTitles": [
            "试验检测中心测试助理实习生（参照官网独立试验检测中心职责折算）",
            "配电终端（FTU/DTU）与开关设备出厂检验工程师"
          ],
          "shiftWork": "试验检测中心常规白班为主（电网集中交付抽检或研发试验期配合进度加班）",
          "travelLevel": "固定在海沧区东孚海投工业园试验检测中心内部，极少外出出差"
        },
        {
          "id": "evada-xm",
          "name": "厦门爱维达电子",
          "city": "厦门",
          "officialTitles": [
            "硬件测试助理 / 器件应力测试实习生（参照校招折算）",
            "电源与储能 PCS 验证测试实习生"
          ],
          "shiftWork": "五天八小时常白班（无流水线两班倒）",
          "travelLevel": "极少出差（立足厦门海沧园区）"
        },
        {
          "id": "motic-electric-xm",
          "name": "麦克奥迪（厦门）电气",
          "city": "厦门",
          "officialTitles": [
            "DQE 质量与电气性能测试助理实习生（参照校社招折算）",
            "中高压绝缘型式试验与失效分析跟岗生"
          ],
          "shiftWork": "检测与 DQE 岗位主要为常白班（量产检验班组存在轮班可能，实习生以白班为主）",
          "travelLevel": "极少出差（集中在厦门翔安试验检测中心）"
        },
        {
          "id": "fourfaith-xm",
          "name": "厦门四信（四信数字科技）",
          "city": "厦门",
          "officialTitles": [
            "测试工程师助理（物联网通信与电力终端方向 · 参照校招折算）",
            "硬件功能与通信协议测试实习生"
          ],
          "shiftWork": "常规白班为主（版本发版或集中烤机节点偶有加班）",
          "travelLevel": "极少出差（固定在集美软件园三期研发测试实验室）"
        },
        {
          "id": "wain-xm",
          "name": "厦门唯恩电气（WAIN）",
          "city": "厦门",
          "officialTitles": [
            "QE 工程师（校园招聘全职 · 官网 id=81 · 电气/机械等专业零基础培养）",
            "连接器与高压线束可靠性检测实验室助理实习生"
          ],
          "shiftWork": "官网校招明文周末双休（常规白班，量产试产跟线阶段配合白班节奏）",
          "travelLevel": "极少出差（常驻厦门翔安火炬园山亭路基地）"
        },
        {
          "id": "xuji-xiamen",
          "name": "许继（厦门）智能电力设备",
          "city": "厦门",
          "officialTitles": [
            "产品调试测试工程师（许继集团 2027 校招工程制造类 · 参照折算）",
            "中高压开关出厂试验（FAT）与二次联调助理"
          ],
          "shiftWork": "常规常白班（批量交货检验峰期随试验班组安排协调）",
          "travelLevel": "主要集中在翔安许继工业园试验车间与装配区，极少出差"
        }
      ],
      "skills": [
        {
          "name": "技术文档与测试报告编写",
          "category": "工程与软实力",
          "count": 23,
          "pct": 100,
          "mustCount": 22,
          "plusCount": 1,
          "companyEntries": [
            {
              "companyId": "kehua-data",
              "companyName": "科华数据",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】能用 Excel/Word 清晰整理测试数据曲线与异常现象记录"
            },
            {
              "companyId": "abb-xiamen",
              "companyName": "ABB（厦门工业中心）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】数据严谨、能规范整理测试报告与质量统计表"
            },
            {
              "companyId": "hithium",
              "companyName": "海辰储能",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】数据敏感度高、细致严谨，能规范整理实验报告"
            },
            {
              "companyId": "hongfa",
              "companyName": "宏发股份",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】细致踏实，能规范整理大批量寿命/可靠性试验数据表"
            },
            {
              "companyId": "schneider-xiamen",
              "companyName": "施耐德电气（厦门）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】极度注重细节、规范填写英文/中文测试与检验报告"
            },
            {
              "companyId": "fara-electronics",
              "companyName": "法拉电子",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】耐心细致，能规范整理实验数据与质量/FMEA 文档"
            },
            {
              "companyId": "tianma-xiamen",
              "companyName": "天马微电子（厦门）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】数据敏感度高，细心规范整理良率统计表"
            },
            {
              "companyId": "sanan-opto",
              "companyName": "三安光电（厦门/泉州）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】细致耐心，能规范记录海量测试数据与撰写试验记录"
            },
            {
              "companyId": "silan-xiamen",
              "companyName": "士兰集科 / 士兰明镓",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】细致严谨，能规范整理测试良率报表与硬件故障记录"
            },
            {
              "companyId": "intretech",
              "companyName": "盈趣科技",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 明确要求】规范编写测试大纲、测试用例、测试报告及 Bug 复现说明"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 要求】编制测试标准文档、记录实验原始数据并输出结论清晰的测试报告"
            },
            {
              "companyId": "kinglong",
              "companyName": "金龙客车",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 要求】编制工艺文件、检测指导书与质量验证报告"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【CNAS 实验室/QA 底线】规范记录实验原始数据并输出结构化测试验证报告"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 要求】编制规范测试用例、测试评估报告与不良问题追踪记录"
            },
            {
              "companyId": "haiwell-xm",
              "companyName": "厦门海为科技（Haiwell）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】规范编写测试要点、测试用例、缺陷报告并跟踪 Bug 闭环"
            },
            {
              "companyId": "huadian-xm",
              "companyName": "厦门华电开关",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】需编制检验标准、FAT 问题清单及质量改进试验跟踪报告"
            },
            {
              "companyId": "hprt-xm",
              "companyName": "厦门汉印实业",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【北森 JD 明确要求】J10093 明确要求“可编制测试计划，提供测试数据报告”，J10435 强调“良好的文档撰写能力”"
            },
            {
              "companyId": "dejishen-xm",
              "companyName": "德基申（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【检测中心规范】准确填报型式试验/出厂检测原始数据表、极值记录与异常复测单"
            },
            {
              "companyId": "evada-xm",
              "companyName": "厦门爱维达电子",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【实习底线】能将应力测试原始表格与波形截图整理为规范的验证报告"
            },
            {
              "companyId": "motic-electric-xm",
              "companyName": "麦克奥迪（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【试验室底线】准确记录试验条件、仪器量程、实测数据与合格判定报告"
            },
            {
              "companyId": "fourfaith-xm",
              "companyName": "厦门四信（四信数字科技）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【测试岗底线】清晰描述异常复现步骤、抓包日志与测试结论，输出结构化报告"
            },
            {
              "companyId": "wain-xm",
              "companyName": "厦门唯恩电气（WAIN）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】协助更新归档 CP/SIP 质量标准文件、试产数据记录与质量异常报告"
            },
            {
              "companyId": "xuji-xiamen",
              "companyName": "许继（厦门）智能电力设备",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【央企验收加分】规范归档国网/南网监造所需的原始测试数据与出厂试验记录"
            }
          ]
        },
        {
          "name": "示波器与万用表实操",
          "category": "仪器测试",
          "count": 23,
          "pct": 100,
          "mustCount": 20,
          "plusCount": 3,
          "companyEntries": [
            {
              "companyId": "kehua-data",
              "companyName": "科华数据",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】会用示波器测电源纹波/触发抓波形、用万用表测通断压降"
            },
            {
              "companyId": "abb-xiamen",
              "companyName": "ABB（厦门工业中心）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】熟悉万用表、示波器等实验室常规仪器基本操作"
            },
            {
              "companyId": "hithium",
              "companyName": "海辰储能",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】熟悉万用表、示波器等实验室基础仪器操作"
            },
            {
              "companyId": "hongfa",
              "companyName": "宏发股份",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】会用示波器抓继电器吸合/释放波形与弹跳时间，会用万用表测接触电阻"
            },
            {
              "companyId": "schneider-xiamen",
              "companyName": "施耐德电气（厦门）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】掌握万用表等常规电气测试仪表使用，动手能力强"
            },
            {
              "companyId": "fara-electronics",
              "companyName": "法拉电子",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】熟练使用万用表、LCR/示波器等常规电测仪器"
            },
            {
              "companyId": "tianma-xiamen",
              "companyName": "天马微电子（厦门）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】熟练操作万用表、示波器排查测试治具与信号异常"
            },
            {
              "companyId": "sanan-opto",
              "companyName": "三安光电（厦门/泉州）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】熟练操作万用表、示波器等电测仪器辅助定位测试治具异常"
            },
            {
              "companyId": "silan-xiamen",
              "companyName": "士兰集科 / 士兰明镓",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】熟练使用示波器、万用表等电测仪器调试测试硬件与治具信号"
            },
            {
              "companyId": "intretech",
              "companyName": "盈趣科技",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 明确要求】熟练使用示波器、万用表、信号发生器等常规电子测试仪器"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 折算底线】熟练操作示波器、万用表等常规仪器抓测驱动、纹波与异常保护波形"
            },
            {
              "companyId": "kinglong",
              "companyName": "金龙客车",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【车企电调/测试底线】能用万用表测绝缘/通断，并用示波器观察电机 PWM 或 CAN 波形"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【测试实验室底线】能熟练用万用表、示波器测量电源纹波、负载切换及控制信号异常"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 明确底线】熟练操作示波器、信号发生器、万用表测量显示主板与电源板信号"
            },
            {
              "companyId": "haiwell-xm",
              "companyName": "厦门海为科技（Haiwell）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】会使用示波器、万用表、逻辑分析仪等常规硬件调试与测量工具"
            },
            {
              "companyId": "huadian-xm",
              "companyName": "厦门华电开关",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【试验加分】辅助测试断路器分合闸线圈电压波形、机械特性及二次回路通断排查"
            },
            {
              "companyId": "hprt-xm",
              "companyName": "厦门汉印实业",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【板级测试底线】用于抓取步进电机/热敏打印头驱动 PWM 波形、电源上电时序与纹波异常"
            },
            {
              "companyId": "dejishen-xm",
              "companyName": "德基申（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【试验仪器底线】配合检测控制电源波形、机械特性动作时序与二次回路导通绝缘"
            },
            {
              "companyId": "evada-xm",
              "companyName": "厦门爱维达电子",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【测试核心底线】会用示波器测电源纹波、PWM 驱动波形与功率器件开关电压电流应力"
            },
            {
              "companyId": "motic-electric-xm",
              "companyName": "麦克奥迪（厦门）电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实验室通用技能】会用示波器与万用表辅助检测采集信号与控制回路通断"
            },
            {
              "companyId": "fourfaith-xm",
              "companyName": "厦门四信（四信数字科技）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【硬件验证底线】用万用表、示波器检测终端电源跌落、复位波形与串口电平质量"
            },
            {
              "companyId": "wain-xm",
              "companyName": "厦门唯恩电气（WAIN）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实验室检测加分】使用万用表、毫欧表或耐压仪协助完成连接器导通与电性能检验"
            },
            {
              "companyId": "xuji-xiamen",
              "companyName": "许继（厦门）智能电力设备",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【产线试验必备】熟练使用万用表查线通断/对地绝缘，并会用示波器观察分合闸激励信号"
            }
          ]
        },
        {
          "name": "电路与模数电基础",
          "category": "基础理论",
          "count": 21,
          "pct": 91,
          "mustCount": 20,
          "plusCount": 1,
          "companyEntries": [
            {
              "companyId": "kehua-data",
              "companyName": "科华数据",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】扎实掌握电路分析、二极管/MOS 管开关特性与基本运放电路"
            },
            {
              "companyId": "abb-xiamen",
              "companyName": "ABB（厦门工业中心）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】具备扎实电路与测控基础"
            },
            {
              "companyId": "hithium",
              "companyName": "海辰储能",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】扎实的电工学与基础电路理论"
            },
            {
              "companyId": "hongfa",
              "companyName": "宏发股份",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】扎实掌握电路分析、电磁铁/线圈吸合（磁路）与触点通断电基础"
            },
            {
              "companyId": "schneider-xiamen",
              "companyName": "施耐德电气（厦门）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】具备扎实电路与电气设备基础知识"
            },
            {
              "companyId": "fara-electronics",
              "companyName": "法拉电子",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】深刻理解电容充放电、ESR、耐压与交流损耗等基础概念"
            },
            {
              "companyId": "tianma-xiamen",
              "companyName": "天马微电子（厦门）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】掌握基础模拟/数字电路与常用电子元器件特性"
            },
            {
              "companyId": "sanan-opto",
              "companyName": "三安光电（厦门/泉州）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】理解半导体器件伏安特性、功率器件基本参数与模电基础"
            },
            {
              "companyId": "silan-xiamen",
              "companyName": "士兰集科 / 士兰明镓",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】熟悉模拟/数字电路及功率器件（MOSFET/IGBT/SiC）基本电性"
            },
            {
              "companyId": "intretech",
              "companyName": "盈趣科技",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】能分析电子硬件供电、运放采样与控制板基础电路原理"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招/社招折算底线】扎实的电工电子基础，能分析 BMS 采样与电源供电基本电路"
            },
            {
              "companyId": "kinglong",
              "companyName": "金龙客车",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】扎实的电路与电工电子基础，理解高低压供电回路与保护逻辑"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】理解智能小家电与净水设备直流供电、继电器驱动及传感采样电路"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招/社招折算底线】熟悉模拟/数字电路与开关电源基础，能协助硬件 Debug"
            },
            {
              "companyId": "haiwell-xm",
              "companyName": "厦门海为科技（Haiwell）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网硬件/测试底线】扎实的数字电路、模拟信号调理及单片机/电源基础"
            },
            {
              "companyId": "hprt-xm",
              "companyName": "厦门汉印实业",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【北森 JD 明确要求】J10435/J10022 均要求“具备良好的数字、模拟电路基础”并熟悉常用电子元器件"
            },
            {
              "companyId": "dejishen-xm",
              "companyName": "德基申（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【终端测试底线】理解模拟量电压电流采集精度、功率因数计算及蓄电池充放电管理电路"
            },
            {
              "companyId": "evada-xm",
              "companyName": "厦门爱维达电子",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】掌握模电、数电基本原理，能读懂开关电源驱动与采样电路"
            },
            {
              "companyId": "motic-electric-xm",
              "companyName": "麦克奥迪（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【测试理论底线】理解高电压测量分压原理、电容电流与绝缘介质损耗基本概念"
            },
            {
              "companyId": "fourfaith-xm",
              "companyName": "厦门四信（四信数字科技）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【终端测试底线】理解嵌入式通信终端直流供电、RS485/以太网接口保护与隔离电路基础"
            },
            {
              "companyId": "wain-xm",
              "companyName": "厦门唯恩电气（WAIN）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【工科底座】理解大电流压降、接触电阻发热及信号传输干扰等电学基础"
            }
          ]
        },
        {
          "name": "安规与 EMC 测试基础",
          "category": "仪器测试",
          "count": 19,
          "pct": 83,
          "mustCount": 5,
          "plusCount": 14,
          "companyEntries": [
            {
              "companyId": "kehua-data",
              "companyName": "科华数据",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】了解安规爬电距离、浪涌/传导辐射 EMC 基本概念更受青睐"
            },
            {
              "companyId": "abb-xiamen",
              "companyName": "ABB（厦门工业中心）",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】了解电气绝缘、耐压等基本安规测试概念"
            },
            {
              "companyId": "hithium",
              "companyName": "海辰储能",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】了解 CNAS/TUV 实验室测试规范与电气安规概念"
            },
            {
              "companyId": "hongfa",
              "companyName": "宏发股份",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】了解绝缘耐压、温升与安规试验标准概念更优"
            },
            {
              "companyId": "fara-electronics",
              "companyName": "法拉电子",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】了解高压绝缘耐压、击穿测试与元件可靠性标准"
            },
            {
              "companyId": "intretech",
              "companyName": "盈趣科技",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 职责加分】配合产品进行安规、环境可靠性及国内外标准认证测试"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【认证体系方向加分】了解绝缘耐压、AS9100/储能安全认证与 EMC 测试基础优先"
            },
            {
              "companyId": "kinglong",
              "companyName": "金龙客车",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【新能源加分】了解高压绝缘监测、耐压测试与车载电磁兼容基础概念"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【厨卫涉水涉电核心加分】涉水智能卫浴/净水器高度重视漏电防护、耐压绝缘与 EMC 标准"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【大厂测试核心加分】冠捷集团专设安规/EMC 方向，懂耐压、漏电流、EMI 整改流程非常吃香"
            },
            {
              "companyId": "haiwell-xm",
              "companyName": "厦门海为科技（Haiwell）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确点名】官网硬件开发及资深硬件 JD 均明确强调 EMC 测试与整改经验优先"
            },
            {
              "companyId": "huadian-xm",
              "companyName": "厦门华电开关",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【高压绝缘与试验核心】开关柜出厂与型式试验高度关注工频耐压、绝缘击穿间隙及二次抗干扰保护"
            },
            {
              "companyId": "hprt-xm",
              "companyName": "厦门汉印实业",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【出口硬件加分】汉印产品远销 100+ 国家，J10093 要求熟悉电子产品测试标准及安规/EMC 可靠性认证"
            },
            {
              "companyId": "dejishen-xm",
              "companyName": "德基申（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网产品指标】DG-D200 明确标注须满足 IEC61000-4-IV（最严酷等级）电磁兼容及户外绝缘耐压要求"
            },
            {
              "companyId": "evada-xm",
              "companyName": "厦门爱维达电子",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【加分项】了解 UPS/PCS 耐压、绝缘间距及 EMI 传导干扰基础概念"
            },
            {
              "companyId": "motic-electric-xm",
              "companyName": "麦克奥迪（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【核心试验底线】熟悉耐压测试（Hi-pot）、局部放电、绝缘电阻与高压安全隔离操作规范"
            },
            {
              "companyId": "fourfaith-xm",
              "companyName": "厦门四信（四信数字科技）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【电力/工业场景加分】工业级与配网终端对浪涌、静电（ESD）与宽温电磁兼容要求高"
            },
            {
              "companyId": "wain-xm",
              "companyName": "厦门唯恩电气（WAIN）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【工业/新能源连接器核心】理解绝缘耐压、接触电阻、温升、IP 防护与电磁屏蔽测试基础概念"
            },
            {
              "companyId": "xuji-xiamen",
              "companyName": "许继（厦门）智能电力设备",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【出厂试验底线】掌握绝缘电阻、工频耐压试验安全距离、接地放电与电磁抗扰基础规范"
            }
          ]
        },
        {
          "name": "电气原理图识读",
          "category": "电气制图与选型",
          "count": 11,
          "pct": 48,
          "mustCount": 9,
          "plusCount": 2,
          "companyEntries": [
            {
              "companyId": "kehua-data",
              "companyName": "科华数据",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】能看懂基本控制板/功率板原理图，定位测试点"
            },
            {
              "companyId": "schneider-xiamen",
              "companyName": "施耐德电气（厦门）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】能看懂开关柜与配电模块基础电气图纸"
            },
            {
              "companyId": "intretech",
              "companyName": "盈趣科技",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】能看懂硬件单板原理图与测试夹具接线接口定义"
            },
            {
              "companyId": "kinglong",
              "companyName": "金龙客车",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】能看懂整车高低压电气原理图与线束接线定义"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【硬件测试底线】对照电控原理图查找测试点位并协助定位元器件失效位置"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 要求】能看懂电源与显示驱动电路原理图，查找测试节点并排查故障"
            },
            {
              "companyId": "haiwell-xm",
              "companyName": "厦门海为科技（Haiwell）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【测板底线】能读懂工控主板、接口隔离板与电源电路原理图定位测试探点"
            },
            {
              "companyId": "huadian-xm",
              "companyName": "厦门华电开关",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【排故加分】执行“拒分/拒合”缺陷分析时须对照二次原理图核查控制链路"
            },
            {
              "companyId": "hprt-xm",
              "companyName": "厦门汉印实业",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【硬件调试底线】测试与板级排故需对照硬件原理图核查供电轨、接口保护与电平转换"
            },
            {
              "companyId": "dejishen-xm",
              "companyName": "德基申（厦门）电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【接线核查加分】试验台架搭接测试工装前对照接线图自查保护端子与极性"
            },
            {
              "companyId": "xuji-xiamen",
              "companyName": "许继（厦门）智能电力设备",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【联调排故底线】调试遇“拒分/拒合”或信号不上送时能立刻对照二次图纸追踪断点"
            }
          ]
        },
        {
          "name": "C 语言与自动化脚本基础",
          "category": "软件与脚本",
          "count": 11,
          "pct": 48,
          "mustCount": 0,
          "plusCount": 11,
          "companyEntries": [
            {
              "companyId": "kehua-data",
              "companyName": "科华数据",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】会用 Python/C 处理测试数据或辅助自动化测试脚本"
            },
            {
              "companyId": "abb-xiamen",
              "companyName": "ABB（厦门工业中心）",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】测试开发实习生会 Python/C/VBA 做测试数据处理极加分"
            },
            {
              "companyId": "hithium",
              "companyName": "海辰储能",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】会 Python/Excel 脚本批量处理测试曲线数据大加分"
            },
            {
              "companyId": "hongfa",
              "companyName": "宏发股份",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】测试设备升级或自动数据采集方向会 C/Python/LabVIEW 基础加分"
            },
            {
              "companyId": "tianma-xiamen",
              "companyName": "天马微电子（厦门）",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】了解测试程序脚本或数据处理工具可提升效率"
            },
            {
              "companyId": "sanan-opto",
              "companyName": "三安光电（厦门/泉州）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】会用 Python/Excel 或脚本批量清洗芯片测试数据更优"
            },
            {
              "companyId": "silan-xiamen",
              "companyName": "士兰集科 / 士兰明镓",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】会用 C/C++ 或脚本工具处理 ATE 测试数据或编写简易测试程序极加分"
            },
            {
              "companyId": "intretech",
              "companyName": "盈趣科技",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】会写基础自动化测试脚本可更好衔接盈趣 ITTS 测试数据平台"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【测试能力开发加分】会 Python/C 处理海量充放电曲线或配合自动化测试平台非常加分"
            },
            {
              "companyId": "haiwell-xm",
              "companyName": "厦门海为科技（Haiwell）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【测试提效加分】懂 C 语言或自动化测试脚本有助于配合嵌入式软件/PC 上位机测试"
            },
            {
              "companyId": "fourfaith-xm",
              "companyName": "厦门四信（四信数字科技）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【自动化测试加分】会用简单脚本解析串口/网络压力测试日志能显著提升测试效率"
            }
          ]
        },
        {
          "name": "现场故障诊断与排故思维",
          "category": "工程与软实力",
          "count": 10,
          "pct": 43,
          "mustCount": 5,
          "plusCount": 5,
          "companyEntries": [
            {
              "companyId": "intretech",
              "companyName": "盈趣科技",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】具备定位板级或产线试制不良现象的逻辑追踪能力"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 要求】具备测试异常排查、工装故障定位及闭环改进思维"
            },
            {
              "companyId": "huadian-xm",
              "companyName": "厦门华电开关",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【试验闭环加分】能够结合现场客诉复现与实验台测试快速定位设计还是装配问题"
            },
            {
              "companyId": "hprt-xm",
              "companyName": "厦门汉印实业",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【测试闭环底线】J10093/J10435 均要求“动手能力强，分析解决产品在试生产和量产过程中的异常”"
            },
            {
              "companyId": "dejishen-xm",
              "companyName": "德基申（厦门）电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【异常定位加分】检测不通过时协助研发快速定位内部插件接触、软件整定或采样硬件偏差"
            },
            {
              "companyId": "evada-xm",
              "companyName": "厦门爱维达电子",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【应力测试加分】能定位样机过流、过压或温升偏高时的排查方向"
            },
            {
              "companyId": "motic-electric-xm",
              "companyName": "麦克奥迪（厦门）电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【失效分析加分】具备从测试现象反推工艺气泡、材料界面还是结构电场集中的分析意识"
            },
            {
              "companyId": "fourfaith-xm",
              "companyName": "厦门四信（四信数字科技）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【缺陷定位加分】能在烤机丢包或死机时初步区分固件配置、天线信号还是硬件供电问题"
            },
            {
              "companyId": "wain-xm",
              "companyName": "厦门唯恩电气（WAIN）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【制程改善底线】能配合工艺、研发联动定位接触件压接不良、密封失效或导通异常"
            },
            {
              "companyId": "xuji-xiamen",
              "companyName": "许继（厦门）智能电力设备",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【试验闭环底线】具备有序排查电源极性、接插件虚接、辅助开关切换不到位的能力"
            }
          ]
        },
        {
          "name": "质量工具与 8D/RCA 分析",
          "category": "工程与软实力",
          "count": 9,
          "pct": 39,
          "mustCount": 3,
          "plusCount": 6,
          "companyEntries": [
            {
              "companyId": "schneider-xiamen",
              "companyName": "施耐德电气（厦门）",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】了解测试质量缺陷统计、8D/RCA 根因分析与 FMEA 基本概念更易通过外企质量面"
            },
            {
              "companyId": "intretech",
              "companyName": "盈趣科技",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】配合 DQE/研发团队推动测试问题闭环解决"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实验室/质量加分】了解 MSA（测量系统分析）或 8D 问题闭环方法更契合测试技术岗"
            },
            {
              "companyId": "kinglong",
              "companyName": "金龙客车",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 明确要求】质量工程师岗位点名考核质量管理体系与质量分析方法"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【QA 岗明确加分】熟悉 8D、FMEA 或实验设计（DOE）思维极契合厦门 QA 岗"
            },
            {
              "companyId": "huadian-xm",
              "companyName": "厦门华电开关",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网质量部核心】质量部岗位明确要求运用 QC7 大手法、8D、PFMEA、PCP 与根因分析推动问题闭环"
            },
            {
              "companyId": "motic-electric-xm",
              "companyName": "麦克奥迪（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【DQE/客诉质量核心】熟练运用鱼骨图、5Why、8D 与 MSA 思维协助定位试产及客诉质量根因"
            },
            {
              "companyId": "wain-xm",
              "companyName": "厦门唯恩电气（WAIN）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】QE 校招明文要求了解 QC 七大手法、8D、5Why、SPC、FMEA 基础理论并落地跟学"
            },
            {
              "companyId": "xuji-xiamen",
              "companyName": "许继（厦门）智能电力设备",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【质量改善加分】能用 5Why/鱼骨图协助分析调试阶段重复出现的接线或器件不良"
            }
          ]
        },
        {
          "name": "英语读写与技术交流",
          "category": "工程与软实力",
          "count": 7,
          "pct": 30,
          "mustCount": 3,
          "plusCount": 4,
          "companyEntries": [
            {
              "companyId": "abb-xiamen",
              "companyName": "ABB（厦门工业中心）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】能读懂英文测试规范与系统界面"
            },
            {
              "companyId": "schneider-xiamen",
              "companyName": "施耐德电气（厦门）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】能看懂英文 SOP、图纸标注与测试系统界面（HR 面可能简短切英文）"
            },
            {
              "companyId": "tianma-xiamen",
              "companyName": "天马微电子（厦门）",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】部分机台界面为英文且 AI 面试可能含英文简介环节"
            },
            {
              "companyId": "sanan-opto",
              "companyName": "三安光电（厦门/泉州）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】能看懂英文测试机台界面与半导体器件 Datasheet"
            },
            {
              "companyId": "silan-xiamen",
              "companyName": "士兰集科 / 士兰明镓",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】能看懂英文芯片 Datasheet 与进口测试机台技术手册"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【外资/品牌客户加分】阅读海外品牌（Philips/AOC）英文规格书与标准，部分岗位要求 CET-4"
            },
            {
              "companyId": "huadian-xm",
              "companyName": "厦门华电开关",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】过程质量工程师直接负责海外项目质量管理与 FAT 沟通，要求良好英语听说读写"
            }
          ]
        },
        {
          "name": "中低压开关柜一次/二次回路与继保",
          "category": "基础理论",
          "count": 5,
          "pct": 22,
          "mustCount": 3,
          "plusCount": 2,
          "companyEntries": [
            {
              "companyId": "schneider-xiamen",
              "companyName": "施耐德电气（厦门）",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】了解中低压配电与开关柜出厂测试基本流程"
            },
            {
              "companyId": "huadian-xm",
              "companyName": "厦门华电开关",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确指向】过程质量岗点名控制“漏气、绝缘击穿、拒分”三大核心缺陷并监督试验"
            },
            {
              "companyId": "dejishen-xm",
              "companyName": "德基申（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【检测核心依据】验证短路与不同中性点接地方式下的接地故障动作逻辑与开关分合闸配合"
            },
            {
              "companyId": "motic-electric-xm",
              "companyName": "麦克奥迪（厦门）电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【行业衔接加分】了解开关柜整机出厂试验要求更易理解客户端对绝缘件的检验标准"
            },
            {
              "companyId": "xuji-xiamen",
              "companyName": "许继（厦门）智能电力设备",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【试验调试核心】熟悉断路器/隔离开关/接地开关二次控制与电气联锁动作验证逻辑"
            }
          ]
        },
        {
          "name": "Modbus / CAN / RS485 通信",
          "category": "通信协议",
          "count": 5,
          "pct": 22,
          "mustCount": 1,
          "plusCount": 4,
          "companyEntries": [
            {
              "companyId": "kinglong",
              "companyName": "金龙客车",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【三电测试核心加分】整车 VCU/BMS/MCU 全靠 CAN（J1939/UDS）总线通信，懂 CAN 报文非常吃香"
            },
            {
              "companyId": "haiwell-xm",
              "companyName": "厦门海为科技（Haiwell）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【工控测试加分】能用串口助手/逻辑分析仪抓取 RS-485/Modbus 报文验证通信丢包与抗干扰性"
            },
            {
              "companyId": "dejishen-xm",
              "companyName": "德基申（厦门）电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【规约验证加分】配合试验室联调配电终端多通信规约转发、对时及主站遥信上送"
            },
            {
              "companyId": "fourfaith-xm",
              "companyName": "厦门四信（四信数字科技）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【通信终端核心】熟练使用串口调试助手、Modbus 主从模拟工具验证数据透传与帧校验"
            },
            {
              "companyId": "xuji-xiamen",
              "companyName": "许继（厦门）智能电力设备",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【智能站加分】智能开关设备涉及在线监测与测控装置 RS-485/通信规约联调"
            }
          ]
        },
        {
          "name": "电力电子拓扑（整流/斩波/逆变）",
          "category": "基础理论",
          "count": 4,
          "pct": 17,
          "mustCount": 2,
          "plusCount": 2,
          "companyEntries": [
            {
              "companyId": "kehua-data",
              "companyName": "科华数据",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】懂 Buck/Boost/单相三相整流与逆变基本工作模态及 PWM 原理"
            },
            {
              "companyId": "kinglong",
              "companyName": "金龙客车",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【三电加分】理解车载电机控制器（逆变器）与高压 DC/DC 变换原理"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【电源制品加分】显示器和电视内部含反激/LLC 开关电源与 LED 背光驱动，对口电力电子"
            },
            {
              "companyId": "evada-xm",
              "companyName": "厦门爱维达电子",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】掌握各种电力电子电路拓扑工作原理，理解逆变与 UPS 变换过程"
            }
          ]
        },
        {
          "name": "功率分析仪与电子负载",
          "category": "仪器测试",
          "count": 4,
          "pct": 17,
          "mustCount": 1,
          "plusCount": 3,
          "companyEntries": [
            {
              "companyId": "kehua-data",
              "companyName": "科华数据",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】了解可编程交直流电源、电子负载与功率分析仪原理（入职可带教）"
            },
            {
              "companyId": "silan-xiamen",
              "companyName": "士兰集科 / 士兰明镓",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】了解大功率器件测试中的电参数测量与开尔文四线制接线常识"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【电源测试加分】测试电视电源板待机功耗、整机转换效率与动态负载响应"
            },
            {
              "companyId": "evada-xm",
              "companyName": "厦门爱维达电子",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【电源测试底线】理解电子负载拉载与电源效率、功率因数测量基本接线规范"
            }
          ]
        },
        {
          "name": "测试上位机基础（LabVIEW / C#）",
          "category": "软件与脚本",
          "count": 3,
          "pct": 13,
          "mustCount": 0,
          "plusCount": 3,
          "companyEntries": [
            {
              "companyId": "fara-electronics",
              "companyName": "法拉电子",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】掌握上位机（LabVIEW/C#）或脚本统计大批量测试数据更优"
            },
            {
              "companyId": "intretech",
              "companyName": "盈趣科技",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】了解上位机与仪器通信（VISA/串口）在海沧测试部非常吃香"
            },
            {
              "companyId": "runner-xiamen",
              "companyName": "建霖家居（智能制造）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【自动化测试加分】会用简单脚本或上位机协助搭建产线电控板自动测试治具"
            }
          ]
        },
        {
          "name": "电池充放电与环境可靠性测试设备",
          "category": "仪器测试",
          "count": 2,
          "pct": 9,
          "mustCount": 0,
          "plusCount": 2,
          "companyEntries": [
            {
              "companyId": "hithium",
              "companyName": "海辰储能",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】了解充放电测试机、温湿度箱或锂电测试流程优先（入职带教）"
            },
            {
              "companyId": "xiamen-ampace",
              "companyName": "厦门新能安（Ampace）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【行业对口加分】了解锂电充放电测试柜、高低温箱及可靠性试验安全操作红线"
            }
          ]
        },
        {
          "name": "竞赛或电源实测项目经历",
          "category": "工程与软实力",
          "count": 2,
          "pct": 9,
          "mustCount": 0,
          "plusCount": 2,
          "companyEntries": [
            {
              "companyId": "kehua-data",
              "companyName": "科华数据",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】有电赛、Multisim 仿真复现或实验室电源调试闭环经历极加分"
            },
            {
              "companyId": "hprt-xm",
              "companyName": "厦门汉印实业",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【北森 JD 加分】J10435 优先考虑有电子类产品硬件开发项目经历的本科生"
            }
          ]
        },
        {
          "name": "Altium Designer 硬件/PCB 基础",
          "category": "电气制图与选型",
          "count": 2,
          "pct": 9,
          "mustCount": 0,
          "plusCount": 2,
          "companyEntries": [
            {
              "companyId": "haiwell-xm",
              "companyName": "厦门海为科技（Haiwell）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【硬件衔接加分】会看原理图和 PCB 走线（官网点名 DXP/Orcad 等 EDA 工具）有助定位 EMC 耦合点"
            },
            {
              "companyId": "hprt-xm",
              "companyName": "厦门汉印实业",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【北森 JD 加分】J10435 明确要求“熟练使用一种以上硬件设计软件，配合指导 PCB 设计”"
            }
          ]
        },
        {
          "name": "储能系统架构（BMS / PCS / EMS）",
          "category": "基础理论",
          "count": 1,
          "pct": 4,
          "mustCount": 0,
          "plusCount": 1,
          "companyEntries": [
            {
              "companyId": "evada-xm",
              "companyName": "厦门爱维达电子",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【产品拓展加分】了解 IP66 储能变流器 PCS 与光储一体机系统接口逻辑"
            }
          ]
        }
      ],
      "travelCounts": {
        "极少出差": 9,
        "极少出差（集中在海沧产业园）": 1,
        "极少出差（立足厦门同安实验室）": 1,
        "以集美厂区及周边路试为主，较少长期外派": 1,
        "极少出差（立足厦门集美总部与 CNAS 实验室）": 1,
        "极少出差（立足厦门翔安翔海路基地）": 1,
        "极少出差（集中在集美软件园三期研发部与翔安制造中心）": 1,
        "以厦门火炬园/围里工厂检验试验室及产线为主，极少长期驻外（偶随重点质量问题或客户验收沟通）": 1,
        "固定在厦门湖里总部实验室或同安制造基地测试，极少出差": 1,
        "固定在海沧区东孚海投工业园试验检测中心内部，极少外出出差": 1,
        "极少出差（立足厦门海沧园区）": 1,
        "极少出差（集中在厦门翔安试验检测中心）": 1,
        "极少出差（固定在集美软件园三期研发测试实验室）": 1,
        "极少出差（常驻厦门翔安火炬园山亭路基地）": 1,
        "主要集中在翔安许继工业园试验车间与装配区，极少出差": 1
      },
      "shiftCounts": {
        "无倒班": 4,
        "无固定倒班（视测试排期可能加班）": 1,
        "研发/质量实验室常白班为主（产线质量支援视情况）": 1,
        "产线电测多需穿无尘服并可能涉及两班倒；研发实验室测试相对偏白班": 1,
        "实验室研发测试偏白班；产线品质/芯片测试技术员多涉及两班倒": 1,
        "测试工艺/开发偏白班跟产；测试设备维护视产线需求可能涉及轮班或值班": 1,
        "常白班为主（试产爬坡验证节点可能阶段性加班）": 1,
        "实验室常白班为主（可靠性测试验证周期长时可能轮班巡检或加班）": 1,
        "研发测试岗常白班；电调工艺与车间轮岗阶段跟随产线正常作息": 1,
        "实验室与 QA 研发岗以常白班双休为主（长周期可靠性测试需跟进节点状态）": 1,
        "研发测试与品保工程岗以五天八小时常白班为主（注意不要错投成车间两班倒的一线测试技术员）": 1,
        "5 天 8 小时周末双休（8:30–17:15，项目临近量产认证节点偶有加班）": 1,
        "质量工程与试验部门常规标准双休常白班（批量紧急交付或海外 FAT 集中验收期需配合进度加班）": 1,
        "常规白班（新品试产及集中验证节点配合研发项目进度加班）": 1,
        "试验检测中心常规白班为主（电网集中交付抽检或研发试验期配合进度加班）": 1,
        "五天八小时常白班（无流水线两班倒）": 1,
        "检测与 DQE 岗位主要为常白班（量产检验班组存在轮班可能，实习生以白班为主）": 1,
        "常规白班为主（版本发版或集中烤机节点偶有加班）": 1,
        "官网校招明文周末双休（常规白班，量产试产跟线阶段配合白班节奏）": 1,
        "常规常白班（批量交货检验峰期随试验班组安排协调）": 1
      }
    },
    {
      "roleId": "tech-support",
      "roleName": "电气技术支持 / FAE 实习生",
      "shortName": "技术支持实习",
      "category": "客户与现场交付",
      "companyCount": 22,
      "companies": [
        {
          "id": "kehua-data",
          "name": "科华数据",
          "city": "厦门",
          "officialTitles": [
            "技术支持实习生（售前/售后方向）",
            "数字能源技术服务实习生"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "实习期以总部辅助为主，转正后高频出差"
        },
        {
          "id": "nflg",
          "name": "南方路机",
          "city": "泉州",
          "officialTitles": [
            "售后服务实习生（电气方向）",
            "工程技术支持实习生"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "实习期基地学习为主，转正后高频全国/海外出差"
        },
        {
          "id": "abb-xiamen",
          "name": "ABB（厦门工业中心）",
          "city": "厦门",
          "officialTitles": [
            "技术支持 / 配置报价实习生",
            "数字化运营实习生（电气方向）"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "实习期园区坐班为主"
        },
        {
          "id": "hithium",
          "name": "海辰储能",
          "city": "厦门",
          "officialTitles": [
            "储能技术支持 / 应用工程实习生（AE 方向）"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "实习期基地支持为主，转正后高频国内/海外出差"
        },
        {
          "id": "schneider-xiamen",
          "name": "施耐德电气（厦门）",
          "city": "厦门",
          "officialTitles": [
            "技术支持实习生（新星计划预科）",
            "现场技术执行实习生"
          ],
          "shiftWork": "无倒班",
          "travelLevel": "实习期基地支持为主"
        },
        {
          "id": "ttm-quanzhou",
          "name": "铁拓机械",
          "city": "泉州",
          "officialTitles": [
            "售后工程师（客服部 · 参照官网 JD 折算）",
            "设备安装调试与现场技术支持岗"
          ],
          "shiftWork": "无流水线倒班（跟项目现场工期与调试节奏弹性作息）",
          "travelLevel": "实习期基地学习为主；转正后国内及海外项目高频出差"
        },
        {
          "id": "kinglong",
          "name": "金龙客车",
          "city": "厦门",
          "officialTitles": [
            "国内售后服务工程师（全国范围 · 参照校招折算）",
            "海外售后服务工程师（厦门/驻外 · 参照校招折算）"
          ],
          "shiftWork": "售后应急支持需配合客户车辆运营与服务站时间，存在外勤加班",
          "travelLevel": "高出差风险（国内岗标注工作地点“全国范围”；海外岗需适应海外出差或驻外）"
        },
        {
          "id": "tpv-xiamen",
          "name": "冠捷显示科技（厦门）",
          "city": "厦门",
          "officialTitles": [
            "维修技术支持工程师 / 售后技术支持标准化工程师（厦门 · 参照校招折算）",
            "客户质量管理（CQE）/ 产品分析工程师"
          ],
          "shiftWork": "标准五天八小时常白班（重大客户质量问题紧急响应时偶有加班）",
          "travelLevel": "低至中等（以厦门基地为主，部分 CQE 岗位按客户需求偶有短期出差）"
        },
        {
          "id": "quangong-qz",
          "name": "福建泉工股份",
          "city": "泉州",
          "officialTitles": [
            "售后管培生（官网明文在招 · 经验不限 · 机械/电气/自动化专业）",
            "设备安装调试与远程运维技术支持实习生"
          ],
          "shiftWork": "厂内培训期正常作息；赴现场安装调试阶段随工地工期与设备交付节奏弹性工作",
          "travelLevel": "实习期以泉州台商区厂内培训跟岗为主；转正走售后管培路线则国内及海外出差频率高"
        },
        {
          "id": "haiwell-xm",
          "name": "厦门海为科技（Haiwell）",
          "city": "厦门",
          "officialTitles": [
            "技术支持工程师助理 / 实习生（参照翔安人才网与官网职责折算）",
            "工控产品应用支持与 PLC 培训讲师助理"
          ],
          "shiftWork": "5 天 8 小时（8:30–17:15，官网公示技术支持含周六 8:30–17:15 值班轮值）",
          "travelLevel": "极少出差（以集美总部远程热线、在线客服及内部样机复现为主）"
        },
        {
          "id": "huadian-xm",
          "name": "厦门华电开关",
          "city": "厦门",
          "officialTitles": [
            "校招 | 海外支持工程师（官网服务中心在招 2 人 · 电气/机械本科）",
            "校招 | 国内/海外销售工程师·售前技术方案方向（官网在招各 5 人）"
          ],
          "shiftWork": "常规标准双休常白班（海内外现场服务支持期需按项目工期及跨时区沟通灵活调整）",
          "travelLevel": "厂内作业指导书与 PLM 跟踪期间在厦门办公；正式岗及现场指导阶段需适应短期国内外项目出差"
        },
        {
          "id": "hprt-xm",
          "name": "厦门汉印实业",
          "city": "厦门",
          "officialTitles": [
            "管培生（业务·打样送样与客户品质对接方向）(J10441 · 北森在招)",
            "国内/海外打印设备售前售后技术支持助理"
          ],
          "shiftWork": "常规白班，无生产产线两班倒（海外时区沟通或紧急客诉支持时需配合弹性响应）",
          "travelLevel": "业务与技术支持方向明确需适应国内或海外客户现场技术交流与出差"
        },
        {
          "id": "dejishen-xm",
          "name": "德基申（厦门）电气",
          "city": "厦门",
          "officialTitles": [
            "电气工程师·产品配置方案与技术支持方向（官网在招口径）",
            "智能配网设备售后与技术支持助理工程师"
          ],
          "shiftWork": "常规白班（售后服务部实行 7×24 小时响应机制，紧急现场需求需按排班配合协调）",
          "travelLevel": "前期资料与返修检测跟踪在海沧基地，正式支持期需适应短时间、临时现场出差"
        },
        {
          "id": "siert-xm",
          "name": "厦门航天思尔特",
          "city": "厦门",
          "officialTitles": [
            "售后服务工程师（机器人/自动化）",
            "现场技术支持助理"
          ],
          "shiftWork": "白班为主（现场服务视客户产线窗口安排）",
          "travelLevel": "实习期厂内支持为主，转正后售后岗高频出差"
        },
        {
          "id": "minghan-xm",
          "name": "厦门明翰电气",
          "city": "厦门",
          "officialTitles": [
            "售前技术支持工程师（中低压配电 · 优秀应届生亦可）",
            "继保调试 / 售后技术支持助理"
          ],
          "shiftWork": "常白班为主（现场试验视电网停电窗口安排）",
          "travelLevel": "售前支持以厦门园区坐班为主；售后继保调试岗需适应经常出差"
        },
        {
          "id": "evada-xm",
          "name": "厦门爱维达电子",
          "city": "厦门",
          "officialTitles": [
            "售前技术支持助理（UPS / 数据中心微模块 · 参照校招折算）",
            "售后现场调试支持实习生"
          ],
          "shiftWork": "五天八小时常白班（现场保电或交付视项目时间而定）",
          "travelLevel": "售前支持以厦门园区+短期出差为主；售后支持需接受外派与长期出差"
        },
        {
          "id": "motic-electric-xm",
          "name": "麦克奥迪（厦门）电气",
          "city": "厦门",
          "officialTitles": [
            "技术支持 / 售前方案助理实习生（参照校招及青蓝计划折算）",
            "输配电大客户技术对接助理"
          ],
          "shiftWork": "常规常白班工作制",
          "travelLevel": "实习期以翔安总部资料与技术支持为主；正式技术支持/销售工程师岗需适应国内客户出差"
        },
        {
          "id": "eastasia-mach-xm",
          "name": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
          "city": "厦门",
          "officialTitles": [
            "售前应用工程师助理（研发部门 · 官网明文欢迎优秀应届毕业生）",
            "空压机变频电气售后技术支持实习生"
          ],
          "shiftWork": "常规白班工作制",
          "travelLevel": "实习期以同安总部为主；正式售前应用/售后支持岗涉及经销商培训与客户现场短差"
        },
        {
          "id": "fourfaith-xm",
          "name": "厦门四信（四信数字科技）",
          "city": "厦门",
          "officialTitles": [
            "技术支持工程师助理（智慧电力 / 配电物联网方向 · 参照校社招折算）",
            "物联网终端与电力通信售前/实施支持实习生"
          ],
          "shiftWork": "总部技术支持常规白班（项目交付或客户紧急割接时需配合响应）",
          "travelLevel": "正式技术支持/售后实施岗出差频率高；暑期实习须在面试时明确限定在厦门总部跟岗"
        },
        {
          "id": "wain-xm",
          "name": "厦门唯恩电气（WAIN）",
          "city": "厦门",
          "officialTitles": [
            "销售工程师 / 连接器产品应用支持助理（校园招聘全职折算）"
          ],
          "shiftWork": "常规白班双休（配合客户拜访或展会节点弹性调整）",
          "travelLevel": "低至中等（实习期以翔安总部支持为主；正式销售工程师岗需适应区域出差）"
        },
        {
          "id": "qunfeng-qz",
          "name": "福建群峰机械",
          "city": "泉州",
          "officialTitles": [
            "售服电气技术支持助理（参考官网应聘须知售服技术员与第三方海外调试岗折算）"
          ],
          "shiftWork": "总部白班为主；客户现场交付与抢修期作息不规律",
          "travelLevel": "正式售后/海外调试岗出差极多（含东南亚、中东、非洲等）；暑期实习须明确限定厂内"
        },
        {
          "id": "xuji-xiamen",
          "name": "许继（厦门）智能电力设备",
          "city": "厦门",
          "officialTitles": [
            "工程技术支持 / 前端技术支持 / 售后服务工程师（参照 2027 校招折算）",
            "中高压开关投标技术资料与方案支持助理"
          ],
          "shiftWork": "常规常白班（现场抢修或投运关键期需配合工程工期）",
          "travelLevel": "厂内投标与技术文件整理阶段立足厦门；工程技术支持与售后服务正式阶段需适应全国变电站/项目现场出差"
        }
      ],
      "skills": [
        {
          "name": "客户沟通与现场抗压",
          "category": "工程与软实力",
          "count": 22,
          "pct": 100,
          "mustCount": 22,
          "plusCount": 0,
          "companyEntries": [
            {
              "companyId": "kehua-data",
              "companyName": "科华数据",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】表达清晰、有服务意识、跨部门协作积极"
            },
            {
              "companyId": "nflg",
              "companyName": "南方路机",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【实习底线】沟通踏实、抗压、能接受未来转正后高频全国/海外出差"
            },
            {
              "companyId": "abb-xiamen",
              "companyName": "ABB（厦门工业中心）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】逻辑清晰、细心、具备良好跨部门协作与服务意识"
            },
            {
              "companyId": "hithium",
              "companyName": "海辰储能",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【实习底线】表达条理清楚、抗压、有方案呈现能力"
            },
            {
              "companyId": "schneider-xiamen",
              "companyName": "施耐德电气（厦门）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】逻辑清晰、善于协作沟通、注重响应闭环"
            },
            {
              "companyId": "ttm-quanzhou",
              "companyName": "铁拓机械",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 折算底线】负责现场用户培训与技术答疑，需沟通稳健且抗压"
            },
            {
              "companyId": "kinglong",
              "companyName": "金龙客车",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【售后岗底线】面对公交公司或海外客户运营车辆停驶压力，具备稳健沟通与现场推进力"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【CQE/支持底线】对接 B 端品牌客户或维修站点客诉时需条理清晰、抗压稳健"
            },
            {
              "companyId": "quangong-qz",
              "companyName": "福建泉工股份",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】面向大客户与代理商提供技能培训与技术支持，需吃苦耐劳、抗压并适应出差"
            },
            {
              "companyId": "haiwell-xm",
              "companyName": "厦门海为科技（Haiwell）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【核心职责底线】需承接客户热线/微信客服咨询与培训讲解，要求耐心清晰、抗压稳健"
            },
            {
              "companyId": "huadian-xm",
              "companyName": "厦门华电开关",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】需对接电网/海外客户答疑、组织工厂培训及处理现场突发服务需求"
            },
            {
              "companyId": "hprt-xm",
              "companyName": "厦门汉印实业",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【北森 JD 明确要求】J10441 明确要求“良好的抗压性、沟通逻辑，做好客户品质与厂内品质的沟通”"
            },
            {
              "companyId": "dejishen-xm",
              "companyName": "德基申（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】要求“沟通能力好、语言表达佳、具备给客户介绍产品的能力，适应短时间临时出差”"
            },
            {
              "companyId": "siert-xm",
              "companyName": "厦门航天思尔特",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】表达清晰、有服务意识，能适应项目现场节奏"
            },
            {
              "companyId": "minghan-xm",
              "companyName": "厦门明翰电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网双岗明确要求】沟通协调能力强、抗压好、执行力强"
            },
            {
              "companyId": "evada-xm",
              "companyName": "厦门爱维达电子",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网双岗明确要求】善于沟通表达、逻辑清晰，具备客户现场协调与抗压潜质"
            },
            {
              "companyId": "motic-electric-xm",
              "companyName": "麦克奥迪（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招管培明确要求】沟通表达清晰、逻辑有条理，具备较强的抗压与跨部门协调能力"
            },
            {
              "companyId": "eastasia-mach-xm",
              "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】售前应用工程师明文要求良好的口头及书面表达、沟通与服务意识"
            },
            {
              "companyId": "fourfaith-xm",
              "companyName": "厦门四信（四信数字科技）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【技术支持底线】面向电力与行业集成商客户解答技术咨询，需逻辑清晰、响应及时"
            },
            {
              "companyId": "wain-xm",
              "companyName": "厦门唯恩电气（WAIN）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【应用销售底线】具备良好的工科技术表达、大客户沟通与跨部门协同能力"
            },
            {
              "companyId": "qunfeng-qz",
              "companyName": "福建群峰机械",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【售服底线】面对工地与建材厂客户停机催促需沉着沟通、有条理地引导远程排查"
            },
            {
              "companyId": "xuji-xiamen",
              "companyName": "许继（厦门）智能电力设备",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【央企服务底线】面向国网/南网及大型工程业主，具备清晰严谨的技术交流与抗压素养"
            }
          ]
        },
        {
          "name": "电气原理图识读",
          "category": "电气制图与选型",
          "count": 18,
          "pct": 82,
          "mustCount": 15,
          "plusCount": 3,
          "companyEntries": [
            {
              "companyId": "kehua-data",
              "companyName": "科华数据",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】能看懂整机强弱电基本接线与配电图"
            },
            {
              "companyId": "nflg",
              "companyName": "南方路机",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【实习底线】能看懂基本强弱电控制图纸"
            },
            {
              "companyId": "hithium",
              "companyName": "海辰储能",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【实习底线】能看懂储能集装箱基本电气一次/二次框图"
            },
            {
              "companyId": "schneider-xiamen",
              "companyName": "施耐德电气（厦门）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】能读懂基本配电系统图与控制图"
            },
            {
              "companyId": "ttm-quanzhou",
              "companyName": "铁拓机械",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】能独立读懂成套设备控制图纸定位故障分支"
            },
            {
              "companyId": "kinglong",
              "companyName": "金龙客车",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】售后一线必须能快速对照全车电气图查线找故障点"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【技术支持底线】对照主板/电源板原理图指导维修站或配合实验室查故障"
            },
            {
              "companyId": "quangong-qz",
              "companyName": "福建泉工股份",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网管培底线】能看懂成型机成套电控柜原理图并指导客户方电工查线"
            },
            {
              "companyId": "haiwell-xm",
              "companyName": "厦门海为科技（Haiwell）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【排故加分】能看懂客户发来的控制柜原理图，判断是外部接线干扰还是产品问题"
            },
            {
              "companyId": "huadian-xm",
              "companyName": "厦门华电开关",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【方案与售后底线】需读懂一次单线图、技术参数表及现场二次控制图以便远程或现场指导"
            },
            {
              "companyId": "hprt-xm",
              "companyName": "厦门汉印实业",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【整机支持底线】看懂打印模组供电接口、光电传感器与主控板接线才能准确指导调试"
            },
            {
              "companyId": "dejishen-xm",
              "companyName": "德基申（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【售后排查底线】协助远程或现场核查开关分合闸线圈、航空插头及 FTU 接线故障点"
            },
            {
              "companyId": "siert-xm",
              "companyName": "厦门航天思尔特",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】能对照现场图纸定位供电与控制信号故障"
            },
            {
              "companyId": "motic-electric-xm",
              "companyName": "麦克奥迪（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【方案对接底线】能看懂客户提供的开关柜主接线及结构安装接口需求"
            },
            {
              "companyId": "fourfaith-xm",
              "companyName": "厦门四信（四信数字科技）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【接线联调加分】能看懂配电终端供电电源、开关量输入与串口端子接线图"
            },
            {
              "companyId": "wain-xm",
              "companyName": "厦门唯恩电气（WAIN）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【定制线束加分】看懂客户装备的信号与动力接口定义有助于准确报价与定制立项"
            },
            {
              "companyId": "qunfeng-qz",
              "companyName": "福建群峰机械",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【远程支持底线】能远程对照图纸编号指导客户现场电工测量端子电压与通断"
            },
            {
              "companyId": "xuji-xiamen",
              "companyName": "许继（厦门）智能电力设备",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【方案对接底线】能对照客户一次系统图和二次接口需求确认成套供货边界"
            }
          ]
        },
        {
          "name": "现场故障诊断与排故思维",
          "category": "工程与软实力",
          "count": 18,
          "pct": 82,
          "mustCount": 13,
          "plusCount": 5,
          "companyEntries": [
            {
              "companyId": "kehua-data",
              "companyName": "科华数据",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】具备分步骤排查思维（电源输入→保护报警→负载侧隔离）"
            },
            {
              "companyId": "nflg",
              "companyName": "南方路机",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【实习底线】动手能力强，敢查线、会用万用表测通断电压"
            },
            {
              "companyId": "hithium",
              "companyName": "海辰储能",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】具备系统级故障定位思维"
            },
            {
              "companyId": "ttm-quanzhou",
              "companyName": "铁拓机械",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 折算底线】售后需在一线快速诊断设备电气/运行异常并给出安全排查办法"
            },
            {
              "companyId": "kinglong",
              "companyName": "金龙客车",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 职责底线】能从电源、熔断器、CAN 通信到控制器逐步定位整车电气故障"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【售后/CQE 底线】能从供电、背光、主板逻辑定位显示终端常见电气不良"
            },
            {
              "companyId": "quangong-qz",
              "companyName": "福建泉工股份",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【售后核心底线】能在复杂工地条件下用万用表与排故树快速隔离强弱电与执行器故障"
            },
            {
              "companyId": "haiwell-xm",
              "companyName": "厦门海为科技（Haiwell）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【远程诊断底线】能在无实物现场的情况下通过工程文件、抓包与参数核对精准定位问题根因"
            },
            {
              "companyId": "huadian-xm",
              "companyName": "厦门华电开关",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【现场服务加分】协助排查配电设备投运或调试现场的分合闸、信号及保护异常"
            },
            {
              "companyId": "hprt-xm",
              "companyName": "厦门汉印实业",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【售后支持核心】快速区分打印异常是由驱动配置、供电波动、传感器脏污还是硬件损坏引起"
            },
            {
              "companyId": "dejishen-xm",
              "companyName": "德基申（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】明确要求“对客户反馈的设备故障问题进行预判分析并跟踪处理，解决客户投诉”"
            },
            {
              "companyId": "siert-xm",
              "companyName": "厦门航天思尔特",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】有条理拆解传感器、气路、驱动与 PLC 报警原因"
            },
            {
              "companyId": "evada-xm",
              "companyName": "厦门爱维达电子",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网售后岗要求】能配合分析产品交付和运行过程中的质量与接线异常"
            },
            {
              "companyId": "motic-electric-xm",
              "companyName": "麦克奥迪（厦门）电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【售后支持加分】能协助梳理客户端装配间隙、密封或绝缘异常初步排查清单"
            },
            {
              "companyId": "eastasia-mach-xm",
              "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【售后支持加分】能协助快速区分机械排气问题还是电气控制/变频器保护触发"
            },
            {
              "companyId": "fourfaith-xm",
              "companyName": "厦门四信（四信数字科技）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【排障核心】能区分供电故障、接线/串口参数错误、无线信号弱还是主站规约配置异常"
            },
            {
              "companyId": "qunfeng-qz",
              "companyName": "福建群峰机械",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【售后核心】快速定位现场传感器损坏、变频器报错或液压电磁阀未得电等常见异常"
            },
            {
              "companyId": "xuji-xiamen",
              "companyName": "许继（厦门）智能电力设备",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【现场服务加分】能在远程或现场协助判断安装接线、闭锁或辅助触点引发的投运异常"
            }
          ]
        },
        {
          "name": "技术文档与测试报告编写",
          "category": "工程与软实力",
          "count": 17,
          "pct": 77,
          "mustCount": 14,
          "plusCount": 3,
          "companyEntries": [
            {
              "companyId": "ttm-quanzhou",
              "companyName": "铁拓机械",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】按时向服务经理及工程部提交服务工作汇报、服务日志"
            },
            {
              "companyId": "kinglong",
              "companyName": "金龙客车",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 要求】规范编写质量问题反馈报告（MQI）与批量整改跟踪记录"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【标准化岗位核心】编写售后维修标准手册、分析报告及客户端说明文档"
            },
            {
              "companyId": "quangong-qz",
              "companyName": "福建泉工股份",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【服务闭环底线】规范记录安装调试日志、验收清单与远程排故报告"
            },
            {
              "companyId": "haiwell-xm",
              "companyName": "厦门海为科技（Haiwell）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【本地 JD 明确要求】具备良好的文字组织能力，能编写技术案例文章、FAQ 与培训教材"
            },
            {
              "companyId": "huadian-xm",
              "companyName": "厦门华电开关",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 明确要求】明确负责作业指导书制作、PLM 问题记录与技术响应文件编制"
            },
            {
              "companyId": "hprt-xm",
              "companyName": "厦门汉印实业",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【技术支持底线】整理产品规格书、技术培训资料、送样跟踪记录及客户故障案例"
            },
            {
              "companyId": "dejishen-xm",
              "companyName": "德基申（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【售后服务规范】退返产品 3 个工作日内需出具初步检测及分析报告，并完善技术资料库"
            },
            {
              "companyId": "siert-xm",
              "companyName": "厦门航天思尔特",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算底线】规范记录客户现场问题单、验收表与操作手册"
            },
            {
              "companyId": "minghan-xm",
              "companyName": "厦门明翰电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【投标与维保加分】能清晰编写投标技术响应表及配电设施年检维保方案"
            },
            {
              "companyId": "evada-xm",
              "companyName": "厦门爱维达电子",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网售前岗明确要求】具备基本文案、技术方案文档编写与 PPT 演说基础"
            },
            {
              "companyId": "motic-electric-xm",
              "companyName": "麦克奥迪（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【售前支持底线】能规范编写技术规格参数表、产品选型说明与客户反馈纪要"
            },
            {
              "companyId": "eastasia-mach-xm",
              "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 核心职责】负责技术方案编写、招投标技术文档、竞品分析与培训课件整理"
            },
            {
              "companyId": "fourfaith-xm",
              "companyName": "厦门四信（四信数字科技）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【交付规范】编写规范的现场调试指导书、问题复现记录与售前方案配置表"
            },
            {
              "companyId": "wain-xm",
              "companyName": "厦门唯恩电气（WAIN）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【方案支持底线】规范整理客户技术需求清单、选型建议书与样品测试反馈"
            },
            {
              "companyId": "qunfeng-qz",
              "companyName": "福建群峰机械",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【知识沉淀加分】把零散维修经验整理为结构化故障排查手册与客户培训 PPT"
            },
            {
              "companyId": "xuji-xiamen",
              "companyName": "许继（厦门）智能电力设备",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【投标与支持核心】熟练编制标书技术响应表、产品选型方案与现场问题总结报告"
            }
          ]
        },
        {
          "name": "英语读写与技术交流",
          "category": "工程与软实力",
          "count": 15,
          "pct": 68,
          "mustCount": 3,
          "plusCount": 12,
          "companyEntries": [
            {
              "companyId": "kehua-data",
              "companyName": "科华数据",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】海外技术支持实习方向看重英语读写与口语"
            },
            {
              "companyId": "abb-xiamen",
              "companyName": "ABB（厦门工业中心）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】外企核心门槛：能顺畅阅读英文技术文档并撰写英文邮件"
            },
            {
              "companyId": "hithium",
              "companyName": "海辰储能",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】海外储能支持方向看重 CET-6 与英语听说读写"
            },
            {
              "companyId": "schneider-xiamen",
              "companyName": "施耐德电气（厦门）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】商业/技术支持类外企实习重视英文读写与基本口语交流"
            },
            {
              "companyId": "ttm-quanzhou",
              "companyName": "铁拓机械",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 拓展项】官网售后岗位涵盖海外“一带一路”市场支持，基础英文看图读手册加分"
            },
            {
              "companyId": "kinglong",
              "companyName": "金龙客车",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【海外售后核心加分】大金龙出口全球 150 余国，海外技术支持看重英语或西/法/俄等外语沟通"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【国际品牌支持加分】冠捷服务全球品牌客户，英文技术邮件与报告写作很加分"
            },
            {
              "companyId": "quangong-qz",
              "companyName": "福建泉工股份",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【海外市场加分】公司产品销往海外 120+ 国家和地区（含德国策尼特体系），懂英语调试沟通极具外派竞争优势"
            },
            {
              "companyId": "haiwell-xm",
              "companyName": "厦门海为科技（Haiwell）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【本地 JD 明确加分】海为产品远销海外十余国，招聘明确标注“具备较好英语能力者待遇从优”"
            },
            {
              "companyId": "huadian-xm",
              "companyName": "厦门华电开关",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 硬性要求】服务中心与海外业务岗面向全球五大洲项目，明确要求良好英语听说读写能力"
            },
            {
              "companyId": "hprt-xm",
              "companyName": "厦门汉印实业",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【全球化加分】汉印产品出口 100+ 国家，英文手册读写与海外技术对接需求持续存在"
            },
            {
              "companyId": "motic-electric-xm",
              "companyName": "麦克奥迪（厦门）电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【国际客户加分】公司长期配套国内外一线输配电巨头，英文技术文档读写能力突出者占优"
            },
            {
              "companyId": "wain-xm",
              "companyName": "厦门唯恩电气（WAIN）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【海外布局加分】公司在德、新、美、泰均设全资子公司，懂英文规格书很加分"
            },
            {
              "companyId": "qunfeng-qz",
              "companyName": "福建群峰机械",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【海外市场加分】产品销往全球 100+ 国家和地区，英语或小语种能力对海外技术支持极为加分"
            },
            {
              "companyId": "xuji-xiamen",
              "companyName": "许继（厦门）智能电力设备",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【国际业务加分】许继集团同步招收国际营销与国际商务支持，英文技术读写有助拓宽机会"
            }
          ]
        },
        {
          "name": "Modbus / CAN / RS485 通信",
          "category": "通信协议",
          "count": 9,
          "pct": 41,
          "mustCount": 1,
          "plusCount": 8,
          "companyEntries": [
            {
              "companyId": "kehua-data",
              "companyName": "科华数据",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】懂 RS485/Modbus/CAN 基本概念，上手后台监控调试更快"
            },
            {
              "companyId": "abb-xiamen",
              "companyName": "ABB（厦门工业中心）",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】数字化运营方向了解 Modbus/Profinet/IEC 61850 概念大加分"
            },
            {
              "companyId": "haiwell-xm",
              "companyName": "厦门海为科技（Haiwell）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【高频咨询点】工业现场咨询量最大的正是 PLC 与第三方变频器/仪表的串口及以太网通信"
            },
            {
              "companyId": "huadian-xm",
              "companyName": "厦门华电开关",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【智能配电加分】华电已推出配网自动化与 iEDS 智能专家诊断系统，了解工业通信更易跟进智能化项目"
            },
            {
              "companyId": "hprt-xm",
              "companyName": "厦门汉印实业",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【工业集成加分】工业打码机、商用衡器与产线自动化设备常通过 RS232/RS485/以太网与上位机/PLC 互联"
            },
            {
              "companyId": "dejishen-xm",
              "companyName": "德基申（厦门）电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【主站联调加分】DG-F100/DG-D200 均需与配电主站进行遥测/遥信/遥控通信配置与故障录波调阅"
            },
            {
              "companyId": "siert-xm",
              "companyName": "厦门航天思尔特",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算加分】了解串口/现场总线通信排查设备联机故障"
            },
            {
              "companyId": "evada-xm",
              "companyName": "厦门爱维达电子",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【微模块监控加分】懂 UPS 与数据中心监控常用的 RS485/Modbus 协议更易上手"
            },
            {
              "companyId": "fourfaith-xm",
              "companyName": "厦门四信（四信数字科技）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【核心业务底线】四信核心产品即工业数传 DTU、网关与电力终端，RS485/Modbus 及电力规约联调最关键"
            }
          ]
        },
        {
          "name": "中低压开关柜一次/二次回路与继保",
          "category": "基础理论",
          "count": 8,
          "pct": 36,
          "mustCount": 5,
          "plusCount": 3,
          "companyEntries": [
            {
              "companyId": "abb-xiamen",
              "companyName": "ABB（厦门工业中心）",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】理解开关柜一次/二次方案概念上手报价更快"
            },
            {
              "companyId": "schneider-xiamen",
              "companyName": "施耐德电气（厦门）",
              "level": "plus",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习加分】了解施耐德配电产品线或开关柜架构更易获青睐"
            },
            {
              "companyId": "huadian-xm",
              "companyName": "厦门华电开关",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【技术支持底线】系统掌握高低压开关柜与断路器技术原理才能准确回应客户选型与运行咨询"
            },
            {
              "companyId": "dejishen-xm",
              "companyName": "德基申（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【技术支持底座】只有理解配电自动化保护整定与一二次开关配合才能准确向客户讲解配置方案"
            },
            {
              "companyId": "minghan-xm",
              "companyName": "厦门明翰电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网售后/售前核心】熟悉电力系统一二次设备原理及 35kV 及以下继电保护基础"
            },
            {
              "companyId": "motic-electric-xm",
              "companyName": "麦克奥迪（厦门）电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【业务理解底线】熟悉开关柜及输配电设备额定电压、电流与短时耐受电流等核心参数"
            },
            {
              "companyId": "fourfaith-xm",
              "companyName": "厦门四信（四信数字科技）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【智慧电力子公司加分】了解配网 DTU/FTU 遥信遥测遥控与故障指示器在配电网中的作用极吃香"
            },
            {
              "companyId": "xuji-xiamen",
              "companyName": "许继（厦门）智能电力设备",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【技术支持核心】准确理解电网对开关设备的额定电压、开断电流、温升与保护配合指标"
            }
          ]
        },
        {
          "name": "低压配电与元器件选型",
          "category": "电气制图与选型",
          "count": 7,
          "pct": 32,
          "mustCount": 3,
          "plusCount": 4,
          "companyEntries": [
            {
              "companyId": "abb-xiamen",
              "companyName": "ABB（厦门工业中心）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】具备基础电气配电与开关元件认知"
            },
            {
              "companyId": "schneider-xiamen",
              "companyName": "施耐德电气（厦门）",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】具备扎实低/中压配电与电气设备基础概念"
            },
            {
              "companyId": "huadian-xm",
              "companyName": "厦门华电开关",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【售前支持加分】协助投标与报价阶段核对断路器额定参数、开断容量与配柜附件"
            },
            {
              "companyId": "dejishen-xm",
              "companyName": "德基申（厦门）电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【备件与方案加分】协助客户配置备品备件包与退市替代升级方案"
            },
            {
              "companyId": "motic-electric-xm",
              "companyName": "麦克奥迪（厦门）电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【配网方案加分】了解固体绝缘配网设备与常见开关元件参数匹配规律"
            },
            {
              "companyId": "wain-xm",
              "companyName": "厦门唯恩电气（WAIN）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【选型支持核心】能按电压电流、线径、IP 防护与电磁屏蔽工况准确推荐连接器型号"
            },
            {
              "companyId": "xuji-xiamen",
              "companyName": "许继（厦门）智能电力设备",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【报价选型加分】熟悉开关柜及配套综保、互感器、避雷器等选型配套逻辑"
            }
          ]
        },
        {
          "name": "质量工具与 8D/RCA 分析",
          "category": "工程与软实力",
          "count": 5,
          "pct": 23,
          "mustCount": 1,
          "plusCount": 4,
          "companyEntries": [
            {
              "companyId": "kinglong",
              "companyName": "金龙客车",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【公开 JD 职责加分】推动重大批量质量问题根因闭环与整改效果跟踪"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【CQE 核心加分】面向品牌客户输出规范 8D 改善报告（5Why 根因分析）"
            },
            {
              "companyId": "hprt-xm",
              "companyName": "厦门汉印实业",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【公开职责核实】汉印售后技术支持与品质对接岗明确要求协助输出客诉 8D 根因分析报告"
            },
            {
              "companyId": "dejishen-xm",
              "companyName": "德基申（厦门）电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【客诉闭环加分】协助对返修开关或终端开展根因分析并推动产线改进"
            },
            {
              "companyId": "eastasia-mach-xm",
              "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 要求】明文要求熟悉质量管理与质量保证体系，便于跟进客户端问题闭环"
            }
          ]
        },
        {
          "name": "主流 PLC 编程（西门子/三菱等）",
          "category": "PLC与自动化",
          "count": 5,
          "pct": 23,
          "mustCount": 1,
          "plusCount": 4,
          "companyEntries": [
            {
              "companyId": "nflg",
              "companyName": "南方路机",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】会看 PLC 在线状态监控排查信号断点"
            },
            {
              "companyId": "ttm-quanzhou",
              "companyName": "铁拓机械",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】会通过 PLC 在线监控与 HMI 报警记录定位控制逻辑卡点"
            },
            {
              "companyId": "quangong-qz",
              "companyName": "福建泉工股份",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【售后排故加分】能联机查看博途监控变量或配合远程运维平台快速定位程序报警原因"
            },
            {
              "companyId": "haiwell-xm",
              "companyName": "厦门海为科技（Haiwell）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【核心职责底线】理解 PLC 梯形图、定时器/计数器/PID 及指令逻辑才能帮客户快速排错"
            },
            {
              "companyId": "siert-xm",
              "companyName": "厦门航天思尔特",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【校招折算加分】能在线监控 PLC 信号状态可显著缩短排故时间"
            }
          ]
        },
        {
          "name": "示波器与万用表实操",
          "category": "仪器测试",
          "count": 5,
          "pct": 23,
          "mustCount": 0,
          "plusCount": 5,
          "companyEntries": [
            {
              "companyId": "kinglong",
              "companyName": "金龙客车",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【一线排故加分】熟练用万用表/诊断仪现场排查短路、虚接与绝缘报警"
            },
            {
              "companyId": "tpv-xiamen",
              "companyName": "冠捷显示科技（厦门）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【故障复现加分】实验室检测客退不良主板与电源需熟练使用万用表与示波器"
            },
            {
              "companyId": "minghan-xm",
              "companyName": "厦门明翰电气",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【现场试验加分】熟悉万用表、继保测试仪等常用电力检测仪表使用"
            },
            {
              "companyId": "evada-xm",
              "companyName": "厦门爱维达电子",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【现场调试加分】会用万用表核对现场输入输出电压、相序与接地"
            },
            {
              "companyId": "fourfaith-xm",
              "companyName": "厦门四信（四信数字科技）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【硬件初查加分】实验室复现客户退返终端供电/接口问题时需用万用表与示波器辅助查验"
            }
          ]
        },
        {
          "name": "变频器与电机调试",
          "category": "PLC与自动化",
          "count": 4,
          "pct": 18,
          "mustCount": 1,
          "plusCount": 3,
          "companyEntries": [
            {
              "companyId": "nflg",
              "companyName": "南方路机",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】了解电机过载与变频器常见故障码含义"
            },
            {
              "companyId": "ttm-quanzhou",
              "companyName": "铁拓机械",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】了解现场电机过载保护与变频器报障复位流程"
            },
            {
              "companyId": "quangong-qz",
              "companyName": "福建泉工股份",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【现场调试加分】熟悉现场电网波动下变频器报警复位与电机参数核对"
            },
            {
              "companyId": "eastasia-mach-xm",
              "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【售后/选型底座】理解空压机功率匹配、变频节能核算与常见变频报警代码含义"
            }
          ]
        },
        {
          "name": "电路与模数电基础",
          "category": "基础理论",
          "count": 3,
          "pct": 14,
          "mustCount": 2,
          "plusCount": 1,
          "companyEntries": [
            {
              "companyId": "hprt-xm",
              "companyName": "厦门汉印实业",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【工科底座】具备基础电路知识有助于理解硬件工程师给出的根因定位结论"
            },
            {
              "companyId": "minghan-xm",
              "companyName": "厦门明翰电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【电力系统底线】掌握三相交流电路、功率因数与保护整定基本计算逻辑"
            },
            {
              "companyId": "evada-xm",
              "companyName": "厦门爱维达电子",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网校招明确要求】本科电气/电子专业，熟悉模拟与数字电路基础原理"
            }
          ]
        },
        {
          "name": "储能系统架构（BMS / PCS / EMS）",
          "category": "基础理论",
          "count": 2,
          "pct": 9,
          "mustCount": 1,
          "plusCount": 1,
          "companyEntries": [
            {
              "companyId": "hithium",
              "companyName": "海辰储能",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【实习底线】理解储能系统里电池簇、BMS、PCS、EMS 各自干什么"
            },
            {
              "companyId": "evada-xm",
              "companyName": "厦门爱维达电子",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【方案拓展加分】了解光储一体机及数据中心备电整体架构"
            }
          ]
        },
        {
          "name": "电力电子拓扑（整流/斩波/逆变）",
          "category": "基础理论",
          "count": 2,
          "pct": 9,
          "mustCount": 1,
          "plusCount": 1,
          "companyEntries": [
            {
              "companyId": "kehua-data",
              "companyName": "科华数据",
              "level": "must",
              "jdSourceType": "real-intern-jd",
              "detail": "【实习底线】能用通俗语言讲清 UPS、逆变器、储能变流器是怎么工作的"
            },
            {
              "companyId": "evada-xm",
              "companyName": "厦门爱维达电子",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【技术支持加分】懂在线式双变换 UPS 与逆变器基本原理更能讲透技术方案"
            }
          ]
        },
        {
          "name": "机械识图与气动液压基础",
          "category": "产线设备运维",
          "count": 2,
          "pct": 9,
          "mustCount": 0,
          "plusCount": 2,
          "companyEntries": [
            {
              "companyId": "ttm-quanzhou",
              "companyName": "铁拓机械",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【实习加分】售后岗位属机电综合服务，懂气路阀件与机械传动更易上手"
            },
            {
              "companyId": "quangong-qz",
              "companyName": "福建泉工股份",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【官网管培要求】官网明确培训内容兼顾机械安装、液压执行与电气调试"
            }
          ]
        },
        {
          "name": "AutoCAD / EPLAN 电气制图",
          "category": "电气制图与选型",
          "count": 1,
          "pct": 5,
          "mustCount": 1,
          "plusCount": 0,
          "companyEntries": [
            {
              "companyId": "minghan-xm",
              "companyName": "厦门明翰电气",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【官网售前岗明确要求】熟练掌握 Office 办公软件及 CAD 查看与修改配电方案图"
            }
          ]
        },
        {
          "name": "HMI 触摸屏与组态软件",
          "category": "PLC与自动化",
          "count": 1,
          "pct": 5,
          "mustCount": 1,
          "plusCount": 0,
          "companyEntries": [
            {
              "companyId": "haiwell-xm",
              "companyName": "厦门海为科技（Haiwell）",
              "level": "must",
              "jdSourceType": "campus-ref",
              "detail": "【核心职责底线】掌握海为或通用 HMI/SCADA 组态软件界面与云端远程配置逻辑"
            }
          ]
        },
        {
          "name": "SolidWorks 机械识图基础",
          "category": "电气制图与选型",
          "count": 1,
          "pct": 5,
          "mustCount": 0,
          "plusCount": 1,
          "companyEntries": [
            {
              "companyId": "eastasia-mach-xm",
              "companyName": "鼎熔岩科技（原东亚机械 / 捷豹空压机）",
              "level": "plus",
              "jdSourceType": "campus-ref",
              "detail": "【官网 JD 要求】官网售前应用工程师要求熟悉工程制图与三维设计软件识图"
            }
          ]
        }
      ],
      "travelCounts": {
        "实习期以总部辅助为主，转正后高频出差": 1,
        "实习期基地学习为主，转正后高频全国/海外出差": 1,
        "实习期园区坐班为主": 1,
        "实习期基地支持为主，转正后高频国内/海外出差": 1,
        "实习期基地支持为主": 1,
        "实习期基地学习为主；转正后国内及海外项目高频出差": 1,
        "高出差风险（国内岗标注工作地点“全国范围”；海外岗需适应海外出差或驻外）": 1,
        "低至中等（以厦门基地为主，部分 CQE 岗位按客户需求偶有短期出差）": 1,
        "实习期以泉州台商区厂内培训跟岗为主；转正走售后管培路线则国内及海外出差频率高": 1,
        "极少出差（以集美总部远程热线、在线客服及内部样机复现为主）": 1,
        "厂内作业指导书与 PLM 跟踪期间在厦门办公；正式岗及现场指导阶段需适应短期国内外项目出差": 1,
        "业务与技术支持方向明确需适应国内或海外客户现场技术交流与出差": 1,
        "前期资料与返修检测跟踪在海沧基地，正式支持期需适应短时间、临时现场出差": 1,
        "实习期厂内支持为主，转正后售后岗高频出差": 1,
        "售前支持以厦门园区坐班为主；售后继保调试岗需适应经常出差": 1,
        "售前支持以厦门园区+短期出差为主；售后支持需接受外派与长期出差": 1,
        "实习期以翔安总部资料与技术支持为主；正式技术支持/销售工程师岗需适应国内客户出差": 1,
        "实习期以同安总部为主；正式售前应用/售后支持岗涉及经销商培训与客户现场短差": 1,
        "正式技术支持/售后实施岗出差频率高；暑期实习须在面试时明确限定在厦门总部跟岗": 1,
        "低至中等（实习期以翔安总部支持为主；正式销售工程师岗需适应区域出差）": 1,
        "正式售后/海外调试岗出差极多（含东南亚、中东、非洲等）；暑期实习须明确限定厂内": 1,
        "厂内投标与技术文件整理阶段立足厦门；工程技术支持与售后服务正式阶段需适应全国变电站/项目现场出差": 1
      },
      "shiftCounts": {
        "无倒班": 5,
        "无流水线倒班（跟项目现场工期与调试节奏弹性作息）": 1,
        "售后应急支持需配合客户车辆运营与服务站时间，存在外勤加班": 1,
        "标准五天八小时常白班（重大客户质量问题紧急响应时偶有加班）": 1,
        "厂内培训期正常作息；赴现场安装调试阶段随工地工期与设备交付节奏弹性工作": 1,
        "5 天 8 小时（8:30–17:15，官网公示技术支持含周六 8:30–17:15 值班轮值）": 1,
        "常规标准双休常白班（海内外现场服务支持期需按项目工期及跨时区沟通灵活调整）": 1,
        "常规白班，无生产产线两班倒（海外时区沟通或紧急客诉支持时需配合弹性响应）": 1,
        "常规白班（售后服务部实行 7×24 小时响应机制，紧急现场需求需按排班配合协调）": 1,
        "白班为主（现场服务视客户产线窗口安排）": 1,
        "常白班为主（现场试验视电网停电窗口安排）": 1,
        "五天八小时常白班（现场保电或交付视项目时间而定）": 1,
        "常规常白班工作制": 1,
        "常规白班工作制": 1,
        "总部技术支持常规白班（项目交付或客户紧急割接时需配合响应）": 1,
        "常规白班双休（配合客户拜访或展会节点弹性调整）": 1,
        "总部白班为主；客户现场交付与抢修期作息不规律": 1,
        "常规常白班（现场抢修或投运关键期需配合工程工期）": 1
      }
    }
  ]
};
