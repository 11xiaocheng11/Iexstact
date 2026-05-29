export type OperatingSystem = "macos" | "windows" | "linux";

export type CommandRisk = "low" | "medium" | "high";

export interface CommandParameter {
  flag: string;
  description: string;
}

export interface CommandExample {
  command: string;
  explanation: string;
}

export interface CommandEntry {
  id: string;
  slug: string;
  name: string;
  aliases: string[];
  description: string;
  category: string;
  operatingSystems: OperatingSystem[];
  syntax: string;
  parameters: CommandParameter[];
  examples: CommandExample[];
  notes: string[];
  relatedCommands: string[];
  riskLevel: CommandRisk;
  featured: boolean;
  functionKey?: string;
  commandFamily?: Partial<Record<OperatingSystem, string>>;
}

export interface CommandFilters {
  query: string;
  system: OperatingSystem | "all";
  category: string;
  risk: CommandRisk | "all";
}

export const defaultFilters: CommandFilters = {
  query: "",
  system: "all",
  category: "全部",
  risk: "all",
};

export const systemMeta: Record<OperatingSystem, { label: string; description: string }> = {
  macos: { label: "macOS", description: "适合日常开发与类 Unix 终端环境" },
  windows: { label: "Windows", description: "覆盖 CMD 与常见系统排查命令" },
  linux: { label: "Linux", description: "适合服务器、云主机与运维场景" },
};

export const riskMeta: Record<CommandRisk, { label: string; description: string }> = {
  low: { label: "低风险", description: "读取信息或基础查看命令" },
  medium: { label: "中风险", description: "会修改文件或影响当前环境" },
  high: { label: "高风险", description: "可能删除数据、改权限或影响系统" },
};

