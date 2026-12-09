window.PORTFOLIO_DATA = {
  email: "mileshan13@gmail.com",
  vinylPosterAsset: "assets/dt-vinyl-poster-5pick.jpg",
  vinylCharAsset: "assets/ip-sit-dt-vinyl.png",
  zh: {
    siteTitle: "韩佳浩 · 个人互动插画书",
    brandName: "韩佳浩",
    brandSub: "MILES HAN",
    nav: {
      cover: "封面",
      learn: "学习",
      work: "实践",
      create: "构建",
      music: "热爱",
      back: "封底",
      resume: "简历",
      langToggle: "EN",
      soundOn: "声音：开",
      soundOff: "声音：关",
      prev: "上一页",
      next: "下一页",
      pageOf: (cur, total) => `第 ${cur} / ${total} 页`
    },
    cover: {
      eyebrow: "Welcome to my world.",
      headline: "你好，我是韩佳浩。",
      subline: "南京邮电大学工商管理 × AI 工作流构建者",
      roles: "学习者 · 实践者 · 探索者",
      hint: "点击房间里的我或桌面档案卡，翻开对应章节",
      hotspots: [
        {
          id: "learn",
          page: 1,
          tag: "LEARN · 学习",
          title: "学习与成长书架",
          desc: "南邮双一流工商管理 · 挑战杯省奖 · AI 与数据工具栈"
        },
        {
          id: "work",
          page: 2,
          tag: "WORK · 实践",
          title: "实战与运营档案袋",
          desc: "北辰青年最佳搭档 · 中兴推广全国前五 · ROG 校园众测"
        },
        {
          id: "create",
          page: 3,
          tag: "CREATE · 构建",
          title: "AI 项目与探索画廊",
          desc: "情报监测 Agent（1h→5m）· 挑战杯提效 87.5%"
        }
      ],
      deskCardLabel: "点击翻开实践档案",
      spotlights: [
        {
          id: "learn",
          page: 1,
          charImg: "assets/ip-learn.png",
          stickerImg: "assets/sticker-eureka.png",
          accent: "#e7a94e",
          kicker: "PROUD CHAPTER 01 · 学业与荣誉高光",
          headline: "从四川广安出发，在双一流南邮把商科与 AI 跑成复利。",
          quote: "“我不只拿奖，我更擅长把复杂问题拆成可落地的系统，让效率和结果自己说话。”",
          story: "带着家乡四川广安的踏实韧劲，我在南京邮电大学（双一流）系统打磨工商管理与统计学底座，同时在“挑战杯”新一代信息技术赛道拿下了省级三等奖——对接纯文科团队完成底层数据流重构，把 AI 推送命中率实测拉升 31%，单份长文本处理从 15 分钟极速压到 1.9 分钟。",
          trophies: [
            { num: "87.5%", label: "挑战杯单份处理提效" },
            { num: "+31%", label: "AI 推送实测命中率" },
            { num: "省三等奖", label: "中国国际大学生挑战杯" }
          ],
          goBtn: "展开完整学习书架 ↓",
          nextBtn: "认识下一位我 →"
        },
        {
          id: "work",
          page: 2,
          charImg: "assets/ip-signature.png",
          stickerImg: "assets/sticker-thumbsup.png",
          accent: "#5e7e59",
          kicker: "PROUD CHAPTER 02 · 实战与增长战绩",
          headline: "给一个目标，我就能把从引流到转化的闭环跑成全国前五。",
          quote: "“真正的底气不是喊口号，而是每一次落地都交出经得起检验的真实数字。”",
          story: "在中兴捧月全球精英挑战赛校内推广中，我用一个月打通线下高频设摊到社群答疑组队的完整链路，沉淀 700+ 官方群成员、促成 600+ 人参赛，以 85%+ 转化率冲进全国前五；在北辰青年 AI 实习摘得“最佳搭档奖”，并独立统筹华硕 ROG 南京校区 40 人 40 套作品的众测闭环。",
          trophies: [
            { num: "全国前五", label: "中兴校内推广战绩" },
            { num: "85%+", label: "700+ 社群报名转化率" },
            { num: "最佳搭档", label: "北辰青年 AI 实战荣誉" }
          ],
          goBtn: "翻开完整实践档案袋 ↓",
          nextBtn: "认识下一位我 →"
        },
        {
          id: "create",
          page: 3,
          charImg: "assets/ip-explore.png",
          stickerImg: "assets/sticker-peace.png",
          accent: "#d9436b",
          kicker: "PROUD CHAPTER 03 · AI 构建者宣言",
          headline: "用 Agentic Workflow，把一小时的重复劳动压缩成五分钟。",
          quote: "“当别人还在手动检索资讯、套模板简历时，我已经用 AI 为自己造出了一套自动化引擎。”",
          story: "我熟练驾驭 Codex、Claude Code 与 DeepSeek Harness，独立搭建了“自动化行业情报监测与推送系统”——Python 抓取 + 大模型去重打分 + 飞书每日晨报自动触达，把日常情报搜集从 1 小时压缩到 5 分钟；眼前这座拥有专属三皮肤 IP 的个人网站，也是我用 Vibe Coding 亲手打磨的数字名片。",
          trophies: [
            { num: "12×", label: "情报搜集提效（1h→5m）" },
            { num: "3 套皮肤", label: "原创小毛寸个人 IP 资产" },
            { num: "4 项实战", label: "AI 工作流全链路落地" }
          ],
          goBtn: "进入完整 AI 构建画廊 ↓",
          nextBtn: "回到第一位我 →"
        }
      ]
    },
    learn: {
      eyebrow: "Learning archive",
      title: "学习与成长书架",
      hint: "点击任意一本精装书脊，抽出翻阅详细档案",
      sceneCaption: "学习态 · 灰绿卫衣 + 颈挂耳机 + 红笔",
      books: [
        {
          id: "edu",
          color: "purple",
          spine: "教育背景",
          tag: "2024.09 – 2028.06",
          heading: "南京邮电大学（双一流）",
          subtitle: "管理学院 · 工商管理 · 本科",
          highlights: [
            "系统修读现代商科管理与定量分析基础，构建“商业洞察 + 数据分析”双重视角。",
            "核心课程：市场营销、组织行为学、管理学基础、消费者行为学、统计学。"
          ],
          pills: ["双一流高校", "市场营销", "组织行为学", "消费者行为学", "统计学"]
        },
        {
          id: "award",
          color: "brick",
          spine: "挑战杯省奖",
          tag: "2026.06 · 省级三等奖",
          heading: "中国国际大学生“挑战杯”大赛",
          subtitle: "新一代信息技术赛道 · 核心数据流与需求转化",
          highlights: [
            "跨部门需求转化：对接纯文科团队，将模糊业务诉求清晰梳理为可执行的数据逻辑与处理流程。",
            "数据结构化与匹配优化：将原始文本资料与错题记录数据化，使 AI 参考内容推送命中率实测提升 31%。",
            "提效降本落地：优化后台计算与流转路径，将单份作业智能处理耗时由 15 分钟压缩至 1.9 分钟（效率提升 87.5%）。"
          ],
          pills: ["命中率 +31%", "耗时 15m → 1.9m", "提效 87.5%", "跨学科协同"]
        },
        {
          id: "skills",
          color: "indigo",
          spine: "AI 与数据栈",
          tag: "AI & Productivity Engineering",
          heading: "AI 生产力工程与数据分析",
          subtitle: "精通前沿大模型开发流，敏捷构建 Agentic Workflow",
          highlights: [
            "Vibe Coding 与智能体工程：精通 Codex、Claude Code、DeepSeek Harness，擅长高级 Prompt Engineering 与 Agentic Workflow 搭建。",
            "数据与研究工具：掌握 Python 自动化脚本开发，以及 SPSS、Amos 等定量统计与结构方程建模工具。"
          ],
          pills: ["Codex · 精通", "Claude Code · 精通", "DeepSeek Harness", "Python · 掌握", "SPSS · 掌握", "Amos · 掌握"]
        },
        {
          id: "certs",
          color: "cream",
          spine: "资格与认证",
          tag: "Certificates & Honors",
          heading: "资格证书与实践荣誉",
          subtitle: "语言、计算机基础与实战认证",
          highlights: [
            "全国大学英语六级（CET-6），具备流畅的英文资料检索与文档阅读能力。",
            "全国计算机二级证书、普通话二级乙等。",
            "北辰青年《AI 线上实习实践证书》及小组评比“最佳搭档奖”。"
          ],
          pills: ["英语六级 CET-6", "计算机二级", "普通话二乙", "AI 实习实践证书", "最佳搭档奖"]
        }
      ]
    },
    work: {
      eyebrow: "Practice archive",
      title: "实践与运营档案袋",
      hint: "切换上方彩色索引标签，查阅三段实战经历与量化成果",
      sceneCaption: "招牌态 · 黑色竹叶新中式立领盘扣",
      handledLabel: "主要工作",
      impactLabel: "量化成果与成长",
      tabs: [
        {
          id: "beichen",
          tabName: "北辰青年",
          color: "sage",
          org: "北辰青年",
          role: "数据整理 · AI 线上实习项目",
          period: "2026.09 – 2026.10",
          flow: ["AI 专题研学", "上游信息爬取", "结构化素材库", "WorkBuddy 工作流"],
          handled: [
            "系统完成 4 次 AI 专题课程学习并按期交付 4 项实战任务，聚焦 AI 工具在内容与协作场景的落地。",
            "基于 WorkBuddy 搭建 AI 自动化工作流，梳理任务节点与信息流转链路，提升团队日常产出效率。",
            "主导上游信息爬取、筛选与结构化整理，将零散资料沉淀为清晰可用的团队素材库。"
          ],
          impact: [
            "全部 4 项实战工作任务按期高质量交付，显著缩短团队信息整理与方案筹备周期。",
            "凭借高效执行力与跨成员协同配合，在小组评比中荣获“最佳搭档奖”，并获颁《AI 线上实习实践证书》。"
          ],
          metrics: ["4 项实战全交付", "最佳搭档奖", "WorkBuddy 工作流"]
        },
        {
          id: "zte",
          tabName: "中兴“兴人类”",
          color: "slate",
          org: "中兴“兴人类”职业发展协会",
          role: "宣传社员 · 中兴捧月全球精英挑战赛校内推广",
          period: "2026.03 至今",
          flow: ["高频路线设摊", "周边抽奖吸睛", "官方群答疑组队", "报名高效转化"],
          handled: [
            "针对前期常规通知触达有限的痛点，结合学生高频出行路线在食堂门口及主干道持续设摊布展。",
            "以报名赠中兴定制周边、现场抽奖及校招亮点讲解吸引驻足，精准触达目标专业学生。",
            "引导意向同学统一进入官方 QQ 群，持续开展答疑与自由组队撮合，打通“线下引流→社群留存→报名转化”完整链路。"
          ],
          impact: [
            "1 个月内累计沉淀赛事官方 QQ 群超 700 人，最终促成超 600 人成功报名参赛。",
            "进群到报名转化率高达 85%+，所在高校推广数据位列全国前五。"
          ],
          metrics: ["700+ 社群沉淀", "600+ 报名参赛", "转化率 >85%", "全国前五"]
        },
        {
          id: "rog",
          tabName: "华硕 ROG 众测",
          color: "sand",
          org: "ACM 华硕 ROG 鼠标校园众测活动",
          role: "南京团队负责人",
          period: "2026.04 – 2026.05",
          flow: ["6 只设备分发", "40 人组织体验", "三类作品回收", "NPS 口碑调研"],
          handled: [
            "主导为期一个月的 ROG 龙鳞鼠标校园众测项目，统筹南京校区 6 只设备的流转分发与体验排期。",
            "组织并协调 40 名高校体验官，跟进朋友圈、图文、视频三类真实体验内容产出。",
            "系统整理高校用户真实试用反馈，协助品牌方完成校园 NPS 口碑调研与品牌种草传播。"
          ],
          impact: [
            "校区累计高质量回收 40 套多形态体验作品，实现设备零损耗与 100% 反馈闭环。",
            "在真实校园品牌实战中锤炼项目统筹、跨人协调与口碑运营思维。"
          ],
          metrics: ["40 人深度参与", "40 套体验作品", "校园 NPS 调研"]
        }
      ]
    },
    create: {
      eyebrow: "Building archive",
      title: "AI 构建与探索画廊",
      hint: "点击任意项目卡片，查看完整背景、架构设计与实测结果",
      sceneCaption: "探索态 · 黑色渔夫帽 + 红黑格纹衬衫",
      summaryStats: [
        { value: "87.5%", label: "作业处理提效" },
        { value: "1h → 5m", label: "每日情报搜集" },
        { value: "TOP 5", label: "中兴推广全国排名" }
      ],
      openDetail: "查看项目拆解 ↗",
      projects: [
        {
          id: "intel-agent",
          badge: "独立开发 · AI Agent",
          period: "2026.03 至今",
          theme: "jade",
          title: "自动化行业情报监测与推送系统",
          metric: "1 小时 → 5 分钟",
          brief: "Python 爬虫 + LLM/News API 结构化清洗与关联度打分 + Cron 定时向飞书推送《行业晨报》。",
          problem: "战略与行业分析中，人工跨平台检索海量财经与竞品动态耗时极长且容易遗漏关键信号。",
          solution: [
            "用 Python 编写轻量级抓取脚本，定向采集主流财经媒体与指定竞品动态，并接入 News API 扩展信源。",
            "接入大模型 API，设计结构化 Prompt 自动完成跨源去重、核心观点提炼与“业务关联度”量化打分。",
            "配置 Cron 定时调度，每天按时将筛选后的《行业晨报》自动推送到飞书终端。"
          ],
          result: "打通从“数据源抓取”到“终端按时触达”的完整自动化闭环，将单人日常情报搜集耗时由 1 小时压缩至 5 分钟（效率提升 12 倍）。",
          tags: ["Python", "LLM API", "News API", "Prompt Engineering", "Cron", "飞书推送"]
        },
        {
          id: "challenge-cup",
          badge: "挑战杯 · 省级三等奖",
          period: "2026.06",
          theme: "crimson",
          title: "AI 智能作业处理与参考推送引擎",
          metric: "命中率 +31% · 提效 87.5%",
          brief: "对接纯文科团队需求转译，重构错题与文本底层数据流，让长文本处理从 15 分钟降至 1.9 分钟。",
          problem: "纯文科业务团队有清晰的场景构想但难以转译成工程逻辑；原系统长文本处理耗时长达 15 分钟且参考推送不够精准。",
          solution: [
            "承担跨部门需求桥梁，把模糊业务诉求拆解为系统可执行的数据结构与处理管线。",
            "将非结构化文本资料与历史错题记录进行数据化建模，构建精准匹配推荐的底层数据流。",
            "优化后台计算逻辑与流转路径，消除长文本处理瓶颈。"
          ],
          result: "AI 自动推送参考内容的命中率实测提升 31%；单份作业智能处理时间由 15 分钟极速压缩至 1.9 分钟（提效 87.5%），并获“挑战杯”省级三等奖。",
          tags: ["数据流架构", "需求转译", "AI 推荐匹配", "性能优化"]
        },
        {
          id: "workbuddy-flow",
          badge: "北辰青年 · 最佳搭档奖",
          period: "2026.09 – 2026.10",
          theme: "indigo",
          title: "WorkBuddy 团队 AI 协作自动化工作流",
          metric: "4 项实战全交付",
          brief: "基于 WorkBuddy 串联信息爬取、筛选清洗与内容产出节点，形成可复用的团队素材中台。",
          problem: "线上协作团队成员分工分散，上游资料搜集零散，重复整理耗时导致内容产出节奏受阻。",
          solution: [
            "基于 WorkBuddy 梳理团队任务节点与信息流转链路，明确输入输出标准。",
            "主导上游信息爬取、去噪筛选与结构化归档，输出即取即用的清晰素材库。",
            "协同跨成员推进 4 项实战交付，持续迭代提示词与流程模板。"
          ],
          result: "按期高质量交付全部 4 项实战任务，显著提升小组内容产出效率，获评“最佳搭档奖”及《AI 线上实习实践证书》。",
          tags: ["WorkBuddy", "Agentic Workflow", "信息结构化", "团队协作"]
        },
        {
          id: "storybook-site",
          badge: "Vibe Coding · 个人站",
          period: "2026.12",
          theme: "amber",
          title: "「韩佳浩」互动插画书个人履历站",
          metric: "一头三皮肤 · 6 页",
          brief: "以“不同身份的我”为叙事主线，结合专属 Q 版手绘水彩 IP 与实体书翻页交互打造的个人网站。",
          problem: "传统黑白文字简历难以立体呈现商科背景、运营执行力与 AI 工程实践的复合个性。",
          solution: [
            "先沉淀固定人物 IP 资产（小毛寸一头三皮肤 + 角色锁定词 + 表情包），保证全站视觉高度统一。",
            "采用立体书架、彩色工作档案袋、作品画廊与深酒红封底四种视觉隐喻，分别承载学习、实践、构建与建联。",
            "内置中英双语切换、克制 Web Audio 拟物翻页音效、电脑双开与手机纵排双端适配。"
          ],
          result: "将静态一页纸简历升级为可翻阅、可互动、令人过目不忘的个人品牌数字名片。",
          tags: ["Vibe Coding", "IP 视觉资产", "中英双语", "交互设计"]
        }
      ]
    },
    vinyl: {
      eyebrow: "DT VINYL CORNER · 陶喆黑胶角",
      title: "DT 黑胶角",
      hint: "悬停或点击海报中的 5 张专辑封面，抽出实体黑胶查看年份与精选曲目（再次点击可收回）",
      posterAlt: "韩佳浩大字坐地与 5 张陶喆实体黑胶专辑海报",
      ariaOrbit: "陶喆 5 张精选实体黑胶专辑",
      drawnBadge: "已抽出黑胶",
      previewBadge: "悬停预览",
      tracksLabel: "精选曲目",
      retractBtn: "收回黑胶",
      idleBadge: "FIVE PICKS · 1997–2005",
      idleTitle: "挑出来摆在身边的 5 张陶喆",
      idleDesc: "点击或悬停海报里的任意一张专辑封面，即可抽出实体黑胶，查看发行年份与精选曲目；再次点击即可收回。",
      idleTip: "支持 5 张专辑逐张抽碟 · 复用全站轻音效开关",
      albums: [
        {
          id: "dt-01",
          shortTitle: "陶喆",
          img: "assets/albums/dt-01.jpg",
          year: "1997",
          releaseDate: "1997.12.06",
          type: "首张同名录音室专辑",
          title: "陶喆 David Tao",
          accent: "#2d5ca8",
          note: "1997 年 12 月发行，第 9 届金曲奖最佳新人奖与最佳唱片制作人奖作品。",
          tracks: ["飞机场的10:30", "爱，很简单", "沙滩", "流沙", "望春风"],
          slot: { left: 36.625, top: 3.646, width: 26.708, height: 22.188, dir: "right", tilt: -3 }
        },
        {
          id: "dt-02",
          shortTitle: "I'm OK",
          img: "assets/albums/dt-02.jpg",
          year: "1999",
          releaseDate: "1999.12.10",
          type: "第二张录音室专辑",
          title: "I'm OK",
          accent: "#d6a61e",
          note: "1999 年 12 月发行，融合 R&B、摇滚与民谣色彩，获第 11 届金曲奖最佳唱片制作人奖。",
          tracks: ["找自己", "小镇姑娘", "普通朋友", "天天", "夜来香"],
          slot: { left: 2.917, top: 17.708, width: 26.958, height: 22.812, dir: "right", tilt: 4 }
        },
        {
          id: "dt-04",
          shortTitle: "黑色柳丁",
          img: "assets/albums/dt-04.jpg",
          year: "2002",
          releaseDate: "2002.08.09",
          type: "第三张录音室专辑",
          title: "黑色柳丁 Black Tangerine",
          accent: "#d97719",
          note: "2002 年 8 月发行，结合摇滚张力与抒情旋律的第三张个人录音室专辑。",
          tracks: ["黑色柳丁", "Melody", "月亮代表谁的心", "讨厌红楼梦", "二十二"],
          slot: { left: 70.125, top: 17.708, width: 26.958, height: 22.812, dir: "left", tilt: -4 }
        },
        {
          id: "dt-06",
          shortTitle: "Soul Power",
          img: "assets/albums/dt-06.jpg",
          year: "2003",
          releaseDate: "2003.12.20",
          type: "现场原音专辑（2CD）",
          title: "Soul Power 现场原音专辑",
          accent: "#9e7442",
          note: "2003 年 12 月发行，收录同年 8 月香港红磡体育馆 Soul Power 巡回演唱会实况。",
          tracks: ["找自己 (Live)", "飞机场的10:30 (Live)", "寂寞的季节 (Live)", "普通朋友 (Live)", "爱，很简单 (Live)"],
          slot: { left: 71.792, top: 55.208, width: 26.958, height: 22.812, dir: "left", tilt: 4 }
        },
        {
          id: "dt-07",
          shortTitle: "太平盛世",
          img: "assets/albums/dt-07.jpg",
          year: "2005",
          releaseDate: "2005.01.21",
          type: "第四张录音室专辑",
          title: "太平盛世 The Great Leap",
          accent: "#b8442a",
          note: "2005 年 1 月发行，荣获第 17 届金曲奖最佳国语流行音乐演唱唱片奖。",
          tracks: ["就是爱你", "爱我还是他", "Susan说", "孙子兵法", "鬼"],
          slot: { left: 1.25, top: 55.208, width: 26.958, height: 22.812, dir: "right", tilt: -4 }
        }
      ]
    },
    passion: {
      kicker: "PASSION & TASTE · 热爱与生活",
      ariaPage: "热爱与生活",
      ariaTabs: "热爱与生活书签切换",
      tabs: [
        { id: "vinyl", label: "DT 黑胶角", count: "5" },
        { id: "cinema", label: "影视品味角", count: "7" }
      ],
      cinema: {
        eyebrow: "FILM & TV SHELF · 影视品味角",
        title: "影视品味角",
        hint: "胶片海报带自动滚动放映，悬停暂停或轻点封面翻阅右侧观影手账",
        ariaFilters: "影视作品分类筛选",
        ariaList: "影视品味角海报放映带",
        ariaDots: "快捷直选作品",
        noteLabel: "观影手账",
        prevBtn: "上一部",
        nextBtn: "下一部",
        pauseReel: "暂停",
        playReel: "播放",
        staticReel: "单部展示",
        filters: [
          { id: "all", label: "全部" },
          { id: "film", label: "电影" },
          { id: "uk", label: "英剧" },
          { id: "us", label: "美剧" }
        ],
        categoryLabels: {
          film: "电影",
          uk: "英剧",
          us: "美剧"
        },
        items: [
          {
            id: "yes-minister",
            category: "uk",
            poster: "assets/cinema/uk-01-yes-minister.jpg",
            year: "1980–1988",
            titlePrimary: "是，大臣 / 是，首相",
            titleSecondary: "Yes Minister / Yes, Prime Minister",
            formatMeta: "BBC · 5 季共 38 集",
            creatorRole: "主创",
            creator: "安东尼·杰伊 & 乔纳森·林恩",
            origin: "英国",
            accent: "#2f5349",
            ticketCode: "UK-01",
            review: "BBC 政治讽刺喜剧的殿堂级双部曲。吉姆·哈克与汉弗莱爵士在白厅走廊里的每一次机锋过招，都以严密到近乎荒诞的官僚辞令与冷幽默，把组织博弈与人性弱点解剖得酣畅淋漓。",
            tags: ["政治讽刺", "冷幽默", "英式机锋"]
          },
          {
            id: "big-bang-theory",
            category: "us",
            poster: "assets/cinema/us-02-tbbt.jpg",
            year: "2007–2019",
            titlePrimary: "生活大爆炸",
            titleSecondary: "The Big Bang Theory",
            formatMeta: "CBS · 12 季共 279 集",
            creatorRole: "主创",
            creator: "查克·罗瑞 & 比尔·普拉迪",
            origin: "美国",
            accent: "#c46c2b",
            ticketCode: "US-02",
            review: "跨越十二季的经典情景喜剧，把加州理工的硬核极客日常揉进 4A/4B 公寓的沙发烟火里。笑点密集却底色温柔，见证一群性格迥异的怪咖彼此兜底、共同长大。",
            tags: ["情景喜剧", "极客日常", "长情陪伴"]
          },
          {
            id: "fresh-off-the-boat",
            category: "us",
            poster: "assets/cinema/us-03-fotb.jpg",
            year: "2015–2020",
            titlePrimary: "初来乍到",
            titleSecondary: "Fresh Off the Boat",
            formatMeta: "ABC · 6 季共 116 集",
            creatorRole: "主创",
            creator: "纳纳奇卡·可汗（改编自黄颐铭回忆录）",
            origin: "美国",
            accent: "#2c6a98",
            ticketCode: "US-03",
            review: "聚焦 90 年代奥兰多华裔移民家庭的轻快喜剧。在嘻哈磁带、牛排馆生意与中西文化碰撞之间，它用鲜活机智的家庭群像拍出了跨文化适应里的笑声与底气。",
            tags: ["华裔家庭", "90s 复古", "轻松治愈"]
          },
          {
            id: "great-gatsby",
            category: "film",
            poster: "assets/cinema/fm-04-gatsby.jpg",
            year: "2013",
            titlePrimary: "了不起的盖茨比",
            titleSecondary: "The Great Gatsby",
            formatMeta: "142 分钟 · 剧情 / 爱情",
            creatorRole: "导演",
            creator: "巴兹·鲁赫曼",
            origin: "澳大利亚 / 美国",
            accent: "#b58932",
            ticketCode: "FM-04",
            review: "爵士时代的盛大烟花与盛极而衰的幻梦。巴兹·鲁赫曼以繁复华丽的装饰艺术美学与现代配乐，将盖茨比望向海湾尽头那一抹绿光的执念放大得炫目又令人唏嘘。",
            tags: ["爵士时代", "华丽美学", "绿光执念"]
          },
          {
            id: "modern-times",
            category: "film",
            poster: "assets/cinema/fm-05-modern-times.jpg",
            year: "1936",
            titlePrimary: "摩登时代",
            titleSecondary: "Modern Times",
            formatMeta: "87 分钟 · 喜剧 / 影史经典",
            creatorRole: "导演",
            creator: "查理·卓别林",
            origin: "美国",
            accent: "#4e525c",
            ticketCode: "FM-05",
            review: "工业齿轮咬合间依然保持尊严与浪漫的默片余晖。卓别林用精准到毫秒的肢体喜剧讽刺流水线异化，又以一贯的温柔为大时代里的小人物留住向前的微光。",
            tags: ["影史经典", "荒诞喜剧", "人文微光"]
          },
          {
            id: "dear-you",
            category: "film",
            poster: "assets/cinema/fm-06-dear-you.jpg",
            year: "2026",
            titlePrimary: "给阿嬷的情书",
            titleSecondary: "Dear You",
            formatMeta: "118 分钟 · 潮汕方言 / 侨批题材",
            creatorRole: "导演 / 编剧",
            creator: "蓝鸿春",
            origin: "中国大陆",
            accent: "#a8473e",
            ticketCode: "FM-06",
            review: "以世界记忆遗产「侨批」为线、潮汕乡音为底的克制深情之作。一封封跨越重洋的泛黄银信，写尽两代人与异乡人的信义、牵挂与漫长守望，质朴而极具后劲。",
            tags: ["潮汕侨批", "方言温情", "跨海守望"]
          },
          {
            id: "shawshank-redemption",
            category: "film",
            poster: "assets/cinema/fm-07-shawshank.jpg",
            year: "1994",
            titlePrimary: "肖申克的救赎",
            titleSecondary: "The Shawshank Redemption",
            formatMeta: "142 分钟 · 剧情 / 犯罪",
            creatorRole: "导演 / 编剧",
            creator: "弗兰克·德拉邦特",
            origin: "美国",
            accent: "#335c81",
            ticketCode: "FM-07",
            review: "关于耐心、自由与尊严的永恒寓言。高墙之内二十年的沉静筹谋，与大雨中张开双臂的瞬间彼此呼应——「希望是件好东西，也许是世间最好的东西」。",
            tags: ["希望与自由", "时间复利", "影史高分"]
          }
        ]
      }
    },
    back: {
      eyebrow: "BACK COVER · 封底",
      title: "下一章，一起写吗？",
      handTitle: true,
      desc: "我热衷于把商科洞察、校园增长实战与 AI Agentic Workflow 结合落地。无论是实习机会、AI 项目共创，还是有趣的产品想法，都很期待和你聊聊。",
      italicLine: "Maybe we can write the next chapter together.",
      emailBtn: "发邮件给韩佳浩",
      copyBtn: "复制邮箱",
      copied: "已复制邮箱 ✓",
      resumeBtn: "阅读精选简历",
      privacyNote: "为保护隐私，公网版本仅展示邮箱；如需电话或微信欢迎邮件联系。"
    },
    modals: {
      problem: "面对的痛点",
      solution: "架构与做法",
      result: "实测结果",
      close: "关闭",
      resumeTitle: "韩佳浩 · 个人简历（公开脱敏版）",
      printResume: "打印 / 另存 PDF",
      resumePrivacy: "公开脱敏版仅展示邮箱 mileshan13@gmail.com，手机号与微信号已隐藏。"
    }
  },
  en: {
    siteTitle: "Miles Han · Interactive Personal Book",
    brandName: "Miles Han",
    brandSub: "韩佳浩",
    nav: {
      cover: "Cover",
      learn: "LEARN",
      work: "WORK",
      create: "CREATE",
      music: "TASTE",
      back: "Back",
      resume: "Resume",
      langToggle: "中文",
      soundOn: "Sound on",
      soundOff: "Sound off",
      prev: "Previous",
      next: "Next",
      pageOf: (cur, total) => `PAGE ${cur} OF ${total}`
    },
    cover: {
      eyebrow: "Welcome to my world.",
      headline: "Hi, I'm Miles Han.",
      subline: "Business Administration @ NJUPT × AI Workflow Builder",
      roles: "Learner · Builder · Explorer",
      hint: "Click any version of me or the desk card to flip straight to that chapter",
      hotspots: [
        {
          id: "learn",
          page: 1,
          tag: "LEARN",
          title: "Learning Archive",
          desc: "NJUPT Business Admin · Challenge Cup Award · AI & Data Stack"
        },
        {
          id: "work",
          page: 2,
          tag: "WORK",
          title: "Practice Archive",
          desc: "Beichen Youth AI Intern · ZTE Top-5 Campus Growth · ASUS ROG"
        },
        {
          id: "create",
          page: 3,
          tag: "CREATE",
          title: "Building Archive",
          desc: "Industry Intel Agent (1h→5m) · +87.5% Processing Speedup"
        }
      ],
      deskCardLabel: "Open Practice Dossier",
      spotlights: [
        {
          id: "learn",
          page: 1,
          charImg: "assets/ip-learn.png",
          stickerImg: "assets/sticker-eureka.png",
          accent: "#e7a94e",
          kicker: "PROUD CHAPTER 01 · HONORS & ROOTS",
          headline: "From Guang'an, Sichuan to NJUPT — turning business rigor and AI into compounding advantage.",
          quote: "“I don't just collect awards; I turn messy problems into fast, measurable systems that speak for themselves.”",
          story: "Grounded in the grit of my hometown Guang'an and trained in Business Administration & Statistics at Double First-Class NJUPT, I earned a Provincial 3rd Prize in the Challenge Cup Next-Gen IT track — translating humanities workflows into clean data pipelines that lifted AI hit rate by 31% and cut processing time from 15 minutes to 1.9 minutes.",
          trophies: [
            { num: "87.5%", label: "Challenge Cup Speedup" },
            { num: "+31%", label: "AI Recommendation Lift" },
            { num: "3rd Prize", label: "Provincial Challenge Cup" }
          ],
          goBtn: "Explore Learning Bookshelf ↓",
          nextBtn: "Meet the Next Me →"
        },
        {
          id: "work",
          page: 2,
          charImg: "assets/ip-signature.png",
          stickerImg: "assets/sticker-thumbsup.png",
          accent: "#5e7e59",
          kicker: "PROUD CHAPTER 02 · FIELD EXECUTION",
          headline: "Give me a clear target, and I'll engineer a Top-5 nationwide growth funnel.",
          quote: "“Real confidence comes from shipping measurable outcomes — every single campaign, every single time.”",
          story: "During the ZTE Global Challenge campus campaign, I closed the full offline-to-community funnel in one month: 700+ official group members, 600+ verified registrants, 85%+ conversion, and a Top-5 national ranking. I also earned Best Partner Award at Beichen Youth's AI internship and led 40 student testers for ASUS ROG in Nanjing.",
          trophies: [
            { num: "TOP 5", label: "National ZTE Outreach" },
            { num: "85%+", label: "700+ Group Conversion" },
            { num: "Best Partner", label: "Beichen Youth AI Intern" }
          ],
          goBtn: "Open Practice Dossier ↓",
          nextBtn: "Meet the Next Me →"
        },
        {
          id: "create",
          page: 3,
          charImg: "assets/ip-explore.png",
          stickerImg: "assets/sticker-peace.png",
          accent: "#d9436b",
          kicker: "PROUD CHAPTER 03 · AI BUILDER",
          headline: "With Agentic Workflows, I compress an hour of manual research into five minutes.",
          quote: "“While others scan feeds by hand, I build autonomous agents and bespoke digital experiences that work around the clock.”",
          story: "Fluent in Codex, Claude Code, and DeepSeek Harness, I independently built an automated Industry Intel Agent combining Python scrapers, LLM relevance scoring, and scheduled Feishu morning briefs — cutting daily research from 1 hour to 5 minutes. Even this 3-skin illustrated portfolio is a live showcase of my Vibe Coding craft.",
          trophies: [
            { num: "12×", label: "Faster Daily Intel (1h→5m)" },
            { num: "3 Skins", label: "Bespoke Chibi IP System" },
            { num: "100%", label: "End-to-End Vibe Coding" }
          ],
          goBtn: "Enter Building Gallery ↓",
          nextBtn: "Back to First Me →"
        }
      ]
    },
    learn: {
      eyebrow: "Learning archive",
      title: "Bookshelf of Growth",
      hint: "Select any hardcover spine on the shelf to pull it out and read",
      sceneCaption: "LEARN · Sage Star Crewneck · Earbuds · Red Pen",
      books: [
        {
          id: "edu",
          color: "purple",
          spine: "Education",
          tag: "2024.09 – 2028.06",
          heading: "Nanjing University of Posts and Telecommunications",
          subtitle: "Double First-Class · B.Mgmt in Business Administration",
          highlights: [
            "Combining business management fundamentals with quantitative analysis to bridge commercial thinking and technical execution.",
            "Core Coursework: Marketing, Organizational Behavior, Principles of Management, Consumer Behavior, Statistics."
          ],
          pills: ["Double First-Class", "Marketing", "Consumer Behavior", "Statistics", "Management"]
        },
        {
          id: "award",
          color: "brick",
          spine: "Challenge Cup",
          tag: "2026.06 · Provincial 3rd Prize",
          heading: "China International College 'Challenge Cup'",
          subtitle: "Next-Generation IT Track · Data Pipeline & Requirements Lead",
          highlights: [
            "Cross-functional translation: worked closely with a humanities team to turn open-ended ideas into clean executable data pipelines.",
            "Structured text & mistake-log modeling lifted AI reference recommendation hit rate by 31%.",
            "Optimized backend compute flow to cut long-text assignment processing from 15 min to 1.9 min (+87.5% efficiency)."
          ],
          pills: ["+31% Hit Rate", "15m → 1.9m", "+87.5% Faster", "Cross-disciplinary"]
        },
        {
          id: "skills",
          color: "indigo",
          spine: "AI & Data Stack",
          tag: "AI & Productivity Engineering",
          heading: "AI Productivity Engineering & Analytics",
          subtitle: "Fluent in modern LLM coding tools and agentic automation",
          highlights: [
            "AI & Vibe Coding: Proficient in Codex, Claude Code, and DeepSeek Harness; strong Prompt Engineering and Agentic Workflow design.",
            "Data & Research Tools: Working proficiency in Python scripting, SPSS, and Amos structural modeling."
          ],
          pills: ["Codex · Expert", "Claude Code · Expert", "DeepSeek Harness", "Python", "SPSS", "Amos"]
        },
        {
          id: "certs",
          color: "cream",
          spine: "Certificates",
          tag: "Credentials & Recognition",
          heading: "Certificates & Honors",
          subtitle: "Language, computing, and internship credentials",
          highlights: [
            "CET-6 (College English Test Band 6) for fluent English research and technical reading.",
            "National Computer Rank Examination Level 2 & Putonghua Level 2-B.",
            "Beichen Youth 'AI Online Internship Certificate' and team 'Best Partner Award'."
          ],
          pills: ["CET-6", "NCRE Level 2", "Mandarin 2-B", "AI Internship Cert", "Best Partner Award"]
        }
      ]
    },
    work: {
      eyebrow: "Practice archive",
      title: "Field & Operations Dossier",
      hint: "Switch the pastel folder tabs above to inspect each hands-on role",
      sceneCaption: "SIGNATURE · Black Bamboo Neo-Chinese Stand Collar",
      handledLabel: "What I handled",
      impactLabel: "What moved",
      tabs: [
        {
          id: "beichen",
          tabName: "Beichen Youth",
          color: "sage",
          org: "Beichen Youth",
          role: "Data Curation · AI Online Internship Program",
          period: "2026.09 – 2026.10",
          flow: ["AI Workshops", "Upstream Crawling", "Structured Library", "WorkBuddy Flow"],
          handled: [
            "Completed 4 structured AI workshops and delivered 4 applied project assignments centered on content and collaboration workflows.",
            "Built automated team workflows in WorkBuddy, clarifying task milestones and information handoffs to boost daily output.",
            "Led upstream data crawling, filtering, and structuring to turn scattered sources into clean team reference libraries."
          ],
          impact: [
            "Delivered all 4 applied assignments on schedule with high quality, accelerating team planning and content turnaround.",
            "Awarded 'Best Partner Award' in team evaluation and earned the AI Online Internship Practice Certificate."
          ],
          metrics: ["4/4 Projects Delivered", "Best Partner Award", "WorkBuddy Automation"]
        },
        {
          id: "zte",
          tabName: "ZTE Association",
          color: "slate",
          org: "ZTE Career Development Association",
          role: "Outreach Member · ZTE Global Challenge Campus Campaign",
          period: "2026.03 – Present",
          flow: ["High-Traffic Booths", "Merch & Raffles", "QQ Group Q&A", "Team Sign-ups"],
          handled: [
            "Addressed low initial visibility by running sustained booths along peak student routes outside dining halls and main walkways.",
            "Paired branded ZTE giveaways, instant raffles, and recruiting pitches to attract target majors.",
            "Channeled interested students into the official QQ community for Q&A and matchmaking, closing the offline-to-registration funnel."
          ],
          impact: [
            "Built a 700+ member competition community within one month and converted 600+ verified registrants.",
            "Achieved 85%+ group-to-registration conversion rate, ranking Top 5 nationwide across campuses."
          ],
          metrics: ["700+ Community", "600+ Registrants", "85%+ Conversion", "National Top 5"]
        },
        {
          id: "rog",
          tabName: "ASUS ROG",
          color: "sand",
          org: "ACM × ASUS ROG Mouse Campus Trial",
          role: "Nanjing Campus Team Lead",
          period: "2026.04 – 2026.05",
          flow: ["6 Units Dispatch", "40 Testers Managed", "40 Content Sets", "Campus NPS Study"],
          handled: [
            "Led the month-long ROG Harpe Ace campus testing campaign, managing distribution and rotation of 6 mice across Nanjing campus.",
            "Coordinated 40 student testers and collected 40 multi-format review sets across WeChat Moments, articles, and short videos.",
            "Synthesized authentic user feedback to support brand campus NPS research and organic word-of-mouth growth."
          ],
          impact: [
            "Delivered 40 complete review deliverables with full hardware accountability and closed-loop feedback.",
            "Strengthened end-to-end execution, stakeholder coordination, and word-of-mouth campaign thinking."
          ],
          metrics: ["40 Active Testers", "40 Review Sets", "Campus NPS Insights"]
        }
      ]
    },
    create: {
      eyebrow: "Building archive",
      title: "AI Projects & Creations",
      hint: "Click any card to open the full problem, architecture, and impact breakdown",
      sceneCaption: "EXPLORE · Black Bucket Hat · Crimson Plaid",
      summaryStats: [
        { value: "87.5%", label: "Processing Speedup" },
        { value: "1h → 5m", label: "Daily Intel Digest" },
        { value: "TOP 5", label: "National Outreach" }
      ],
      openDetail: "Inspect breakdown ↗",
      projects: [
        {
          id: "intel-agent",
          badge: "Solo Builder · AI Agent",
          period: "2026.03 – Present",
          theme: "jade",
          title: "Automated Industry Intel & Briefing Agent",
          metric: "1 hr → 5 min / day",
          brief: "Lightweight Python scrapers + LLM/News API deduplication & relevance scoring + Cron daily Feishu briefings.",
          problem: "Manual scanning of financial news and competitor moves for strategy research is slow and prone to missing signals.",
          solution: [
            "Built lightweight Python scripts to capture target financial media and competitor updates alongside News API feeds.",
            "Designed structured LLM prompts for automatic deduplication, executive summaries, and business-relevance scoring.",
            "Scheduled automated Cron jobs delivering a daily 'Industry Morning Brief' directly to Feishu."
          ],
          result: "Closed the full data-to-delivery loop, compressing daily intelligence gathering from 1 hour down to 5 minutes (12× faster).",
          tags: ["Python", "LLM API", "News API", "Prompt Engineering", "Cron", "Feishu Bot"]
        },
        {
          id: "challenge-cup",
          badge: "Challenge Cup · Provincial Award",
          period: "2026.06",
          theme: "crimson",
          title: "AI Study Processing & Reference Engine",
          metric: "+31% Hit Rate · +87.5% Faster",
          brief: "Translated humanities requirements into structured data flows, cutting long-text latency from 15 min to 1.9 min.",
          problem: "Non-technical teammates struggled to formalize workflows, while long-text AI processing took 15 minutes with noisy recommendations.",
          solution: [
            "Acted as product-to-data translator, turning qualitative requirements into clean executable logic.",
            "Structured raw notes and mistake logs into machine-readable records powering accurate AI matching.",
            "Refactored backend computation and data flow paths to eliminate long-text bottlenecks."
          ],
          result: "Boosted AI reference recommendation hit rate by 31% and cut per-task processing from 15 min to 1.9 min (+87.5%), winning Provincial 3rd Prize.",
          tags: ["Data Pipeline", "Product Translation", "AI Matching", "Latency Optimization"]
        },
        {
          id: "workbuddy-flow",
          badge: "Beichen Youth · Best Partner",
          period: "2026.09 – 2026.10",
          theme: "indigo",
          title: "WorkBuddy Team AI Automation Workflow",
          metric: "4/4 Tasks Shipped",
          brief: "End-to-end WorkBuddy workflow linking upstream crawling, structured curation, and team content production.",
          problem: "Remote team members lost hours sorting raw references before drafting deliverables.",
          solution: [
            "Mapped task nodes and handoff templates inside WorkBuddy for repeatable execution.",
            "Owned upstream crawling, filtering, and structured repository curation.",
            "Collaborated across teammates to iterate prompts and ship all 4 applied milestones."
          ],
          result: "Shipped every assignment on time with high team velocity, earning the Best Partner Award and AI Internship Certificate.",
          tags: ["WorkBuddy", "Agentic Workflow", "Information Curation", "Collaboration"]
        },
        {
          id: "storybook-site",
          badge: "Vibe Coding · Personal Brand",
          period: "2026.12",
          theme: "amber",
          title: "Miles Han Interactive Storybook Portfolio",
          metric: "3-Skin IP · 6-Page Book",
          brief: "A living illustrated book uniting a bespoke buzzcut watercolor chibi IP with tactile book metaphors.",
          problem: "A static black-and-white resume rarely communicates the energy of combining business execution with AI building.",
          solution: [
            "Crafted a locked 3-skin personal IP system (buzzcut anchor + 3 real-life outfits + avatars & stickers).",
            "Designed distinct tactile metaphors per chapter: 3D bookshelf, tabbed dossier folder, 2×2 project gallery, and burgundy back cover.",
            "Added live EN/中文 switching, gentle synthesized Web Audio page-turn cues, and desktop/mobile layouts."
          ],
          result: "Transformed a traditional resume into a memorable, interactive digital calling card.",
          tags: ["Vibe Coding", "Character IP", "Bilingual UI", "Interactive Design"]
        }
      ]
    },
    vinyl: {
      eyebrow: "DT VINYL CORNER · MUSIC & PASSION",
      title: "DT Vinyl Corner",
      hint: "Hover or click any of the 5 albums on the poster to pull out the vinyl and view its year & featured tracks (click again to retract)",
      posterAlt: "Miles Han sitting among five selected David Tao vinyl records poster",
      ariaOrbit: "Five selected David Tao vinyl albums",
      drawnBadge: "VINYL DRAWN",
      previewBadge: "PREVIEW",
      tracksLabel: "Featured Tracks",
      retractBtn: "Retract vinyl",
      idleBadge: "FIVE PICKS · 1997–2005",
      idleTitle: "Five David Tao Records Kept Close",
      idleDesc: "Hover or click any album sleeve on the poster to slide out the vinyl record and browse its release year and featured tracks. Click again to retract.",
      idleTip: "All 5 sleeves interactive · Linked with site sound toggle",
      albums: [
        {
          id: "dt-01",
          shortTitle: "David Tao",
          img: "assets/albums/dt-01.jpg",
          year: "1997",
          releaseDate: "1997.12.06",
          type: "Debut Studio Album",
          title: "David Tao (陶喆)",
          accent: "#2d5ca8",
          note: "Released December 1997; winner of Best New Artist and Best Album Producer at the 9th Golden Melody Awards.",
          tracks: ["Airport in 10:30 (飞机场的10:30)", "I Love You (爱，很简单)", "Blue Moon (沙滩)", "Everything's Gone (流沙)", "Spring Wind (望春风)"],
          slot: { left: 36.625, top: 3.646, width: 26.708, height: 22.188, dir: "right", tilt: -3 }
        },
        {
          id: "dt-02",
          shortTitle: "I'm OK",
          img: "assets/albums/dt-02.jpg",
          year: "1999",
          releaseDate: "1999.12.10",
          type: "2nd Studio Album",
          title: "I'm OK",
          accent: "#d6a61e",
          note: "Released December 1999; blends R&B, rock, and folk elements, winning Best Album Producer at the 11th Golden Melody Awards.",
          tracks: ["Rain (找自己)", "Small Town Girl (小镇姑娘)", "Regular Friends (普通朋友)", "Close to You (天天)", "Tuberose (夜来香)"],
          slot: { left: 2.917, top: 17.708, width: 26.958, height: 22.812, dir: "right", tilt: 4 }
        },
        {
          id: "dt-04",
          shortTitle: "Black Tangerine",
          img: "assets/albums/dt-04.jpg",
          year: "2002",
          releaseDate: "2002.08.09",
          type: "3rd Studio Album",
          title: "Black Tangerine (黑色柳丁)",
          accent: "#d97719",
          note: "Released August 2002; David Tao's third studio album balancing rock intensity with signature R&B ballads.",
          tracks: ["Black Tangerine (黑色柳丁)", "Melody", "Moon Over My Heart (月亮代表谁的心)", "Let's Fall in Love (讨厌红楼梦)", "22 (二十二)"],
          slot: { left: 70.125, top: 17.708, width: 26.958, height: 22.812, dir: "left", tilt: -4 }
        },
        {
          id: "dt-06",
          shortTitle: "Soul Power",
          img: "assets/albums/dt-06.jpg",
          year: "2003",
          releaseDate: "2003.12.20",
          type: "Live Concert Album (2CD)",
          title: "Soul Power Live",
          accent: "#9e7442",
          note: "Released December 2003; recorded live at the Hong Kong Coliseum during the August 2003 Soul Power Tour.",
          tracks: ["Rain (Live)", "Airport in 10:30 (Live)", "Season of Loneliness (Live)", "Regular Friends (Live)", "I Love You (Live)"],
          slot: { left: 71.792, top: 55.208, width: 26.958, height: 22.812, dir: "left", tilt: 4 }
        },
        {
          id: "dt-07",
          shortTitle: "The Great Leap",
          img: "assets/albums/dt-07.jpg",
          year: "2005",
          releaseDate: "2005.01.21",
          type: "4th Studio Album",
          title: "The Great Leap (太平盛世)",
          accent: "#b8442a",
          note: "Released January 2005; winner of Best Mandarin Album at the 17th Golden Melody Awards.",
          tracks: ["Love Can (就是爱你)", "Who Do You Love? (爱我还是他)", "Susan Said (Susan说)", "The Art of War (孙子兵法)", "Ghost (鬼)"],
          slot: { left: 1.25, top: 55.208, width: 26.958, height: 22.812, dir: "right", tilt: -4 }
        }
      ]
    },
    passion: {
      kicker: "PASSION & TASTE",
      ariaPage: "Passion & Taste",
      ariaTabs: "Passion and Taste bookmark tabs",
      tabs: [
        { id: "vinyl", label: "DT Vinyl Corner", count: "5" },
        { id: "cinema", label: "Film & TV Shelf", count: "7" }
      ],
      cinema: {
        eyebrow: "FILM & TV SHELF · CURATED PICKS",
        title: "Film & TV Shelf",
        hint: "Posters glide along the filmstrip reel — hover to pause or click any cover to read its journal note",
        ariaFilters: "Filter films and TV shows by category",
        ariaList: "Scrolling film and TV poster reel",
        ariaDots: "Quick pick by title",
        noteLabel: "VIEWING JOURNAL",
        prevBtn: "Previous",
        nextBtn: "Next",
        pauseReel: "Pause",
        playReel: "Play",
        staticReel: "Single pick",
        filters: [
          { id: "all", label: "All" },
          { id: "film", label: "Film" },
          { id: "uk", label: "British TV" },
          { id: "us", label: "US TV" }
        ],
        categoryLabels: {
          film: "Film",
          uk: "British TV",
          us: "US TV"
        },
        items: [
          {
            id: "yes-minister",
            category: "uk",
            poster: "assets/cinema/uk-01-yes-minister.jpg",
            year: "1980–1988",
            titlePrimary: "Yes Minister / Yes, Prime Minister",
            titleSecondary: "是，大臣 / 是，首相",
            formatMeta: "BBC · 5 Series, 38 Episodes",
            creatorRole: "Creators",
            creator: "Antony Jay & Jonathan Lynn",
            origin: "United Kingdom",
            accent: "#2f5349",
            ticketCode: "UK-01",
            review: "BBC's landmark political satire duo. Every verbal duel between Jim Hacker and Sir Humphrey Appleby down Whitehall corridors dissects bureaucracy and human nature with razor-sharp wit and timeless deadpan humor.",
            tags: ["Political Satire", "Deadpan Wit", "BBC Classic"]
          },
          {
            id: "big-bang-theory",
            category: "us",
            poster: "assets/cinema/us-02-tbbt.jpg",
            year: "2007–2019",
            titlePrimary: "The Big Bang Theory",
            titleSecondary: "生活大爆炸",
            formatMeta: "CBS · 12 Seasons, 279 Episodes",
            creatorRole: "Creators",
            creator: "Chuck Lorre & Bill Prady",
            origin: "United States",
            accent: "#c46c2b",
            ticketCode: "US-02",
            review: "Twelve seasons of beloved ensemble comedy blending Caltech geek culture with the warmth of apartment 4A/4B. Fast-paced and affectionate, it traces a quirky circle of friends learning to grow up together.",
            tags: ["Sitcom", "Geek Culture", "Ensemble Warmth"]
          },
          {
            id: "fresh-off-the-boat",
            category: "us",
            poster: "assets/cinema/us-03-fotb.jpg",
            year: "2015–2020",
            titlePrimary: "Fresh Off the Boat",
            titleSecondary: "初来乍到",
            formatMeta: "ABC · 6 Seasons, 116 Episodes",
            creatorRole: "Creator",
            creator: "Nahnatchka Khan (inspired by Eddie Huang)",
            origin: "United States",
            accent: "#2c6a98",
            ticketCode: "US-03",
            review: "A lively 1990s sitcom following a Taiwanese-American family relocating to Orlando. Amid hip-hop cassettes, a steakhouse venture, and everyday culture clashes, it finds sharp humor and heart in belonging.",
            tags: ["Family Comedy", "90s Nostalgia", "Cross-Cultural"]
          },
          {
            id: "great-gatsby",
            category: "film",
            poster: "assets/cinema/fm-04-gatsby.jpg",
            year: "2013",
            titlePrimary: "The Great Gatsby",
            titleSecondary: "了不起的盖茨比",
            formatMeta: "142 min · Drama / Romance",
            creatorRole: "Director",
            creator: "Baz Luhrmann",
            origin: "Australia / United States",
            accent: "#b58932",
            ticketCode: "FM-04",
            review: "Jazz Age spectacle meeting fragile longing. Baz Luhrmann pairs opulent Art Deco visuals with modern rhythms, turning Gatsby's pursuit of the green light across the bay into a dazzling, bittersweet elegy.",
            tags: ["Jazz Age", "Art Deco", "Bittersweet"]
          },
          {
            id: "modern-times",
            category: "film",
            poster: "assets/cinema/fm-05-modern-times.jpg",
            year: "1936",
            titlePrimary: "Modern Times",
            titleSecondary: "摩登时代",
            formatMeta: "87 min · Comedy / Classic",
            creatorRole: "Director",
            creator: "Charlie Chaplin",
            origin: "United States",
            accent: "#4e525c",
            ticketCode: "FM-05",
            review: "A timeless physical-comedy masterpiece set amid giant industrial gears. With razor-sharp slapstick and quiet tenderness, Chaplin satirizes mechanized alienation while preserving dignity and hope for the little tramp.",
            tags: ["Cinema Classic", "Satire", "Humanism"]
          },
          {
            id: "dear-you",
            category: "film",
            poster: "assets/cinema/fm-06-dear-you.jpg",
            year: "2026",
            titlePrimary: "Dear You",
            titleSecondary: "给阿嬷的情书",
            formatMeta: "118 min · Teochew Dialect / Qiaopi",
            creatorRole: "Director & Writer",
            creator: "Lan Hongchun (蓝鸿春)",
            origin: "China",
            accent: "#a8473e",
            ticketCode: "FM-06",
            review: "Rooted in Teochew dialect and UNESCO-listed qiaopi remittance letters, this quiet, deeply felt drama traces decades of cross-sea promises, fidelity, and family devotion with understated warmth.",
            tags: ["Teochew Qiaopi", "Quietly Moving", "Heritage"]
          },
          {
            id: "shawshank-redemption",
            category: "film",
            poster: "assets/cinema/fm-07-shawshank.jpg",
            year: "1994",
            titlePrimary: "The Shawshank Redemption",
            titleSecondary: "肖申克的救赎",
            formatMeta: "142 min · Drama / Crime",
            creatorRole: "Director & Writer",
            creator: "Frank Darabont",
            origin: "United States",
            accent: "#335c81",
            ticketCode: "FM-07",
            review: "An enduring parable of patience, friendship, and inner freedom. Two quiet decades behind prison walls culminate in that unforgettable rainstorm—reminding us that hope is a good thing, maybe the best of things.",
            tags: ["Hope & Freedom", "Patience", "Timeless"]
          }
        ]
      }
    },
    back: {
      eyebrow: "BACK COVER",
      title: "What's the next chapter?",
      desc: "I enjoy combining business insight, campus growth execution, and AI agentic workflows into real outcomes. Open to internships, AI product experiments, and meaningful collaborations.",
      italicLine: "Maybe we can write it together.",
      emailBtn: "Email Miles",
      copyBtn: "Copy email",
      copied: "Email copied ✓",
      resumeBtn: "Read the resume",
      privacyNote: "For public privacy, only email is shown online; reach out anytime for phone or WeChat."
    },
    modals: {
      problem: "The Problem",
      solution: "Architecture & Approach",
      result: "Measured Impact",
      close: "Close",
      resumeTitle: "Miles Han · Resume (Public Edition)",
      printResume: "Print / Save PDF",
      resumePrivacy: "Public edition displays mileshan13@gmail.com only; phone and WeChat are omitted for privacy."
    }
  }
};
