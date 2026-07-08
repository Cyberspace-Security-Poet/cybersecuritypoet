import type { InsightCard, ProgressStep } from "./types"

export const insights: InsightCard[] = [
  {
    id: 1,
    title: "枚举的艺术",
    category: "方法论",
    iconName: "Target",
    content: "OSCP的核心是枚举，不是漏洞利用。80%的时间应该花在信息收集上，当你感觉卡住的时候，往往是枚举不够充分。",
    tips: [
      "使用多种工具交叉验证结果",
      "记录每一个发现，即使看起来不重要",
      "建立自己的枚举检查清单"
    ],
    date: "2024-03-01"
  },
  {
    id: 2,
    title: "笔记系统的构建",
    category: "备考技巧",
    iconName: "BookOpen",
    content: "一套好的笔记系统能让你在考试时事半功倍。推荐使用Obsidian或Notion建立知识图谱，按照攻击阶段分类整理。",
    tips: [
      "按服务/端口整理常见攻击向量",
      "保存所有有效的payload和命令",
      "建立快速搜索的标签系统"
    ],
    date: "2024-02-20"
  },
  {
    id: 3,
    title: "心态与时间管理",
    category: "考试心得",
    iconName: "Clock",
    content: "24小时考试是一场马拉松，不是短跑。学会适时休息，卡壳时换一台机器，保持冷静比技术更重要。",
    tips: [
      "每台机器设置时间上限",
      "准备好咖啡和零食",
      "卡住时先休息15分钟"
    ],
    date: "2024-02-15"
  },
  {
    id: 4,
    title: "提权之道",
    category: "技术要点",
    iconName: "Brain",
    content: "Linux和Windows提权各有侧重。Linux关注SUID、Capabilities、定时任务；Windows关注服务、注册表、Token。",
    tips: [
      "熟练使用linpeas和winpeas",
      "理解原理比背命令更重要",
      "GTFOBins和LOLBAS必须熟记"
    ],
    date: "2024-02-10"
  },
]

export const progressSteps: ProgressStep[] = [
  { label: "基础知识", status: "done", description: "网络协议、Linux/Windows基础" },
  { label: "Web渗透", status: "done", description: "SQL注入、文件上传、认证绕过" },
  { label: "缓冲区溢出", status: "done", description: "栈溢出、shellcode编写" },
  { label: "Active Directory", status: "current", description: "域渗透、Kerberos攻击" },
  { label: "考前冲刺", status: "pending", description: "模拟考试、查漏补缺" },
]