export const commandEntries: CommandEntry[] = [
  {
    id: "1",
    slug: "ls",
    name: "ls",
    aliases: ["list", "dir on unix"],
    description: "列出当前目录中的文件与文件夹，是最常用的目录查看命令。",
    category: "文件管理",
    operatingSystems: ["macos", "linux"],
    syntax: "ls [options] [path]",
    parameters: [
      { flag: "-l", description: "以详细列表形式显示权限、大小、时间等信息" },
      { flag: "-a", description: "显示隐藏文件，包括以 . 开头的内容" },
      { flag: "-h", description: "配合 -l 以更易读的方式显示大小" },
    ],
    examples: [
      { command: "ls -la", explanation: "查看当前目录所有文件，包括隐藏文件与详细信息" },
      { command: "ls /var/log", explanation: "查看指定目录内容" },
    ],
    notes: ["macOS 与 Linux 基本一致。", "查看系统目录时通常无需管理员权限。"],
    relatedCommands: ["pwd", "find", "du"],
    riskLevel: "low",
    featured: true,
    functionKey: "list-directory",
    commandFamily: { macos: "ls", linux: "ls", windows: "dir" },
  },
  {
    id: "2",
    slug: "dir",
    name: "dir",
    aliases: ["list windows files", "folder list"],
    description: "在 Windows 中列出目录内容，是 CMD 下最基础的文件查看命令。",
    category: "文件管理",
    operatingSystems: ["windows"],
    syntax: "dir [path] [/a] [/s]",
    parameters: [
      { flag: "/a", description: "显示具有指定属性的文件，包括隐藏文件" },
      { flag: "/s", description: "递归显示子目录中的文件" },
      { flag: "/b", description: "使用简洁格式只输出文件名" },
    ],
    examples: [
      { command: "dir", explanation: "查看当前目录的文件和文件夹" },
      { command: "dir C:\\Windows /a", explanation: "显示 Windows 目录中的全部文件，包括隐藏项" },
    ],
    notes: ["主要面向 CMD。", "PowerShell 用户通常会接触 Get-ChildItem。"],
    relatedCommands: ["systeminfo", "ipconfig"],
    riskLevel: "low",
    featured: true,
    functionKey: "list-directory",
    commandFamily: { macos: "ls", linux: "ls", windows: "dir" },
  },
  {
    id: "3",
    slug: "pwd",
    name: "pwd",
    aliases: ["print working directory", "current path"],
    description: "输出当前终端所在目录路径，常用于确认当前操作位置。",
    category: "文件管理",
    operatingSystems: ["macos", "linux"],
    syntax: "pwd",
    parameters: [],
    examples: [{ command: "pwd", explanation: "显示当前所在绝对路径" }],
    notes: ["常与 ls、cd 搭配使用。"],
    relatedCommands: ["ls", "find"],
    riskLevel: "low",
    featured: false,
  },
  {
    id: "4",
    slug: "find",
    name: "find",
    aliases: ["search file", "lookup path"],
    description: "按名称、类型或时间在目录树中查找文件，是排查和批量处理的核心命令。",
    category: "文件管理",
    operatingSystems: ["macos", "linux"],
    syntax: "find [path] [expression]",
    parameters: [
      { flag: "-name", description: "按文件名查找，支持通配符" },
      { flag: "-type", description: "按类型过滤，例如 f 文件或 d 目录" },
      { flag: "-mtime", description: "按修改时间筛选" },
    ],
    examples: [
      { command: "find . -name '*.log'", explanation: "查找当前目录下所有日志文件" },
      { command: "find /etc -type f", explanation: "查找 /etc 下所有普通文件" },
    ],
    notes: ["路径写错会导致结果为空。", "复杂表达式建议先小范围测试。"],
    relatedCommands: ["grep", "ls", "du"],
    riskLevel: "medium",
    featured: true,
    functionKey: "search-files",
  },
  {
    id: "5",
    slug: "grep",
    name: "grep",
    aliases: ["text search", "search content"],
    description: "在文本或命令输出中搜索匹配内容，是日志分析和文本处理高频命令。",
    category: "文本处理",
    operatingSystems: ["macos", "linux"],
    syntax: "grep [options] pattern [file]",
    parameters: [
      { flag: "-i", description: "忽略大小写" },
      { flag: "-r", description: "递归搜索目录中的文件" },
      { flag: "-n", description: "显示匹配内容所在行号" },
    ],
    examples: [
      { command: "grep -i error app.log", explanation: "忽略大小写搜索日志中的 error" },
      { command: "ps aux | grep nginx", explanation: "在进程列表中查找 nginx" },
    ],
    notes: ["正则表达式能力强，但复杂模式要注意转义。"],
    relatedCommands: ["find", "cat", "ps"],
    riskLevel: "low",
    featured: true,
    functionKey: "search-text",
  },
  {
    id: "6",
    slug: "chmod",
    name: "chmod",
    aliases: ["change mode", "permission"],
    description: "修改文件或目录权限，是部署、脚本执行和安全控制中的关键命令。",
    category: "权限控制",
    operatingSystems: ["macos", "linux"],
    syntax: "chmod [options] mode file",
    parameters: [
      { flag: "-R", description: "递归修改目录内所有文件与子目录权限" },
      { flag: "u+x", description: "为当前用户增加执行权限" },
      { flag: "755", description: "常见数字权限表达方式" },
    ],
    examples: [
      { command: "chmod +x deploy.sh", explanation: "给脚本增加执行权限" },
      { command: "chmod -R 755 public", explanation: "递归修改目录权限" },
    ],
    notes: ["权限改错可能导致服务不可用。", "生产环境应谨慎使用递归修改。"],
    relatedCommands: ["ls"],
    riskLevel: "high",
    featured: false,
  },
  {
    id: "7",
    slug: "curl",
    name: "curl",
    aliases: ["http request", "api test"],
    description: "发送 HTTP、HTTPS 等请求，常用于接口测试、文件下载与故障排查。",
    category: "网络诊断",
    operatingSystems: ["macos", "linux", "windows"],
    syntax: "curl [options] url",
    parameters: [
      { flag: "-I", description: "只获取响应头" },
      { flag: "-X", description: "指定请求方法，如 GET、POST" },
      { flag: "-H", description: "自定义请求头" },
    ],
    examples: [
      { command: "curl -I https://example.com", explanation: "查看站点响应头" },
      { command: "curl -X POST https://api.example.com/login", explanation: "发送一个 POST 请求" },
    ],
    notes: ["不同系统中参数基本一致。", "排查接口问题时非常高频。"],
    relatedCommands: ["ping", "nslookup", "traceroute"],
    riskLevel: "low",
    featured: true,
    functionKey: "http-request",
    commandFamily: { macos: "curl", linux: "curl", windows: "curl" },
  },
  {
    id: "8",
    slug: "ping",
    name: "ping",
    aliases: ["network latency", "connectivity test"],
    description: "检测网络连通性和延迟，是最基础的网络排障命令。",
    category: "网络诊断",
    operatingSystems: ["macos", "linux", "windows"],
    syntax: "ping [options] host",
    parameters: [
      { flag: "-c", description: "macOS/Linux 指定发送次数" },
      { flag: "-n", description: "Windows 指定发送次数" },
      { flag: "-t", description: "Windows 持续发送直到手动停止" },
    ],
    examples: [
      { command: "ping 8.8.8.8", explanation: "测试到公共 DNS 的连通性" },
      { command: "ping -c 4 example.com", explanation: "发送 4 次测试请求" },
    ],
    notes: ["有些目标会禁用 ICMP，失败不一定代表服务完全不可用。"],
    relatedCommands: ["curl", "traceroute", "nslookup"],
    riskLevel: "low",
    featured: true,
    functionKey: "ping-host",
    commandFamily: { macos: "ping", linux: "ping", windows: "ping" },
  },
  {
    id: "9",
    slug: "ipconfig",
    name: "ipconfig",
    aliases: ["windows ip", "dns"],
    description: "查看 Windows 网络接口信息，包括 IP 地址、网关与 DNS。",
    category: "网络诊断",
    operatingSystems: ["windows"],
    syntax: "ipconfig [options]",
    parameters: [
      { flag: "/all", description: "显示完整网络适配器详细信息" },
      { flag: "/flushdns", description: "刷新 DNS 解析缓存" },
      { flag: "/release", description: "释放当前 DHCP 地址" },
    ],
    examples: [
      { command: "ipconfig /all", explanation: "查看完整网卡配置" },
      { command: "ipconfig /flushdns", explanation: "刷新本机 DNS 缓存" },
    ],
    notes: ["某些操作需要管理员权限。", "网络异常时非常常用。"],
    relatedCommands: ["ping", "nslookup", "systeminfo"],
    riskLevel: "medium",
    featured: true,
    functionKey: "network-config",
    commandFamily: { windows: "ipconfig", macos: "ifconfig", linux: "ip addr" },
  },
  {
    id: "10",
    slug: "nslookup",
    name: "nslookup",
    aliases: ["dns query", "resolve domain"],
    description: "查询域名解析结果，适合定位 DNS 相关问题。",
    category: "网络诊断",
    operatingSystems: ["macos", "linux", "windows"],
    syntax: "nslookup domain [dns-server]",
    parameters: [
      { flag: "domain", description: "要查询的域名" },
      { flag: "dns-server", description: "可选，指定使用的 DNS 服务器" },
    ],
    examples: [
      { command: "nslookup github.com", explanation: "查询 github.com 的 DNS 记录" },
      { command: "nslookup example.com 8.8.8.8", explanation: "使用指定 DNS 服务器解析域名" },
    ],
    notes: ["适用于确认本地 DNS 与公共 DNS 的差异。"],
    relatedCommands: ["ping", "curl", "traceroute"],
    riskLevel: "low",
    featured: false,
    functionKey: "dns-lookup",
    commandFamily: { macos: "nslookup", linux: "nslookup", windows: "nslookup" },
  },
  {
    id: "11",
    slug: "traceroute",
    name: "traceroute",
    aliases: ["trace route", "path trace"],
    description: "查看数据包到目标主机的路径跳数，适合定位链路瓶颈。",
    category: "网络诊断",
    operatingSystems: ["macos", "linux"],
    syntax: "traceroute [options] host",
    parameters: [
      { flag: "-m", description: "指定最大跳数" },
      { flag: "-I", description: "使用 ICMP 数据包进行探测" },
    ],
    examples: [{ command: "traceroute example.com", explanation: "查看到 example.com 的网络路径" }],
    notes: ["Windows 常用等价命令为 tracert。"],
    relatedCommands: ["ping", "curl"],
    riskLevel: "low",
    featured: false,
    functionKey: "trace-route",
    commandFamily: { macos: "traceroute", linux: "traceroute", windows: "tracert" },
  },
  {
    id: "12",
    slug: "ps",
    name: "ps",
    aliases: ["process status", "list process"],
    description: "查看当前系统中的进程信息，是进程排查基础命令。",
    category: "进程监控",
    operatingSystems: ["macos", "linux"],
    syntax: "ps [options]",
    parameters: [
      { flag: "aux", description: "显示系统中所有进程的详细信息" },
      { flag: "-ef", description: "Linux 常见完整格式输出" },
    ],
    examples: [
      { command: "ps aux | grep ssh", explanation: "查看 ssh 相关进程" },
      { command: "ps -ef", explanation: "以完整格式显示所有进程" },
    ],
    notes: ["常与 grep、top 搭配使用。"],
    relatedCommands: ["top", "grep"],
    riskLevel: "low",
    featured: true,
    functionKey: "list-processes",
    commandFamily: { macos: "ps", linux: "ps", windows: "tasklist" },
  },
  {
    id: "13",
    slug: "tasklist",
    name: "tasklist",
    aliases: ["windows process", "list tasks"],
    description: "查看 Windows 当前正在运行的进程和服务信息。",
    category: "进程监控",
    operatingSystems: ["windows"],
    syntax: "tasklist [options]",
    parameters: [
      { flag: "/fi", description: "按条件过滤进程列表" },
      { flag: "/svc", description: "显示每个进程关联的服务" },
    ],
    examples: [
      { command: "tasklist", explanation: "查看当前系统进程列表" },
      { command: "tasklist /fi \"IMAGENAME eq chrome.exe\"", explanation: "过滤指定进程" },
    ],
    notes: ["面向 CMD，PowerShell 也可调用。"],
    relatedCommands: ["systeminfo", "ipconfig"],
    riskLevel: "low",
    featured: false,
    functionKey: "list-processes",
    commandFamily: { macos: "ps", linux: "ps", windows: "tasklist" },
  },
  {
    id: "14",
    slug: "top",
    name: "top",
    aliases: ["live process", "cpu monitor"],
    description: "实时查看 CPU、内存与进程状态，适合快速定位资源占用异常。",
    category: "进程监控",
    operatingSystems: ["macos", "linux"],
    syntax: "top [options]",
    parameters: [
      { flag: "-o cpu", description: "按 CPU 占用排序显示进程" },
      { flag: "-n 1", description: "部分 Linux 环境中执行一次后退出" },
    ],
    examples: [
      { command: "top", explanation: "实时查看系统资源使用情况" },
      { command: "top -o cpu", explanation: "优先查看最占用 CPU 的进程" },
    ],
    notes: ["交互式命令，可按 q 退出。"],
    relatedCommands: ["ps", "du"],
    riskLevel: "low",
    featured: true,
    functionKey: "process-monitor",
    commandFamily: { macos: "top", linux: "top", windows: "taskmgr" },
  },
  {
    id: "15",
    slug: "systeminfo",
    name: "systeminfo",
    aliases: ["windows system", "host info"],
    description: "查看 Windows 主机名、版本、补丁、内存与启动时间等系统信息。",
    category: "系统信息",
    operatingSystems: ["windows"],
    syntax: "systeminfo",
    parameters: [],
    examples: [{ command: "systeminfo", explanation: "输出当前 Windows 系统详细信息" }],
    notes: ["适合快速采集主机基础信息。"],
    relatedCommands: ["ipconfig", "tasklist"],
    riskLevel: "low",
    featured: false,
    functionKey: "system-overview",
    commandFamily: { windows: "systeminfo", macos: "uname -a", linux: "uname -a" },
  },
  {
    id: "16",
    slug: "uname",
    name: "uname",
    aliases: ["kernel info", "os name"],
    description: "查看内核名称、版本和系统架构，是识别 Unix 类系统环境的常用命令。",
    category: "系统信息",
    operatingSystems: ["macos", "linux"],
    syntax: "uname [options]",
    parameters: [
      { flag: "-a", description: "输出全部系统信息" },
      { flag: "-m", description: "显示硬件架构" },
    ],
    examples: [
      { command: "uname -a", explanation: "查看完整系统与内核信息" },
      { command: "uname -m", explanation: "查看系统架构" },
    ],
    notes: ["在脚本中常用于识别运行平台。"],
    relatedCommands: ["df", "du"],
    riskLevel: "low",
    featured: false,
    functionKey: "system-overview",
    commandFamily: { windows: "systeminfo", macos: "uname", linux: "uname" },
  },
  {
    id: "17",
    slug: "df",
    name: "df",
    aliases: ["disk free", "filesystem usage"],
    description: "查看各文件系统磁盘空间使用情况。",
    category: "系统信息",
    operatingSystems: ["macos", "linux"],
    syntax: "df [options]",
    parameters: [
      { flag: "-h", description: "以更易读的方式显示磁盘大小" },
      { flag: "-T", description: "Linux 下显示文件系统类型" },
    ],
    examples: [
      { command: "df -h", explanation: "查看磁盘使用概览" },
      { command: "df -h /", explanation: "查看根分区的空间使用情况" },
    ],
    notes: ["适合排查磁盘满导致的服务异常。"],
    relatedCommands: ["du", "ls"],
    riskLevel: "low",
    featured: false,
    functionKey: "disk-free",
    commandFamily: { macos: "df", linux: "df", windows: "wmic logicaldisk" },
  },
  {
    id: "18",
    slug: "du",
    name: "du",
    aliases: ["disk usage", "folder size"],
    description: "统计目录或文件所占空间，适合定位大文件和大目录。",
    category: "系统信息",
    operatingSystems: ["macos", "linux"],
    syntax: "du [options] [path]",
    parameters: [
      { flag: "-h", description: "以更易读的方式显示结果" },
      { flag: "-s", description: "只显示总计大小" },
      { flag: "-d", description: "限制目录展开深度" },
    ],
    examples: [
      { command: "du -sh .", explanation: "查看当前目录总大小" },
      { command: "du -h -d 1 /var", explanation: "查看 /var 下一级目录大小分布" },
    ],
    notes: ["和 df 的区别在于 df 看分区，du 看目录与文件。"],
    relatedCommands: ["df", "find", "ls"],
    riskLevel: "low",
    featured: true,
    functionKey: "disk-usage",
    commandFamily: { macos: "du", linux: "du", windows: "dir /s" },
  },
];

