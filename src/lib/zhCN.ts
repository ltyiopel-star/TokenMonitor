// Comprehensive Simplified Chinese (zh-CN) localization for TokenMonitor.
// Installed once at bootstrap in main.ts and float-ball.ts.
// Updates text node values and UI attributes in-place so Svelte 5 reactivity
// and all upstream unit tests remain intact.

const MONTH_MAP: Record<string, number> = {
  January: 1,
  February: 2,
  March: 3,
  April: 4,
  May: 5,
  June: 6,
  July: 7,
  August: 8,
  September: 9,
  October: 10,
  November: 11,
  December: 12,
  Jan: 1,
  Feb: 2,
  Mar: 3,
  Apr: 4,
  Jun: 6,
  Jul: 7,
  Aug: 8,
  Sep: 9,
  Oct: 10,
  Nov: 11,
  Dec: 12,
};

const EXACT_MAP: Record<string, string> = {
  // Provider & navigation tabs
  All: "全部",
  Usage: "额度",
  Today: "今日",
  WTD: "本周",
  MTD: "本月",
  YTD: "今年",
  "Last 24h": "近 24 小时",
  "Last 7d": "近 7 天",
  "Last month": "近 1 个月",
  "Last year": "近 1 年",
  Day: "按天",
  Week: "按周",
  Mo: "按月",

  // Common buttons & labels
  Cost: "费用",
  "Over budget": "超出预算",
  Tokens: "Token",
  Total: "总计",
  Breakdown: "明细",
  Agents: "代理",
  Main: "主会话",
  Subagents: "子代理",
  main: "主",
  sub: "子",
  Projects: "项目",
  Models: "模型",
  Devices: "设备",
  Calendar: "日历",
  Settings: "设置",
  Back: "返回",
  Retry: "重试",
  Cancel: "取消",
  Continue: "继续",
  "Get Started": "开始使用",
  "Open TokenMonitor": "打开 TokenMonitor",
  Install: "安装",
  "Installing…": "正在安装…",
  "Installing...": "正在安装…",
  Installed: "已安装",
  Download: "下载",
  Skip: "跳过",
  Dismiss: "关闭",
  Copy: "复制",
  Copied: "已复制",
  Clear: "清除",
  "Cleared ✓": "已清除 ✓",
  Failed: "失败",
  Import: "导入",
  Export: "导出",
  Reload: "重新加载",
  "Preparing...": "准备中...",
  "Loading...": "加载中...",
  "Loading…": "加载中…",
  "Loading data...": "正在加载数据...",
  "Loading devices": "正在加载设备",
  "Loading devices…": "正在加载设备…",
  "Loading models": "正在加载模型",
  "No data": "暂无数据",
  "No project": "未归属项目",
  "This device": "本机",
  Manage: "管理",
  Toggle: "切换",
  On: "开启",
  Off: "关闭",
  Auto: "自动",
  None: "无",
  Free: "免费",
  of: "/",

  // Empty period & setup states
  "Clean slate today": "今日暂无用量",
  "Nothing this week yet": "本周暂无用量",
  "Nothing this month yet": "本月暂无用量",
  "No usage yet": "暂无用量",
  "A quiet day": "这一天没有使用记录",
  "No usage data for this period": "该时间段暂无用量数据",
  "No usage data found": "未找到用量数据",
  "Use Claude Code or Codex CLI to start tracking your token usage.":
    "使用 Claude Code 或 Codex CLI 后即可自动统计 Token 用量。",
  "Install Claude Code CLI to start tracking usage.":
    "安装 Claude Code CLI 以开始统计用量。",
  "Install Codex CLI to start tracking usage.":
    "安装 Codex CLI 以开始统计用量。",
  "Install Cursor IDE to start tracking usage.":
    "安装 Cursor IDE 以开始统计用量。",
  "Install the provider to start tracking usage.":
    "安装对应工具以开始统计用量。",

  // Warnings & errors
  "Usage warning": "用量提示",
  "Dismiss warning": "关闭提示",
  "Refresh failed": "刷新失败",
  "Dismiss refresh error": "关闭刷新错误",
  "Couldn't refresh usage. Showing last known data.":
    "无法刷新用量，当前显示最近一次缓存数据。",
  "Failed to load data": "加载数据失败",
  "Failed to load devices": "加载设备列表失败",
  "Failed to load monthly usage.": "加载月度用量失败。",
  "Failed to fetch rate limits.": "获取限额数据失败。",
  "Mixed usage sources": "混合用量来源",
  "Using legacy usage calculation": "正在使用旧版用量统计方式",

  // Statusline & rate limits
  "Statusline needs attention": "状态栏脚本需要修复",
  "Reinstall the statusline to restore live updates.":
    "重新安装状态栏脚本以恢复实时额度更新。",
  "Reinstall statusline": "重新安装状态栏",
  "Reinstalling…": "正在重新安装…",
  "Live rate limits are off": "实时限额监控已关闭",
  "Turn this on to see live rate-limit percentages. TokenMonitor asks Claude Code for them locally — no prompt, no extra API call.":
    "开启后即可查看实时限额百分比。TokenMonitor 仅在本地向 Claude Code 获取状态，不消耗对话也不产生额外 API 调用。",
  "Enable rate limits": "开启限额监控",
  "Rate-limited": "已触发限流",
  "Rate limits unavailable": "暂无法获取限额",
  "Unable to load rate limit data right now.": "当前无法加载限额数据。",
  "Unable to load rate limits right now.": "当前无法加载限额数据。",
  "No current usage": "当前暂无用量",
  "No rate limit data": "暂无限额数据",
  "No active rate limit windows were returned for this provider.":
    "该工具暂未返回活跃的限额窗口。",
  "Usage is being recorded, but this integration has not emitted rate-limit metadata yet.":
    "用量正在记录中，但该工具尚未上报限额元数据。",
  "Usage is being recorded, but this Codex session has not emitted rate-limit metadata yet.":
    "用量正在记录中，但当前 Codex 会话尚未上报限额元数据。",
  "No Cursor usage data available. Make sure Cursor IDE is signed in on this machine.":
    "暂无 Cursor 用量数据，请确认本机已登录 Cursor IDE。",
  "No Kimi rate-limit data available. Make sure Kimi Code CLI is signed in on this machine.":
    "暂无 Kimi 限额数据，请确认本机已登录 Kimi Code CLI。",
  "No Gemini quota data available. Sign in to Gemini CLI with Google, or keep Antigravity running.":
    "暂无 Gemini 额度数据，请在 Gemini CLI 登录 Google 账号，或保持 Antigravity 运行。",

  // Rate limit window labels (from Rust backend & frontend)
  "Session (5hr)": "会话限额 (5小时)",
  "Weekly (7 day)": "每周限额 (7天)",
  "Weekly Sonnet": "每周 Sonnet",
  "Weekly Opus": "每周 Opus",
  "Weekly Fable": "每周 Fable",
  "Weekly OAuth Apps": "每周 OAuth 应用",
  "Weekly Cowork": "每周 Cowork",
  "Daily": "每日限额",
  "Weekly": "每周限额",
  "Monthly": "每月限额",
  "5-hour": "5 小时限额",
  "7-day": "7 天限额",
  "Included": "套餐内额度",
  "On-demand": "按量计费",
  "On-demand spend limit": "按量消费上限",
  "Extra Usage": "额外用量",
  "Monthly overuse budget": "每月超额预算",
  Resets: "重置额度",
  Reset: "重置",
  "Resetting...": "正在重置...",
  "Retrying...": "正在重试...",
  "Awaiting refresh": "等待刷新",
  "on pace": "节奏正常",
  Recommended: "建议进度",
  "Included in the plan": "包含在订阅套餐内",
  "Plan budget at API prices (rough until more usage is recorded)":
    "按 API 单价折算的套餐预算（记录更多用量后会更准确）",
  "Estimated from tracked spend": "根据已记录消耗估算",
  "Estimated: Claude Code is signed out": "估算值：Claude Code 未登录",
  "Estimated: no live reading": "估算值：暂无实时读数",
  "Claude Code is signed out": "Claude Code 未登录",
  "Sign in": "登录",
  "Sign in to Claude Code": "登录 Claude Code",
  "Waiting for browser…": "等待浏览器完成登录…",
  "Unlimited credits": "无限积分",
  "Credits available": "有可用积分",
  "No credits": "无剩余积分",
  "Data: codex-reset.com": "数据来源：codex-reset.com",
  "No live limit reading. Each bar is the last real reading plus the spend since, priced at the budget TokenMonitor learned for each model.":
    "当前无实时限额读数，进度条由上次真实读数加上之后的消耗估算得出。",
  "Opens Claude Code's sign-in in your browser. Same as running `claude auth login`; works when you use Claude Code only from the desktop app.":
    "在浏览器中打开 Claude Code 登录页（等同于运行 claude auth login）。",

  // Metrics & file edits
  "File edits": "文件改动",
  "Share of lines added + removed": "增删代码行占比",
  "No observed file edits": "暂无文件改动记录",
  "Observed file edits grouped by file type. Other includes data and unrecognized files. Session purpose and token use are not inferred from edits.":
    "按文件类型统计观测到的文件改动（“其他”含数据及未识别类型）。",
  "Sessions with observed file edits. Their cost includes all work within those sessions.":
    "包含文件改动的会话，其费用涵盖这些会话内的全部消耗。",
  "Sessions with no working directory": "无工作目录的会话",

  // Charts & navigation
  "Usage chart": "用量图表",
  "Hide the total line": "隐藏总计折线",
  "Show the total line": "显示总计折线",
  "Show cost": "显示费用",
  "Show tokens": "显示 Token",
  "By model": "按模型分组",
  "By device": "按设备分组",
  "By project": "按项目分组",
  "Show bar chart": "柱状图",
  "Show line chart": "折线图",
  "Show pie chart": "饼图",
  "Previous period": "上一周期",
  "Return to current period": "回到当前周期",
  "Next period": "下一周期",
  "MONTHLY USAGE": "本月总用量",

  // Devices & SSH
  "No device data": "暂无设备数据",
  "Configure SSH hosts in Settings to see remote device costs.":
    "在“设置”中配置 SSH 主机后即可查看远程设备用量。",
  "Sync All": "全部同步",
  "Syncing...": "同步中...",
  "Syncing…": "同步中…",
  "Test All": "全部测试",
  "Testing…": "测试中…",
  "Test connection": "测试连接",
  "Test passed": "连接成功",
  "Test failed": "连接失败",
  online: "在线",
  offline: "离线",
  syncing: "同步中",
  error: "错误",
  unknown: "未知",
  "Remote Devices": "远程设备",
  "SSH Hosts": "SSH 主机",
  "SSH hosts": "SSH 主机",
  "Sync selected hosts and include their usage.": "同步选中主机并将其用量计入统计。",
  "No hosts found in ~/.ssh/config": "未在 ~/.ssh/config 中找到主机",
  "Auto Sync": "自动同步",
  "Auto Sync devices": "自动同步设备",
  "Include synced devices in your usage.": "将已同步设备的用量计入总统计。",
  "Saved include preference": "已保存统计偏好",
  "No Auto Sync devices found": "未找到自动同步设备",

  // Onboarding & Permissions
  "Grant Permissions": "授予权限",
  "All permissions ready": "全部权限已就绪",
  "Both ready. Tap Continue when you are.": "两项均已就绪，点击“继续”进入下一步。",
  "Read-only access to your CLI usage logs, plus a small statusline script Claude Code calls on every prompt. Everything stays local.":
    "仅只读访问本地 CLI 用量日志，并可选安装轻量状态栏脚本。所有数据均保留在本机。",
  "Almost there. One more to go.": "快完成了，还差最后一项。",
  "Welcome back. Updated and ready.": "欢迎回来，已更新就绪。",
  "Your coding agents' usage, in the menu bar.": "在系统托盘实时掌握 AI 编程工具的用量与额度。",
  "Live cost & tokens": "实时费用与 Token",
  "Updated continuously from local session logs.": "持续从本地会话日志自动更新。",
  "Live rate-limit windows": "实时限额窗口",
  "5-hour and weekly windows from a tiny local statusline.":
    "通过本地状态栏脚本实时获取 5 小时与每周限额。",
  "Stays on this device": "纯本地隐私安全",
  "No account, no cloud sync, no telemetry.": "无需注册账号，无云端上传，无遥测追踪。",
  "What's New": "更新亮点",
  Highlights: "主要更新",
  "Current version": "当前版本",
  "App Data Access": "本地日志访问",
  "Read your CLI session logs": "读取本地 CLI 会话日志",
  "Track Claude Code & Codex token usage": "统计 Claude Code 与 Codex 的 Token 用量",
  "Compute cost, models, and time windows": "计算费用、模型分布与时间窗口",
  Authorized: "已授权",
  "Allow Access": "允许访问",
  "Open System Settings": "打开系统设置",
  "Opening Settings…": "正在打开设置…",
  "Requesting…": "正在请求…",
  "Claude Statusline": "Claude 状态栏脚本",
  "Claude statusline": "Claude 状态栏脚本",
  "Live 5-hour and weekly windows": "实时 5 小时与每周限额窗口",
  "Adds a small entry to ~/.claude/settings.json":
    "在 ~/.claude/settings.json 中添加一条轻量配置",
  "Runs a local script — no Keychain, no network call":
    "仅运行本地脚本 — 不读取钥匙串、不发起网络请求",
  "Cursor IDE": "Cursor IDE",
  "Track Cursor usage and rate limits": "统计 Cursor 用量与限额",
  "Auto-detected from Cursor IDE login": "自动检测本机 Cursor IDE 登录状态",
  Connected: "已连接",
  "Not connected": "未连接",
  "Not connected — set up in Settings": "未连接 — 可稍后在设置中配置",
  "You're all set": "全部设置完成",
  "TokenMonitor will start tracking your usage in the background. You can revisit any of these settings from the gear icon in the footer.":
    "TokenMonitor 将在后台持续统计你的用量，随时可通过底部齿轮图标修改设置。",
  Allowed: "已允许",
  Enabled: "已启用",
  Configured: "已配置",
  "After welcome": "完成引导后生效",
  "Pending install": "待安装",
  "Banner only": "仅应用内横幅提示",
  "Session logs": "会话日志",
  "Launch at login": "开机自启",
  "SSH remote devices": "SSH 远程设备",
  "Codex reset watch": "Codex 重置预测",

  // Settings sections & rows
  Appearance: "外观",
  Theme: "主题",
  Light: "浅色",
  Dark: "深色",
  System: "跟随系统",
  "Display Size": "界面缩放",
  "Brand Theming": "品牌主题色",
  "Glass Effect": "毛玻璃效果",

  "Status Displays": "状态展示",
  "Menu Bar": "托盘栏",
  "Floating Ball": "桌面悬浮球",
  "Menu Bar Bars": "托盘进度条",
  Bars: "进度条",
  "Floating Ball Bars": "悬浮球进度条",
  "Show Percentages": "显示百分比",
  Format: "显示格式",
  "Show Cost": "显示费用",
  Precision: "金额精度",
  "Floating status widget": "桌面悬浮状态球",
  "Toggle floating status widget": "展开/收起桌面悬浮状态球",

  Display: "显示设置",
  "Default Provider": "默认工具",
  "Default Period": "默认周期",
  "Period Mode": "统计周期模式",
  "To date": "自然周期",
  Rolling: "滚动周期",
  "Daily Plan": "每日配额计划",
  "Daily Cap": "每日占比上限",
  Currency: "货币单位",
  "Cost Alert": "费用预警",
  "Breakdown by project and the chart's P (by project) split":
    "按项目拆分明细，并在图表中启用按项目分组",
  "Weekly limits pace against today's planned share instead of elapsed time":
    "周限额按每日计划占比衡量进度，而非按自然流逝时间",
  "Most of a weekly limit one day's plan asks for (×0.75 on weekends)":
    "单日计划最多分配的周限额比例（周末自动 ×0.75）",

  Visibility: "显示与过滤",
  "Header Tabs": "顶部标签页",
  "Header tabs visibility": "顶部标签页显示设置",
  "Enable at least one tab to see the preview.": "请至少启用一个标签页以查看预览。",
  "At least one tab must stay visible.": "至少需保留一个可见标签页。",
  "Couldn't load models. Collapse and expand to retry.":
    "无法加载模型列表，请收起后重新展开重试。",
  "No models discovered yet": "暂未发现已使用的模型",

  Integrations: "工具集成",
  "Official API Key": "官方 API Key",
  "Official API key": "官方 API Key",
  "Preferred path. Create an Admin API key in Cursor Dashboard settings, then paste it here.":
    "推荐方式：在 Cursor 后台设置中创建 Admin API Key 并粘贴到此处。",
  "click me to find your cursor API key": "点此前往获取 Cursor API Key",
  Disconnect: "断开连接",
  "In Cursor Dashboard, open Settings → Advanced → Admin API Keys.":
    "在 Cursor 后台打开 Settings → Advanced → Admin API Keys。",
  "Waiting for Cursor...": "等待 Cursor 响应...",
  "Open Cursor to refresh token": "打开 Cursor 以刷新令牌",
  "Headless Claude Code": "无头模式 Claude Code",
  "Records claude -p --no-session-persistence runs, which write no session log. Turning this on adds four OpenTelemetry variables to the env of Claude's settings.json (backed up first); turning it off removes them. Requests made while TokenMonitor is closed are not recorded.":
    "用于记录不写会话日志的 claude -p --no-session-persistence 调用。开启时会自动备份并在 Claude 的 settings.json 中写入 OpenTelemetry 本地环境变量，关闭时自动移除。",
  "Scripts that isolate settings": "隔离配置的脚本用法",
  "Codex Reset Watch": "Codex 重置预测",
  "Uses codex-reset.com's 24h/48h reset forecast to adjust Codex daily recommendations. Checks at most every 10 min while shown; unavailable or expired forecasts use the normal plan. Community estimates, not announcements; no usage or account data is sent.":
    "参考 codex-reset.com 的 24h/48h 重置概率预测来调整 Codex 每日建议用量（纯社区估算，不上传任何账号或用量数据）。",
  "Turn on": "开启",
  "Turn off": "关闭",
  Unavailable: "不可用",
  "Port busy": "端口被占用",
  Conflict: "配置冲突",

  "Launch at Login": "开机自动启动",
  "Show Dock Icon": "显示程序坞图标",
  Refresh: "刷新间隔",
  "Debug Logging": "调试日志",
  Cache: "本地缓存",
  "Choose Folder…": "选择文件夹…",
  "Choose a destination folder": "选择导出目标文件夹",

  Updates: "软件更新",
  "Automatic Updates": "自动检查更新",
  "Current Version": "当前版本",
  Channel: "更新通道",
  Official: "官方正式版",
  "Michael-OvO/TokenMonitor (official)": "Michael-OvO/TokenMonitor（官方）",
  "Last Checked": "上次检查",
  "Check for updates": "检查更新",
  "Checking…": "正在检查…",
  "Unable to check": "无法检查更新",
  "Up to date": "已是最新",
  "Not checked yet": "尚未检查",
  "Update failed": "更新失败",

  "Privacy & Permissions": "隐私与权限",
  Permissions: "权限管理",
  "Quit TokenMonitor": "退出 TokenMonitor",

  // Relative time & misc
  "just now": "刚刚",
  cached: "缓存",
  never: "从未",
  "Nothing to export yet": "暂无可导出的数据",
  "No usage records found in that file": "该文件中未找到用量记录",
};

