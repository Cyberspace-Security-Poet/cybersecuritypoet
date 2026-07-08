import type { VulnlabEntry } from "./types"

export const vulnlabEntries: VulnlabEntry[] = [
  {
    id: 1,
    name: "Retro",
    type: "machine",
    difficulty: "easy",
    tags: ["Active Directory", "Kerberoasting", "DCSync"],
    date: "2024-03-12",
    summary: "AD环境入门靶机，涵盖Kerberoasting攻击和DCSync权限利用"
  },
  {
    id: 2,
    name: "Hybrid",
    type: "chain",
    difficulty: "medium",
    tags: ["Linux", "Windows", "横向移动"],
    date: "2024-03-08",
    summary: "混合环境攻击链，从Linux跳板到Windows域控的完整渗透路径",
    chainLength: 3
  },
  {
    id: 3,
    name: "Breach",
    type: "ad",
    difficulty: "hard",
    tags: ["ADCS", "ESC1", "Shadow Credentials"],
    date: "2024-02-25",
    summary: "复杂AD环境，涉及ADCS攻击路径、ESC1漏洞利用和Shadow Credentials"
  },
  {
    id: 4,
    name: "Data",
    type: "machine",
    difficulty: "medium",
    tags: ["SQL注入", "文件上传", "容器逃逸"],
    date: "2024-02-18",
    summary: "Web应用渗透到容器逃逸的完整攻击链，重点是SQL注入和权限提升"
  },
  {
    id: 5,
    name: "Corporate",
    type: "chain",
    difficulty: "hard",
    tags: ["多域", "信任关系", "Golden Ticket"],
    date: "2024-02-10",
    summary: "企业级多域环境，需要利用域信任关系进行跨域攻击",
    chainLength: 5
  },
  {
    id: 6,
    name: "Phantom",
    type: "ad",
    difficulty: "easy",
    tags: ["BloodHound", "ACL滥用", "GPO"],
    date: "2024-01-28",
    summary: "AD环境枚举与权限滥用，使用BloodHound分析攻击路径"
  },
]

export const typeColors: Record<string, string> = {
  machine: "text-cyan-400 border-cyan-400/50 bg-cyan-400/10",
  chain: "text-orange-400 border-orange-400/50 bg-orange-400/10",
  ad: "text-purple-400 border-purple-400/50 bg-purple-400/10"
}

export const typeLabels: Record<string, string> = {
  machine: "单机",
  chain: "攻击链",
  ad: "AD域"
}

export const typeIconNames: Record<string, string> = {
  machine: "Cpu",
  chain: "Network",
  ad: "Users"
}

export const difficultyDots: Record<string, number> = {
  easy: 1,
  medium: 2,
  hard: 3
}