export function getCategories(commands: CommandEntry[]) {
  return ["全部", ...new Set(commands.map((command) => command.category))];
}

export function getFeaturedCommands(limit = 6) {
  return commandEntries.filter((command) => command.featured).slice(0, limit);
}

export function getRelatedCommands(command: CommandEntry) {
  return command.relatedCommands
    .map((slug) => commandEntries.find((entry) => entry.slug === slug))
    .filter((entry): entry is CommandEntry => Boolean(entry));
}

export function getCrossPlatformComparisons(command: CommandEntry) {
  return (Object.keys(systemMeta) as OperatingSystem[]).map((system) => {
    const currentCommandSupportsSystem = command.operatingSystems.includes(system);
    const exactMatch = currentCommandSupportsSystem
      ? command
      : commandEntries.find((entry) => entry.functionKey === command.functionKey && entry.operatingSystems.includes(system));
    const fallbackName = exactMatch?.name ?? command.commandFamily?.[system] ?? "暂未收录";

    return {
      system,
      slug: exactMatch?.slug,
      name: fallbackName,
      available: Boolean(exactMatch),
      description: exactMatch?.description ?? "当前版本暂未收录该系统下的完整命令条目，可先参考命令名进行扩展。",
    };
  });
}

export function parseSystemParam(value: string | null): OperatingSystem | "all" {
  if (value === "macos" || value === "windows" || value === "linux") {
    return value;
  }

  return "all";
}