const UNIT_ZH: Record<string, string> = {
  wk: "周",
  day: "天",
  hr: "小时",
  mo: "月",
};

const NOUN_ZH: Record<string, string> = {
  model: "模型",
  device: "设备",
  project: "项目",
};

function translateDuration(raw: string): string {
  return raw
    .replace(/(\d+)\s*w\b/g, "$1周")
    .replace(/(\d+)\s*d\b/g, "$1天")
    .replace(/(\d+)\s*h\b/g, "$1小时")
    .replace(/(\d+)\s*m\b/g, "$1分")
    .replace(/(\d+)\s*s\b/g, "$1秒");
}

function translateMonthDay(raw: string): string {
  const m = raw.match(/^([A-Z][a-z]{2,8})\s+(\d{1,2})(?:,\s*(\d{1,2}:\d{2})\s*(AM|PM))?$/);
  if (!m) return raw;
  const monthNum = MONTH_MAP[m[1]];
  if (!monthNum) return raw;
  const day = m[2];
  if (m[3] && m[4]) {
    const mer = m[4] === "AM" ? "上午" : "下午";
    return `${monthNum}月${day}日 ${mer}${m[3]}`;
  }
  return `${monthNum}月${day}日`;
}

function translateBudgetUnit(unit: string): string {
  if (UNIT_ZH[unit]) return UNIT_ZH[unit];
  const m = unit.match(/^(\d+)(wk|w|d|h|m)$/);
  if (!m) return unit;
  const suffixMap: Record<string, string> = {
    wk: "周",
    w: "周",
    d: "天",
    h: "小时",
    m: "分钟",
  };
  return `${m[1]}${suffixMap[m[2]] ?? m[2]}`;
}

