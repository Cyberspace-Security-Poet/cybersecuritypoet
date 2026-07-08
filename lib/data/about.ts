import type { Skill, Certification } from "./types"

export const skills: Skill[] = [
  { name: "渗透测试", level: 85 },
  { name: "Web安全", level: 90 },
  { name: "内网渗透", level: 75 },
  { name: "代码审计", level: 70 },
  { name: "逆向分析", level: 60 },
  { name: "Python", level: 85 },
]

export const certifications: Certification[] = [
  { name: "OSCP", status: "备考中", color: "text-primary" },
  { name: "CRTP", status: "已取得", color: "text-green-400" },
  { name: "eJPT", status: "已取得", color: "text-green-400" },
]
