import type { HTBMachine, HTBStat } from "./types"

export const htbMachines: HTBMachine[] = [
  {
    id: 1,
    name: "Devvortex",
    difficulty: "easy",
    os: "linux",
    tags: ["Joomla", "CVE", "MySQL"],
    date: "2024-03-15",
    summary: "通过Joomla信息泄露获取凭据，利用CVE-2023-23752漏洞，最终通过apport-cli提权"
  },
  {
    id: 2,
    name: "Crafty",
    difficulty: "easy",
    os: "windows",
    tags: ["Minecraft", "Log4j", "RunasCs"],
    date: "2024-03-10",
    summary: "利用Log4j漏洞攻击Minecraft服务器，通过RunasCs工具进行权限提升"
  },
  {
    id: 3,
    name: "Monitored",
    difficulty: "medium",
    os: "linux",
    tags: ["Nagios", "SNMP", "SQL注入"],
    date: "2024-02-28",
    summary: "SNMP枚举获取敏感信息，SQL注入绕过认证，Nagios XI漏洞利用获取shell"
  },
  {
    id: 4,
    name: "Pov",
    difficulty: "medium",
    os: "windows",
    tags: ["ViewState", "反序列化", "SeDebug"],
    date: "2024-02-20",
    summary: "ASP.NET ViewState反序列化攻击，利用SeDebugPrivilege进行提权"
  },
  {
    id: 5,
    name: "Skyfall",
    difficulty: "insane",
    os: "linux",
    tags: ["MinIO", "Vault", "OTP"],
    date: "2024-02-15",
    summary: "MinIO信息泄露，HashiCorp Vault OTP SSH登录，复杂的权限链提升"
  },
  {
    id: 6,
    name: "Hospital",
    difficulty: "hard",
    os: "windows",
    tags: ["文件上传", "内核漏洞", "XAMPP"],
    date: "2024-01-30",
    summary: "绕过文件上传限制，Linux子系统内核提权，GhostScript RCE获取域凭据"
  },
]

export const difficultyColors: Record<string, string> = {
  easy: "text-green-400 border-green-400/50 bg-green-400/10",
  medium: "text-yellow-400 border-yellow-400/50 bg-yellow-400/10",
  hard: "text-red-400 border-red-400/50 bg-red-400/10",
  insane: "text-purple-400 border-purple-400/50 bg-purple-400/10"
}

export const difficultyLabels: Record<string, string> = {
  easy: "简单",
  medium: "中等",
  hard: "困难",
  insane: "疯狂"
}

export const htbStats: HTBStat[] = [
  { iconName: "Shield", label: "已攻克", value: "45+", color: "text-green-400" },
  { iconName: "Terminal", label: "Linux", value: "28", color: "text-yellow-400" },
  { iconName: "Server", label: "Windows", value: "17", color: "text-blue-400" },
  { iconName: "Lock", label: "活跃排名", value: "Top 5%", color: "text-primary" },
]