export function translateText(input: string): string {
  if (!input) return input;
  const trimmed = input.trim();
  if (!trimmed) return input;

  // Fast skip if already contains Chinese and no obvious mixed English pattern
  const exact = EXACT_MAP[trimmed];
  if (exact !== undefined) {
    const leading = input.match(/^\s*/)?.[0] ?? "";
    const trailing = input.match(/\s*$/)?.[0] ?? "";
    return `${leading}${exact}${trailing}`;
  }

  let out = trimmed;

  // Compound dot-separated lines like "Resets in 5h · $8–8.2 / 5h"
  if (out.includes(" · ")) {
    const parts = out.split(" · ");
    let changed = false;
    const translated = parts.map((p) => {
      const tp = translateSingleSegment(p);
      if (tp !== p) changed = true;
      return tp;
    });
    if (changed) {
      const leading = input.match(/^\s*/)?.[0] ?? "";
      const trailing = input.match(/\s*$/)?.[0] ?? "";
      return `${leading}${translated.join(" · ")}${trailing}`;
    }
  }

  const single = translateSingleSegment(out);
  if (single !== out) {
    const leading = input.match(/^\s*/)?.[0] ?? "";
    const trailing = input.match(/\s*$/)?.[0] ?? "";
    return `${leading}${single}${trailing}`;
  }

  return input;
}