export function parseRiskParam(value: string | null): CommandRisk | "all" {
  if (value === "low" || value === "medium" || value === "high") {
    return value;
  }

  return "all";
}

function includesNormalized(source: string, query: string) {
  return source.toLowerCase().includes(query.toLowerCase());
}

function getCommandSearchText(command: CommandEntry) {
  return [command.name, ...command.aliases, command.description, command.category].join(" ").toLowerCase();
}

export function scoreCommandMatch(command: CommandEntry, query: string) {
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    return 1;
  }

  if (command.name.toLowerCase() === normalized) {
    return 120;
  }

  if (command.name.toLowerCase().startsWith(normalized)) {
    return 90;
  }

  if (command.aliases.some((alias) => includesNormalized(alias, normalized))) {
    return 75;
  }

  if (includesNormalized(command.description, normalized)) {
    return 50;
  }

  if (includesNormalized(command.category, normalized)) {
    return 40;
  }

  if (getCommandSearchText(command).includes(normalized)) {
    return 30;
  }

  return 0;
}

export function filterCommands(commands: CommandEntry[], filters: CommandFilters) {
  return [...commands]
    .filter((command) => {
      const queryScore = filters.query ? scoreCommandMatch(command, filters.query) : 1;
      const matchesQuery = queryScore > 0;
      const matchesSystem = filters.system === "all" || command.operatingSystems.includes(filters.system);
      const matchesCategory = filters.category === "全部" || command.category === filters.category;
      const matchesRisk = filters.risk === "all" || command.riskLevel === filters.risk;

      return matchesQuery && matchesSystem && matchesCategory && matchesRisk;
    })
    .sort((left, right) => {
      const scoreDiff = scoreCommandMatch(right, filters.query) - scoreCommandMatch(left, filters.query);
      if (scoreDiff !== 0) {
        return scoreDiff;
      }
      return Number(right.featured) - Number(left.featured) || left.name.localeCompare(right.name);
    });
}