function translateSingleSegment(s: string): string {
  if (EXACT_MAP[s] !== undefined) return EXACT_MAP[s];

  let m: RegExpMatchArray | null;

  // Percentages used
  if ((m = s.match(/^(\d+(?:\.\d+)?)%\s*used$/))) {
    return `已用 ${m[1]}%`;
  }

  // Resets in ...
  if ((m = s.match(/^Resets in (.+?)( \(stale\))?$/))) {
    return `${translateDuration(m[1])}后重置${m[2] ? "（已过期）" : ""}`;
  }

  // Retry in ...
  if ((m = s.match(/^Retry in (.+?)\.?$/))) {
    return `${translateDuration(m[1])}后重试`;
  }

  // ETA to limit
  if ((m = s.match(/^limit in ~(.+)$/))) {
    return `预计约 ${translateDuration(m[1])} 后触顶`;
  }

  // Pace labels
  if ((m = s.match(/^(\d+(?:\.\d+)?)% under$/))) {
    return `低于节奏 ${m[1]}%`;
  }
  if ((m = s.match(/^(\d+(?:\.\d+)?)% over$/))) {
    return `超出节奏 ${m[1]}%`;
  }

  // Relative time
  if ((m = s.match(/^(\d+)s ago$/))) return `${m[1]}秒前`;
  if ((m = s.match(/^(\d+)m ago$/))) return `${m[1]}分钟前`;
  if ((m = s.match(/^(\d+)h ago$/))) return `${m[1]}小时前`;
  if ((m = s.match(/^(\d+)d ago$/))) return `${m[1]}天前`;
  if ((m = s.match(/^cached · (.+)$/))) return `缓存 · ${translateSingleSegment(m[1])}`;
  if (s === "cached ·") return "缓存 ·";

  // Reset timeline & counts
  if ((m = s.match(/^(\d+) available$/))) return `可用 ${m[1]} 次`;
  if ((m = s.match(/^·?\s*next in (.+)$/))) {
    const prefix = s.startsWith("·") ? "· " : "";
    return `${prefix}下次 ${translateDuration(m[1])}后`;
  }
  if ((m = s.match(/^([A-Z][a-z]{2}\s+\d{1,2})\s*·\s*(.+)$/))) {
    return `${translateMonthDay(m[1])} · ${translateDuration(m[2])}`;
  }
  if ((m = s.match(/^([A-Z][a-z]{2}\s+\d{1,2})$/))) {
    return translateMonthDay(m[1]);
  }
  if ((m = s.match(/^·\s*(\d+[wdhms])$/))) {
    return `· ${translateDuration(m[1])}`;
  }
  if ((m = s.match(/^(\d+[wdhms])$/))) {
    return translateDuration(m[1]);
  }
  if ((m = s.match(/^expires (.+)$/))) {
    return `到期：${translateMonthDay(m[1])}`;
  }
  if ((m = s.match(/^granted (.+)$/))) {
    return `发放：${translateMonthDay(m[1])}`;
  }

  // Budget per span: "$8–8.2 / 5h" or "$20 / wk"
  if ((m = s.match(/^([^\s/].*?)\s*\/\s*(wk|day|hr|mo|\d+(?:wk|w|d|h|m))$/))) {
    return `${m[1]} / ${translateBudgetUnit(m[2])}`;
  }

  // Calendar Month Year: "December 2026"
  if ((m = s.match(/^([A-Z][a-z]+)\s+(\d{4})$/))) {
    const mn = MONTH_MAP[m[1]];
    if (mn) return `${m[2]}年${mn}月`;
  }

  // Metrics & Breakdown lines
  if ((m = s.match(/^(.+?)\s+in$/))) return `输入 ${m[1]}`;
  if ((m = s.match(/^(.+?)\s+out$/))) return `输出 ${m[1]}`;
  if ((m = s.match(/^(.+?)\s+cache$/))) return `缓存 ${m[1]}`;
  if ((m = s.match(/^(\d+)%\s+subagents$/))) return `子代理 ${m[1]}%`;
  if ((m = s.match(/^(\d+)\s+files$/))) return `${m[1]} 个文件`;
  if ((m = s.match(/^from (\d+) of (\d+) sessions$/))) {
    return `来自 ${m[1]}/${m[2]} 个会话`;
  }
  if ((m = s.match(/^(.+?) of cost$/))) {
    return `占总费用 ${m[1]}`;
  }
  if ((m = s.match(/^code (.+)$/))) return `代码 ${m[1]}`;
  if ((m = s.match(/^docs (.+)$/))) return `文档 ${m[1]}`;
  if ((m = s.match(/^config (.+)$/))) return `配置 ${m[1]}`;
  if ((m = s.match(/^other (.+)$/))) return `其他 ${m[1]}`;
  if ((m = s.match(/^(.+?) remaining$/))) return `剩余 ${m[1]}`;

  // Charts
  if ((m = s.match(/^Cost by (model|device|project)$/))) {
    return `按${NOUN_ZH[m[1]]}统计费用`;
  }
  if ((m = s.match(/^Tokens by (model|device|project)$/))) {
    return `按${NOUN_ZH[m[1]]}统计 Token`;
  }
  if ((m = s.match(/^Cost share by (model|device|project)$/))) {
    return `按${NOUN_ZH[m[1]]}费用占比`;
  }

  // Counts & status
  if ((m = s.match(/^(\d+) of (\d+)$/))) return `${m[1]} / ${m[2]}`;
  if ((m = s.match(/^(\d+) of (\d+) permissions enabled$/))) {
    return `已启用 ${m[1]} / ${m[2]} 项权限`;
  }
  if ((m = s.match(/^(\d+) hidden$/))) return `已隐藏 ${m[1]} 个`;
  if ((m = s.match(/^Update v(.+) available$/))) return `发现新版本 v${m[1]}`;
  if ((m = s.match(/^v(.+) available$/))) return `发现新版本 v${m[1]}`;
  if ((m = s.match(/^Installing v?(.+)$/))) return `正在安装 ${m[1]}`;
  if ((m = s.match(/^(Download|Install) v(.+)$/))) {
    return `${m[1] === "Download" ? "下载" : "安装"} v${m[2]}`;
  }
  if ((m = s.match(/^Reloaded (\d+)$/))) return `已重载 ${m[1]} 项`;
  if ((m = s.match(/^Synced (.+)$/))) {
    return `同步于 ${translateSingleSegment(m[1])}`;
  }
  if ((m = s.match(/^(\d+) devices? enabled$/))) return `已启用 ${m[1]} 台设备`;
  if ((m = s.match(/^(\d+) of (\d+) SSH hosts connected$/))) {
    return `已连接 ${m[1]} / ${m[2]} 台 SSH 主机`;
  }
  if ((m = s.match(/^Finished syncing in (.+)$/))) {
    return `同步完成（用时 ${translateDuration(m[1])}）`;
  }
  if ((m = s.match(/^Failed: (.+)$/))) return `失败：${m[1]}`;
  if ((m = s.match(/^\+(\d+) smaller sessions$/))) return `另有 ${m[1]} 个较小会话`;
  if ((m = s.match(/^\+(\d+) more projects$/))) return `另有 ${m[1]} 个项目`;
  if ((m = s.match(/^\+(\d+) more →$/))) return `另有 ${m[1]} 台 →`;
  if ((m = s.match(/^Untitled · (.+)$/))) return `未命名 · ${m[1]}`;
  if ((m = s.match(/^(.+?) not installed$/))) return `未安装 ${m[1]}`;
  if ((m = s.match(/^On · (.+)$/))) return `已开启 · ${translateSingleSegment(m[1])}`;
  if ((m = s.match(/^(.+?) credits$/))) return `${m[1]} 积分`;
  if ((m = s.match(/^Show (.+) tab$/))) return `显示 ${m[1]} 标签页`;
  if ((m = s.match(/^Hide (.+) tab$/))) return `隐藏 ${m[1]} 标签页`;
  if ((m = s.match(/^Sync and include (.+)$/))) return `同步并统计 ${m[1]}`;
  if ((m = s.match(/^Include (.+) in usage$/))) return `将 ${m[1]} 计入统计`;
  if ((m = s.match(/^Test connection to (.+)$/))) return `测试连接到 ${m[1]}`;

  // Complex tooltip & banner patterns
  if ((m = s.match(/^~(\d+)% of this window isn't in local logs$/))) {
    return `此窗口约 ${m[1]}% 的用量未记录在本地日志中`;
  }
  if (
    (m = s.match(
      /^Recommended today: (.+?) of this limit\. Used today: (.+?)\.$/,
    ))
  ) {
    return `今日建议用量：${m[1]} · 今日已用：${m[2]}`;
  }
  if ((m = s.match(/^24h (\d+)%$/))) return `24小时 ${m[1]}%`;
  if ((m = s.match(/^48h (\d+)%$/))) return `48小时 ${m[1]}%`;
  if (
    (m = s.match(
      /^Saved (.+?) records from (\d+) sources? → (.+)$/,
    ))
  ) {
    return `已保存 ${m[1]} 条记录（来自 ${m[2]} 个来源）→ ${m[3]}`;
  }
  if (
    (m = s.match(
      /^Imported (.+?) records · (.+?) new · (.+?) deduplicated(.*)$/,
    ))
  ) {
    return `已导入 ${m[1]} 条记录 · 新增 ${m[2]} · 去重 ${m[3]}`;
  }
  if ((m = s.match(/^(\d[\d,]*) lines? skipped$/))) {
    return `跳过 ${m[1]} 行`;
  }
  if ((m = s.match(/^Port (\d+) is in use(.*)$/))) {
    return `端口 ${m[1]} 已被占用${m[2]}`;
  }

  return s;
}

const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "CODE", "PRE", "NOSCRIPT"]);
const TRANSLATED_ATTRS = ["title", "aria-label", "placeholder"] as const;

let isTranslating = false;

function shouldSkipTextNode(node: Text): boolean {
  const parent = node.parentElement;
  if (!parent) return true;
  if (SKIP_TAGS.has(parent.tagName)) return true;
  return false;
}

function translateTextNode(node: Text): void {
  if (shouldSkipTextNode(node)) return;
  const orig = node.nodeValue;
  if (!orig) return;
  const next = translateText(orig);
  if (next !== orig) {
    node.nodeValue = next;
  }
}

function translateElementAttrs(el: Element): void {
  for (const attr of TRANSLATED_ATTRS) {
    const val = el.getAttribute(attr);
    if (!val) continue;
    const next = translateText(val);
    if (next !== val) {
      el.setAttribute(attr, next);
    }
  }
}

function translateSubtree(root: Node): void {
  if (root.nodeType === Node.TEXT_NODE) {
    translateTextNode(root as Text);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) {
    return;
  }
  if (root.nodeType === Node.ELEMENT_NODE) {
    translateElementAttrs(root as Element);
  }
  const walker = document.createTreeWalker(
    root,
    NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
  );
  let cur: Node | null = walker.nextNode();
  while (cur) {
    if (cur.nodeType === Node.TEXT_NODE) {
      translateTextNode(cur as Text);
    } else if (cur.nodeType === Node.ELEMENT_NODE) {
      translateElementAttrs(cur as Element);
    }
    cur = walker.nextNode();
  }
}

export function installZhCN(): void {
  if (typeof document === "undefined") return;
  document.documentElement.lang = "zh-CN";

  const runSafe = (fn: () => void) => {
    if (isTranslating) return;
    isTranslating = true;
    try {
      fn();
    } finally {
      isTranslating = false;
    }
  };

  const root = document.body ?? document.documentElement;
  runSafe(() => translateSubtree(root));

  const observer = new MutationObserver((mutations) => {
    runSafe(() => {
      for (const m of mutations) {
        if (m.type === "characterData" && m.target.nodeType === Node.TEXT_NODE) {
          translateTextNode(m.target as Text);
        } else if (m.type === "attributes" && m.target.nodeType === Node.ELEMENT_NODE) {
          translateElementAttrs(m.target as Element);
        } else if (m.type === "childList") {
          for (const added of m.addedNodes) {
            translateSubtree(added);
          }
        }
      }
    });
  });

  observer.observe(root, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: [...TRANSLATED_ATTRS],
  });
}
