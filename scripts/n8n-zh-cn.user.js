// ==UserScript==
// @name         n8n 简体中文
// @namespace    https://github.com/asiananlee/zh-cn-userscripts
// @version      0.1.0
// @description  n8n 控制台与工作流编辑器的简体中文界面（含官方节点介绍与核心节点参数），优化本机简体字体；保留用户内容、代码和凭据。
// @author       asiananlee
// @license      MIT
// @homepageURL  https://github.com/asiananlee/zh-cn-userscripts
// @supportURL   https://github.com/asiananlee/zh-cn-userscripts/issues
// @match        https://*.app.n8n.cloud/*
// @match        https://*.n8n.cloud/*
// @match        http://localhost/*
// @match        http://127.0.0.1/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

/*
 * 最后核对：2026-12-03
 * 覆盖范围：n8n 登录后控制台与工作流编辑器全量界面（官方云版 *.app.n8n.cloud / *.n8n.cloud 与本地 localhost / 127.0.0.1；自部署实例用户请在 Tampermonkey 脚本设置「用户匹配」中添加自己的域名），涵盖全局侧边栏/横幅/新建菜单/命令面板/帮助与关于弹窗、AI Assistant 引导页、概览与个人空间（工作流、Agents、凭据、执行记录、变量、数据表列表及数据表详情页）、洞察统计、工作流编辑器（顶栏、画布控制栏、节点与工作流操作菜单、工作流设置弹窗、底部日志面板、执行历史回放、评估引导、新增节点面板全部分类与全部 584 条官方内置节点介绍、节点详情弹窗 NDV 通用界面及 60 个高频核心节点动作与参数），以及全部 18 个设置页及深入子页（个人资料与安全弹窗、用户、角色、身份认证/SSO/LDAP、实例级 MCP、Assistant、Agents、Context 偏好与技能、Chat、n8n API、社区节点、安全策略、外部密钥、环境、日志流、OpenTelemetry、迁移报告及规则详情、套餐与用量）。同时在根节点设置 lang="zh-CN" 与纯本机系统简体中文字体回退（不联网加载外部字体，保留代码等宽字体与图标）。
 * 已知未覆盖：社区版被锁定的企业版付费配置表单（变量编辑表、SSO/LDAP 表单、外部密钥、环境、日志流、洞察详细图表）；默认关闭的 Chat 启用后运行态配置；提交保存、删除、发布、撤销密钥等写入操作后的服务端 Toast 与报错；未退出登录验证的登录/找回密码页；除 60 个核心节点外其余数百个第三方服务节点内部专属参数；2,981 个在线社区节点的非通用自定义简介；外部站外页面（n8n.io、docs.n8n.io）。
 * 不翻译：工作流自定义名称、凭据名称与密钥、数据表名称/自定义列名/AG Grid 单元格数据、用户姓名与邮箱、实例 ID、节点自定义名称与便签正文、代码与表达式编辑器正文、执行输出 JSON 与日志正文、环境变量名、第三方应用与品牌名、通用技术缩写（API、JSON、HTTP、URL、MCP、OTLP、OAuth2 等）、HTTP 方法与快捷键、网址、数字与容量单位。
 * 调试默认关闭：将 localStorage 的 n8n.zhCN.debug 设为 '1' 后刷新；删除该键或设为 '0' 后刷新关闭。
 * 调试时，控制台只列出有漏译的页面分区和控件类型，每个位置组合只列一次，每次加载最多 100 条。
 */
(() => {
  'use strict';

  if (window.top !== window.self) return;
  const instance = Symbol.for('n8n.zhCN.0.1.0');
  if (window[instance]) return;
  window[instance] = true;

  // 仅在文档根节点设置简体中文语言标记与纯本机系统字体回退，不联网加载字体，不改动布局与代码/图标字体。
  const SYSTEM_ZH_FONT = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", "Noto Sans CJK SC", "Source Han Sans SC", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  function applySystemFont() {
    const root = document.documentElement;
    if (!root) return;
    if (root.lang !== 'zh-CN') root.lang = 'zh-CN';
    if (!root.style.fontFamily.includes('PingFang SC')) root.style.fontFamily = SYSTEM_ZH_FONT;
  }
  applySystemFont();

  // 1. 公共词典：全站导航、弹窗、通用控件、节点面板分类、官方 584 条节点介绍精确词条及高频核心节点动作与参数。
  const COMMON_EXACT = new Map([
    // 页面标题
    ['n8n.io - Workflow Automation', 'n8n - 工作流自动化'],
    ['n8n Assistant - n8n', 'n8n 助手 - n8n'],
    ['Workflows - n8n', '工作流 - n8n'],
    ['Agents - n8n', 'Agents - n8n'],
    ['Credentials - n8n', '凭据 - n8n'],
    ['Executions - n8n', '执行记录 - n8n'],
    ['Variables - n8n', '变量 - n8n'],
    ['Data tables - n8n', '数据表 - n8n'],
    ['Insights - n8n', '洞察 - n8n'],
    ['Profile & preferences - n8n', '个人资料与偏好 - n8n'],
    ['Users - n8n', '用户 - n8n'],
    ['Roles - n8n', '角色 - n8n'],
    ['Authentication - n8n', '身份认证 - n8n'],
    ['Single Sign-On - n8n', '单点登录 - n8n'],
    ['LDAP - n8n', 'LDAP - n8n'],
    ['Instance-level MCP - n8n', '实例级 MCP - n8n'],
    ['Assistant - n8n', '助手 - n8n'],
    ['Context - n8n', '上下文 - n8n'],
    ['Preferences - n8n', '偏好 - n8n'],
    ['Skills - n8n', '技能 - n8n'],
    ['Chat - n8n', '聊天 - n8n'],
    ['API - n8n', 'API - n8n'],
    ['Community nodes - n8n', '社区节点 - n8n'],
    ['Policies - n8n', '安全策略 - n8n'],
    ['External secrets - n8n', '外部密钥 - n8n'],
    ['Environments - n8n', '环境 - n8n'],
    ['Log streaming - n8n', '日志流 - n8n'],
    ['OpenTelemetry - n8n', 'OpenTelemetry - n8n'],
    ['Migration report - n8n', '迁移报告 - n8n'],
    ['Plan & usage - n8n', '套餐与用量 - n8n'],

    // 全局导航、横幅、浮层与命令面板
    ['Add new item', '新建项'],
    ['Open command palette', '打开命令面板'],
    ['Toggle sidebar', '展开/收起侧边栏'],
    ['New chat', '新对话'],
    ['Overview', '概览'],
    ['Personal', '个人空间'],
    ['Templates', '模板'],
    ['Insights', '洞察'],
    ['Help', '帮助'],
    ['Settings', '设置'],
    ['Sign out', '退出登录'],
    ['Dismiss', '关闭提示'],
    ['Close', '关闭'],
    ['Close dialog', '关闭弹窗'],
    ['Close this dialog', '关闭此弹窗'],
    ['Settings > Migration Report', '设置 > 迁移报告'],
    ['Get ready for n8n 3.0: see which workflows need changes in', '为 n8n 3.0 做好准备：查看需要修改的工作流，请前往'],
    ['Introducing n8n Agents', '全新推出 n8n Agents'],
    ['Discover a new type of agent in n8n, plus learn how to skip credential setup with Gateway credits', '探索 n8n 中的新型 Agent，了解如何使用 Gateway 额度跳过凭据配置'],
    ['Explore more AI models and services, without the extra setup', '探索更多 AI 模型与服务，无需繁琐配置'],
    ['New workflow', '新建工作流'],
    ['New agent', '新建 Agent'],
    ['New credential', '新建凭据'],
    ['New folder', '新建文件夹'],
    ['New data table', '新建数据表'],
    ['New project', '新建项目'],
    ['New AI chat', '新建 AI 对话'],
    ['Command bar', '命令栏'],
    ['Type a command or search...', '输入命令或搜索…'],
    ['Navigation', '导航'],
    ['Recent', '最近'],
    ['Quickstart', '快速入门'],
    ['Documentation', '文档'],
    ['Forum', '社区论坛'],
    ['Course', '课程'],
    ['Report a bug', '反馈问题'],
    ['About n8n', '关于 n8n'],
    ["What's new", '最新动态'],
    ['What’s New', '最新动态'],
    ['We’ve been busy ✨', '最近更新 ✨'],
    ['Full changelog', '完整更新日志'],
    ['n8n Version', 'n8n 版本'],
    ['Source Code', '源代码'],
    ['License', '许可证'],
    ['Sustainable Use License + n8n Enterprise License', 'Sustainable Use License + n8n 企业许可证'],
    ['Third-Party Licenses', '第三方许可证'],
    ['View all third-party licenses', '查看所有第三方许可证'],
    ['Instance ID', '实例 ID'],
    ['Debug', '调试'],
    ['Copy debug information', '复制调试信息'],
    ['How likely are you to recommend n8n to a friend or colleague?', '你有多大可能向朋友或同事推荐 n8n？'],
    ['Workflow suggestions', '工作流推荐'],

    // 通用动作、按钮、状态与时间
    ['Actions', '操作'],
    ['Action', '操作'],
    ['Add', '添加'],
    ['Add option', '添加选项'],
    ['Add tag', '添加标签'],
    ['All', '全部'],
    ['All projects', '全部项目'],
    ['Apply', '应用'],
    ['Archive', '归档'],
    ['Back', '返回'],
    ['Cancel', '取消'],
    ['Change type', '更改类型'],
    ['Affected scope', '影响范围'],
    ['Clear', '清除'],
    ['Clear all', '全部清除'],
    ['Confirm', '确认'],
    ['Configure', '配置'],
    ['Connect', '连接'],
    ['Continue', '继续'],
    ['Copy', '复制'],
    ['Create', '创建'],
    ['Custom', '自定义'],
    ['Deactivate', '停用'],
    ['Delete', '删除'],
    ['Delete item', '删除项'],
    ['Description', '描述'],
    ['Disabled', '已停用'],
    ['Docs', '文档'],
    ['Done', '完成'],
    ['Download', '下载'],
    ['Download CSV', '下载 CSV'],
    ['Drag item', '拖动项'],
    ['Duplicate', '复制副本'],
    ['Edit', '编辑'],
    ['Enable', '启用'],
    ['Enabled', '已启用'],
    ['Enterprise', '企业版'],
    ['Error', '错误'],
    ['Export', '导出'],
    ['Favorite', '收藏'],
    ['Filters', '筛选'],
    ['Filter', '筛选'],
    ['Filter by tags', '按标签筛选'],
    ['Import', '导入'],
    ['Import CSV', '导入 CSV'],
    ['Install', '安装'],
    ['Invite', '邀请'],
    ['Label', '标签'],
    ['Last updated', '最近更新'],
    ['Learn more', '了解更多'],
    ['Learn more in the', '更多信息请查看'],
    ['Learn more in the docs.', '更多信息请查看文档。'],
    ['Load more', '加载更多'],
    ['Loading…', '加载中…'],
    ['Loading...', '加载中…'],
    ['Manage', '管理'],
    ['More actions', '更多操作'],
    ['More info', '更多信息'],
    ['Move', '移动'],
    ['Name', '名称'],
    ['Never', '从未'],
    ['New', '新'],
    ['Next', '下一步'],
    ['Next page', '下一页'],
    ['Next Month', '下个月'],
    ['Next Year', '下一年'],
    ['No', '否'],
    ['None', '无'],
    ['Open', '打开'],
    ['Open...', '打开…'],
    ['Open in new tab', '在新标签页中打开'],
    ['Optional', '可选'],
    ['Other', '其他'],
    ['Owner', '所有者'],
    ['Page size', '每页条数'],
    ['Pending', '待处理'],
    ['Personal space', '个人空间'],
    ['Popular', '热门'],
    ['Preview', '预览'],
    ['Previous', '上一步'],
    ['Previous page', '上一页'],
    ['Previous Month', '上个月'],
    ['Previous Year', '上一年'],
    ['Publish', '发布'],
    ['Published', '已发布'],
    ['Read only', '只读'],
    ['Recommended', '推荐'],
    ['Refresh', '刷新'],
    ['Remove', '移除'],
    ['Remove filters', '清除筛选'],
    ['Rename', '重命名'],
    ['Replace', '替换'],
    ['Reset', '重置'],
    ['Retry', '重试'],
    ['Revoke', '撤销'],
    ['Role', '角色'],
    ['Rotate', '轮换'],
    ['Save', '保存'],
    ['Save changes', '保存更改'],
    ['Scope', '作用域'],
    ['Scopes', '权限范围'],
    ['Search', '搜索'],
    ['See plans', '查看套餐'],
    ['Select', '选择'],
    ['Select Option', '选择选项'],
    ['Select date', '选择日期'],
    ['Select time', '选择时间'],
    ['Send', '发送'],
    ['Share', '分享'],
    ['Share...', '分享…'],
    ['Show next tabs', '显示后续标签'],
    ['Show previous tabs', '显示前面标签'],
    ['Status', '状态'],
    ['Stop', '停止'],
    ['Stop all', '全部停止'],
    ['Succeeded', '成功'],
    ['Success', '成功'],
    ['Tags', '标签'],
    ['Test', '测试'],
    ['Toggle', '切换'],
    ['Type', '类型'],
    ['Unlimited', '无限制'],
    ['Unpublish', '取消发布'],
    ['Update', '更新'],
    ['Upgrade', '升级'],
    ['Upgrade to Enterprise', '升级至企业版'],
    ['Value', '值'],
    ['View plans', '查看套餐'],
    ['Yes', '是'],
    ['Yesterday', '昨天'],
    ['Coming soon', '即将推出'],
    ['documentation', '文档'],
    ['editable input', '可编辑输入框'],
    ['Enter text...', '输入文本…'],
    ['Enter new name...', '输入新名称…'],
    ['Increase', '增加'],
    ['Decrease', '减少'],
    ['Earliest', '最早'],
    ['Latest', '最新'],
    ['Auto refresh', '自动刷新'],

    // 星期与日期区间
    ['Mon', '一'],
    ['Tue', '二'],
    ['Wed', '三'],
    ['Thu', '四'],
    ['Fri', '五'],
    ['Sat', '六'],
    ['Sun', '日'],
    ['Monday', '星期一'],
    ['Tuesday', '星期二'],
    ['Wednesday', '星期三'],
    ['Thursday', '星期四'],
    ['Friday', '星期五'],
    ['Saturday', '星期六'],
    ['Sunday', '星期日'],
    ['Last 24 hours', '过去 24 小时'],
    ['Last 7 days', '过去 7 天'],
    ['Last 14 days', '过去 14 天'],
    ['Last 30 days', '过去 30 天'],
    ['Last 90 days', '过去 90 天'],
    ['6 months', '6 个月'],
    ['One year', '1 年'],
    ['Use the arrow keys and enter to select the day of the month', '使用方向键和回车键选择日期'],

    // 概览与资源管理共有
    ['Workflows', '工作流'],
    ['Workflow', '工作流'],
    ['Agents', 'Agents'],
    ['Credentials', '凭据'],
    ['Executions', '执行记录'],
    ['Variables', '变量'],
    ['Data tables', '数据表'],
    ['Data Tables', '数据表'],
    ['Data table', '数据表'],
    ['All the workflows, credentials and data tables you have access to', '你有权访问的全部工作流、凭据和数据表'],
    ['Workflows, credentials and data tables owned by you', '归你所有的工作流、凭据和数据表'],
    ['Prod. executions', '生产执行'],
    ['Failed prod. executions', '失败的生产执行'],
    ['Failure rate', '失败率'],
    ['Time saved', '节省时间'],
    ['Run time (avg.)', '平均运行时间'],
    ['Run time', '运行时间'],
    ['Create workflow', '创建工作流'],
    ['Create workflow in Personal', '在个人空间创建工作流'],
    ['Create agent', '创建 Agent'],
    ['Create credential', '创建凭据'],
    ['Create credential in Personal', '在个人空间创建凭据'],
    ['Create variable', '创建变量'],
    ['Create data table', '创建数据表'],
    ['Create data table in Personal', '在个人空间创建数据表'],
    ['Create new data table', '创建新数据表'],
    ['Sort by last updated', '按最近更新排序'],
    ['Sort by last created', '按创建时间排序'],
    ['Sort by name (A-Z)', '按名称排序（A-Z）'],
    ['Sort by name (Z-A)', '按名称排序（Z-A）'],
    ['Show archived workflows', '显示已归档工作流'],
    ['Search credentials...', '搜索凭据…'],
    ['Add new credential', '添加新凭据'],
    ['Basic Auth', '基础认证（Basic Auth）'],
    ['Bearer Auth', 'Bearer 令牌认证'],
    ['Header Auth', '请求头认证（Header Auth）'],
    ['Query Auth', '查询参数认证（Query Auth）'],
    ['Digest Auth', '摘要认证（Digest Auth）'],
    ['Custom Auth', '自定义认证'],
    ['Simplified Custom Auth', '简化自定义认证'],
    ['Multiple Headers Auth', '多请求头认证'],
    ['JWT Auth', 'JWT 认证'],
    ['SSH Password', 'SSH 密码'],
    ['SSH Private Key', 'SSH 私钥'],
    ['SSL Certificates', 'SSL 证书'],
    ['Started', '开始时间'],
    ['Exec. ID', '执行 ID'],
    ['No executions', '暂无执行记录'],
    ['Open executions', '打开执行记录'],
    ['Execution start', '执行开始时间'],
    ['Execution tags', '执行标签'],
    ['Highlighted data', '高亮数据'],
    ['Exact match', '精确匹配'],
    ['Select Workflow', '选择工作流'],
    ['Select Status', '选择状态'],
    ['Select Rating', '选择评分'],
    ['Rating', '评分'],
    ['Data table name', '数据表名称'],
    ['Enter data table name', '输入数据表名称'],
    ['From scratch', '从空白创建'],
    ['Add Row', '添加行'],
    ['Add Column', '添加列'],
    ['Filter column', '筛选列'],
    ['Column with Header Selection', '全选/取消全选列'],

    // 设置页侧边栏分组与入口
    ['People & access', '人员与访问'],
    ['Profile & preferences', '个人资料与偏好'],
    ['Users', '用户'],
    ['Roles', '角色'],
    ['Authentication', '身份认证'],
    ['AI', 'AI'],
    ['Instance-level MCP', '实例级 MCP'],
    ['Instance level MCP', '实例级 MCP'],
    ['Assistant', '助手'],
    ['Context', '上下文'],
    ['Chat', '聊天'],
    ['Integrations', '集成'],
    ['n8n API', 'n8n API'],
    ['Community nodes', '社区节点'],
    ['Security', '安全'],
    ['Policies', '安全策略'],
    ['External secrets', '外部密钥'],
    ['Operations', '运维'],
    ['Environments', '环境'],
    ['Log streaming', '日志流'],
    ['OpenTelemetry', 'OpenTelemetry'],
    ['Migration report', '迁移报告'],
    ['Billing', '账单'],
    ['Plan & usage', '套餐与用量'],
    ['Available on the Enterprise plan', '仅企业版可用'],

    // 工作流编辑器壳层、画布控件与日志面板
    ['Editor', '编辑器'],
    ['Evaluations', '评估'],
    ['Workflow name', '工作流名称'],
    ['Zoom to Fit', '适应画布'],
    ['Zoom In', '放大'],
    ['Zoom Out', '缩小'],
    ['Tidy Up', '整理布局'],
    ['Tidy up workflow', '整理工作流布局'],
    ['Logs', '日志'],
    ['Pop out panel', '弹出面板'],
    ['Open panel', '展开面板'],
    ['Collapse panel', '收起面板'],
    ['Close panel', '关闭面板'],
    ['Nothing to display yet. Execute the workflow to see execution logs.', '暂无可显示内容。运行工作流即可查看执行日志。'],
    ['Execute workflow', '执行工作流'],
    ['Execute step', '执行步骤'],
    ['Edit description and tags', '编辑描述与标签'],
    ['Dependencies', '依赖项'],
    ['Export JSON', '导出 JSON'],
    ['Push to git', '推送至 Git'],
    ['Version history', '版本历史'],
    ['Production checklist', '生产检查清单'],
    ['Copy test url', '复制测试 URL'],
    ['Copy production url', '复制生产 URL'],
    ['Pin', '固定数据'],
    ['Convert node to sub-workflow', '将节点转为子工作流'],
    ['Group node', '节点编组'],
    ['Select all', '全选'],
    ['Clear selection', '清除选择'],

    // Node Creator 新增节点面板分类与子分类
    ['What happens next?', '接下来做什么？'],
    ['What triggers this workflow?', '什么触发此工作流？'],
    ['When will this node trigger my flow?', '此节点何时触发工作流？'],
    ['A trigger is a step that starts your workflow', '触发器是用于启动工作流的起始步骤'],
    ['Search nodes...', '搜索节点…'],
    ['Search for app...', '搜索应用…'],
    ['AI Nodes', 'AI 节点'],
    ['Select an AI Node to add to your workflow', '选择一个 AI 节点添加到工作流'],
    ['Select an app or service to connect to', '选择要连接的应用或服务'],
    ['AI Templates', 'AI 模板'],
    ["See what's possible and get started 5x faster", '探索可能玩法，上手提速 5 倍'],
    ['Action in an app', '应用内操作'],
    ['Do something in an app or service like Google Sheets, Telegram or Notion', '在 Google Sheets、Telegram 或 Notion 等应用/服务中执行操作'],
    ['Data transformation', '数据转换'],
    ['Data Transformation', '数据转换'],
    ['Manipulate, filter or convert data', '处理、筛选或转换数据'],
    ['Flow', '流程控制'],
    ['Branch, merge or loop the flow, etc.', '分支、合并或循环流程等'],
    ['Core', '核心功能'],
    ['Core Nodes', '核心节点'],
    ['Run code, make HTTP requests, set webhooks, etc.', '运行代码、发起 HTTP 请求、配置 Webhook 等'],
    ['Human review', '人工审核'],
    ['Human in the Loop', '人工介入（HITL）'],
    ['Request approval via services like Slack and Telegram before making tool calls', '在调用工具前通过 Slack、Telegram 等服务请求人工审批'],
    ['Add another trigger', '添加其他触发器'],
    ['Triggers start your workflow. Workflows can have multiple triggers.', '触发器用于启动工作流，单个工作流可包含多个触发器。'],
    ['Other AI Nodes', '其他 AI 节点'],
    ['Embeddings, Vector Stores, LLMs and other AI nodes', '嵌入模型、向量存储、大语言模型及其他 AI 节点'],
    ['Build autonomous agents, summarize or search documents, etc.', '构建自主 Agent、总结或检索文档等'],
    ['Trigger manually', '手动触发'],
    ['Runs the flow on clicking a button in n8n. Good for getting started quickly', '在 n8n 中点击按钮即可运行，适合快速上手'],
    ['On app event', '应用事件触发'],
    ['Runs the flow when something happens in an app like Telegram, Notion or Airtable', '当 Telegram、Notion 或 Airtable 等应用中发生事件时运行'],
    ['On a schedule', '定时计划触发'],
    ['Runs the flow every day, hour, or custom interval', '按每天、每小时或自定义周期定时运行'],
    ['On webhook call', 'Webhook 调用触发'],
    ['Runs the flow on receiving an HTTP request', '收到 HTTP 请求时运行工作流'],
    ['On form submission', '表单提交触发'],
    ['Generate webforms in n8n and pass their responses to the workflow', '在 n8n 中生成网页表单并将提交结果传入工作流'],
    ['When executed by another workflow', '被其他工作流调用时触发'],
    ['Runs the flow when called by the Execute Workflow node from a different workflow', '当被其他工作流的“执行子工作流”节点调用时运行'],
    ['On chat message', '聊天消息触发'],
    ['Runs the flow when a user sends a chat message. For use with AI nodes', '当用户发送聊天消息时运行，适用于 AI 节点'],
    ['When running evaluation', '运行评估时触发'],
    ['Run a dataset through your workflow to test performance', '使用测试数据集运行工作流以评估效果'],
    ['Other ways...', '其他方式…'],
    ['Runs the flow on workflow errors, file changes, etc.', '在工作流报错、文件变动等事件时运行'],
    ['Analytics', '数据分析'],
    ['Communication', '通讯协作'],
    ['Data & Storage', '数据与存储'],
    ['Developer Tools', '开发者工具'],
    ['Development', '开发'],
    ['Finance & Accounting', '财务与会计'],
    ['Marketing', '市场营销'],
    ['Miscellaneous', '其他'],
    ['Productivity', '效率办公'],
    ['Sales', '销售'],
    ['Utility', '实用工具'],
    ['Chains', '链（Chains）'],
    ['Chat Models (Recommended)', '对话模型（推荐）'],
    ['Document Loaders', '文档加载器'],
    ['Embeddings', '嵌入模型'],
    ['Files', '文件'],
    ['For Beginners', '新手推荐'],
    ['For beginners', '新手推荐'],
    ['Helpers', '辅助工具'],
    ['Language Models', '语言模型'],
    ['Memory', '记忆存储'],
    ['Model Context Protocol', '模型上下文协议（MCP）'],
    ['Other Tools', '其他工具'],
    ['Other Trigger Nodes', '其他触发节点'],
    ['Other Vector Stores', '其他向量存储'],
    ['Other memories', '其他记忆存储'],
    ['Output Parsers', '输出解析器'],
    ['Recommended Tools', '推荐工具'],
    ['Rerankers', '重排器'],
    ['Retrievers', '检索器'],
    ['Root Nodes', '根节点'],
    ['Text Completion Models', '文本补全模型'],
    ['Text Splitters', '文本分割器'],
    ['Tools', '工具'],
    ['Vector Stores', '向量存储'],
    ['Add or remove items', '增删数据项'],
    ['Combine items', '合并数据项'],
    ['Convert data', '转换数据'],

    // 全部官方 584 条节点介绍中的非模板精确词条（185 条全量覆盖 + 高频节点名）
    ['A simple chain to prompt a large language model', '用于向大语言模型发送提示词的简洁链'],
    ['A toolbox of no-code utilities', '无代码实用工具箱'],
    ['AI-powered answer engine that provides accurate, trusted, and real-time answers to any question. Supports agent responses, web search, and embeddings.', 'AI 驱动的问答引擎，为各类问题提供准确、可信的实时回答，支持 Agent 回复、网页搜索与向量嵌入。'],
    ['Access WhatsApp API', '访问 WhatsApp API'],
    ['Access public song data via the Spotify API', '通过 Spotify API 获取公开歌曲数据'],
    ['Add execution data for search', '添加可供检索的执行数据'],
    ['Add, get, delete and update data in a table', '在表中新增、查询、删除和更新数据'],
    ['An AI agent that exports its runs to MLflow Tracing in Databricks', '可将运行记录导出至 Databricks MLflow Tracing 的 AI Agent'],
    ['Analyze the sentiment of your text', '分析文本的情感倾向'],
    ['Answer questions about retrieved documents', '基于检索到的文档回答问题'],
    ['Answer questions with a vector store', '使用向量存储回答问题'],
    ['Apply the Cortex analyzer/responder on the given entity', '对指定实体运行 Cortex 分析器或响应器'],
    ['Automates prompt tuning, generates diverse queries and expands document pool for enhanced retrieval.', '自动优化提示词、生成多样化查询并扩展文档池，以提升检索效果。'],
    ['Causes problems intentionally and generates useful data for debugging', '刻意触发异常并生成调试数据，便于排查问题'],
    ['Change items order', '调整数据项顺序'],
    ['Classify your text into distinct categories', '将文本归类到不同类别中'],
    ['Combine a field from many items into a list in a single item', '将多条数据项中的某个字段聚合为单条数据项中的列表'],
    ['Compare two inputs for changes', '比对两组输入数据的差异'],
    ['Compress and decompress files', '压缩与解压文件'],
    ['Connect to Databricks Genie One - powered by Genie', '连接由 Genie 驱动的 Databricks Genie One'],
    ['Connect tools from an MCP Server', '连接来自 MCP 服务器的工具'],
    ["Connects to WolframAlpha's computational intelligence engine.", '连接至 WolframAlpha 计算智能引擎。'],
    ['Consume HighLevel API v2', '调用 HighLevel API v2'],
    ['Consume Venafi TLS Protect Datacenter', '调用 Venafi TLS Protect Datacenter'],
    ['Consume messages from a Kafka topic', '从 Kafka 主题消费消息'],
    ['Consume the Microsoft Excel API for workbooks stored in OneDrive', '调用 Microsoft Excel API 处理存于 OneDrive 的工作簿'],
    ['Control git.', '控制 Git 仓库操作。'],
    ['Convert JSON data to binary data', '将 JSON 数据转换为二进制文件'],
    ['Convert binary data to JSON', '将二进制数据转换为 JSON'],
    ['Convert data between Markdown and HTML', '在 Markdown 与 HTML 之间相互转换'],
    ['Convert data from and to XML', '在 XML 与其他格式之间转换数据'],
    ['Create a chart via QuickChart', '通过 QuickChart 生成图表'],
    ['Create, change and delete boards and cards', '创建、修改和删除看板与卡片'],
    ['Delete items with matching field values', '删除字段值重复的数据项'],
    ['Deprecated, use structured output parser', '已弃用，请改用结构化输出解析器'],
    ['Dummy node used for n8n training', '用于 n8n 教学演练的示例节点'],
    ['Dynamically track time saved based on the workflow’s execution path and the number of items processed', '根据工作流执行路径和处理的数据项数量动态统计节省时间'],
    ['Edits an image like blur, resize or adding border and text', '编辑图片，支持模糊、缩放、添加边框和文字等'],
    ['Enhances document similarity search by contextual compression.', '通过上下文压缩增强文档相似度检索效果。'],
    ['Enrich and source contacts, search companies, and manage lists', '补全与发掘联系人、搜索公司并管理列表'],
    ['Execute another workflow', '执行另一个工作流'],
    ['Execute commands via SSH', '通过 SSH 执行命令'],
    ['Expose n8n tools as an MCP Server endpoint', '将 n8n 工具暴露为 MCP 服务器端点'],
    ['Extract information from text in a structured format', '从文本中提取结构化信息'],
    ['Find B2B emails and enrich contacts', '查找 B2B 邮箱并补全联系人资料'],
    ['Find, insert and update documents in MongoDB', '在 MongoDB 中查询、插入和更新文档'],
    ['For advanced usage with an AI chain', '用于 AI 链的高级配置'],
    ['For advanced usage with an AI chain via Vercel AI Gateway', '通过 Vercel AI Gateway 进行 AI 链高级调用'],
    ['Generate a time-based one-time password', '生成基于时间的一次性密码（TOTP）'],
    ['Generates an action plan and executes it. Can use external tools.', '制定行动计划并自动执行，支持调用外部工具。'],
    ['Get synonmns for German words using the OpenThesaurus API', '通过 OpenThesaurus API 查询德语近义词'],
    ['Get, send and update data in Redis', '在 Redis 中读取、写入和更新数据'],
    ['Gets current and future weather information', '获取当前及未来天气信息'],
    ['Gets data from SyncroMSP', '从 SyncroMSP 获取数据'],
    ['Handle events and perform actions on your n8n instance', '在当前 n8n 实例上处理事件并执行操作'],
    ['Helpers for calling other n8n workflows. Used for designing modular, microservice-like workflows.', '用于调用其他 n8n 工作流的辅助工具，适合搭建模块化、微服务式工作流。'],
    ['Integrate with the Quick Base RESTful API', '集成 Quick Base RESTful API'],
    ['Interacts with Amazon IAM', '与 Amazon IAM 交互'],
    ['Interacts with Facebook using the Graph API', '通过 Graph API 与 Facebook 交互'],
    ['Invite the AI agent to do some thinking', '引导 AI Agent 进行分步思考'],
    ['Invoke functions on AWS Lambda', '调用 AWS Lambda 函数'],
    ['Keep only items matching a condition', '仅保留符合条件的数据项'],
    ['Load data from previous step in the workflow', '从工作流上一步加载数据'],
    ['Make it easier for AI agents to perform arithmetic', '让 AI Agent 更准确地进行数学计算'],
    ['Make your workflow easier to understand', '为工作流添加注释说明，便于理解'],
    ['Makes a GraphQL request and returns the received data', '发起 GraphQL 请求并返回响应数据'],
    ['Makes an HTTP request and returns the response data', '发起 HTTP 请求并返回响应数据'],
    ['Manage Rundeck API', '管理 Rundeck API'],
    ['Manage chat messages memory and use it in the workflow', '管理聊天消息记忆并在工作流中复用'],
    ['Manipulate date and time values', '处理与计算日期和时间值'],
    ['Merges data of multiple streams once data from both is available', '当多路数据流均就绪后合并其数据'],
    ['Message Claude, analyze documents and images, manage files, and work with prompts', '与 Claude 对话、分析文档与图片、管理文件及处理提示词'],
    ['Message Gemini, analyze documents and audio, generate images and video, and search files', '与 Gemini 对话、分析文档与音频、生成图片与视频及检索文件'],
    ['Message Kimi and analyze images with Moonshot models', '使用 Moonshot 模型与 Kimi 对话并分析图片'],
    ['Message MiniMax, generate speech, images, and video', '与 MiniMax 对话，生成语音、图片与视频'],
    ['Message Qwen models, analyze images, and generate images and video', '与 Qwen 模型对话、分析图片并生成图片与视频'],
    ['Message an assistant or GPT, analyze images, generate audio, etc.', '与助手或 GPT 对话、分析图片、生成音频等'],
    ['Message local models and analyze images with Ollama', '通过 Ollama 调用本地模型并分析图片'],
    ['Modify, add, or remove item fields', '修改、新增或移除数据项字段'],
    ['NVIDIA Nemotron models from build.nvidia.com or self-hosted NIM', '来自 build.nvidia.com 或自部署 NIM 的 NVIDIA Nemotron 模型'],
    ['No Operation', '空操作'],
    ['Permanently save data across workflow executions in a table', '在数据表中跨工作流执行持久保存数据'],
    ['Post, like, and search tweets, send messages, search users, and add users to lists', '发布、点赞和搜索推文，发送私信，搜索用户并将其加入列表'],
    ['Process KoBoToolbox submissions', '处理 KoBoToolbox 提交记录'],
    ['Provide cryptographic utilities', '提供加密、哈希与签名等密码学工具'],
    ['Provides various utilities for monitoring websites like health checks or screenshots', '提供健康检查、网页截图等网站监控工具'],
    ['Push messages to MQTT', '向 MQTT 推送消息'],
    ['Read and write Excel workbooks stored in SharePoint document libraries', '读写存储在 SharePoint 文档库中的 Excel 工作簿'],
    ['Read data from Google Books', '从 Google Books 读取数据'],
    ['Read or write files from the computer that runs n8n', '读写运行 n8n 的主机本地文件'],
    ['Read, update, write and delete data from Airtable', '读取、更新、写入和删除 Airtable 数据'],
    ['Read, update, write and delete data from NocoDB', '读取、更新、写入和删除 NocoDB 数据'],
    ['Read, write, and delete data in Stackby', '读取、写入和删除 Stackby 数据'],
    ['Reads data from an RSS Feed', '从 RSS 订阅源读取数据'],
    ['Request human approval for tools', '为工具调用请求人工审批'],
    ['Restrict the number of items', '限制保留的数据项数量'],
    ['Retrieve data from Chargebee API', '从 Chargebee API 获取数据'],
    ['Retrieve data from GitLab API', '从 GitLab API 获取数据'],
    ['Retrieve data from the FileMaker data API', '从 FileMaker 数据 API 获取数据'],
    ['Retrieve data from the NASA API', '从 NASA API 获取数据'],
    ['Return data in a defined JSON format', '按指定 JSON 格式返回数据'],
    ['Return the results as separate items', '将结果拆分为独立数据项返回'],
    ['Returns data for Webhook', '向 Webhook 请求返回响应数据'],
    ['Route items depending on defined expression or rules', '根据表达式或规则将数据项路由到对应分支'],
    ['Route items to different branches (true/false)', '按真/假条件将数据项分流至不同分支'],
    ['Run a test dataset through your workflow to check performance', '使用测试数据集运行工作流以检查表现'],
    ['Run custom JavaScript or Python code', '运行自定义 JavaScript 或 Python 代码'],
    ['Runs an evaluation', '运行工作流评估'],
    ['Runs the flow on clicking a button in n8n', '在 n8n 中点击按钮时运行工作流'],
    ['Runs the workflow when an n8n generated webchat is submitted', '当提交 n8n 生成的网页聊天消息时运行工作流'],
    ['Safeguard AI models from malicious input or prevent them from generating undesirable responses', '保护 AI 模型免受恶意输入影响，或拦截不符合预期的回复'],
    ['Scrape and control any site with Airtop', '使用 Airtop 抓取并操控任意网页'],
    ['Search in SearXNG', '在 SearXNG 中搜索'],
    ['Search in Wikipedia', '在维基百科中搜索'],
    ['Send SMS and WhatsApp messages or make phone calls', '发送短信、WhatsApp 消息或拨打电话'],
    ['Send SMS and make text-to-speech calls', '发送短信及文字转语音电话'],
    ['Send SMS and voice messages via Mocean', '通过 Mocean 发送短信与语音消息'],
    ['Send SMS/MMS messages or make phone calls', '发送短信/彩信或拨打电话'],
    ['Send a message into the chat', '向聊天发送消息'],
    ['Sends SMS via MessageBird', '通过 MessageBird 发送短信'],
    ['Sends a raw-message via AMQP 1.0, executed once per item', '通过 AMQP 1.0 发送原始消息（每条数据项执行一次）'],
    ['Sends an email using SMTP protocol', '使用 SMTP 协议发送邮件'],
    ['Sends an email via Mailgun', '通过 Mailgun 发送邮件'],
    ['Sends data to AWS Certificate Manager', '向 AWS Certificate Manager 发送数据'],
    ['Sends data to AWS Cognito', '向 AWS Cognito 发送数据'],
    ['Sends data to AWS ELB API', '向 AWS ELB API 发送数据'],
    ['Sends data to AWS Rekognition', '向 AWS Rekognition 发送数据'],
    ['Sends data to AWS S3', '向 AWS S3 发送数据'],
    ['Sends data to AWS SES', '向 AWS SES 发送数据'],
    ['Sends data to AWS SNS', '向 AWS SNS 发送数据'],
    ['Sends data to AWS Transcribe', '向 AWS Transcribe 发送数据'],
    ['Sends data to Amazon Comprehend', '向 Amazon Comprehend 发送数据'],
    ['Sends data to Amazon Textract', '向 Amazon Textract 发送数据'],
    ['Sends data to Discord', '向 Discord 发送数据'],
    ['Sends data to Mattermost', '向 Mattermost 发送数据'],
    ['Sends data to Telegram', '向 Telegram 发送数据'],
    ['Sends data to any S3-compatible service', '向任意 S3 兼容存储服务发送数据'],
    ['Sends messages to AWS SQS', '向 AWS SQS 发送消息'],
    ['Sends messages to a Kafka topic', '向 Kafka 主题发送消息'],
    ['Sends messages to a RabbitMQ topic', '向 RabbitMQ 主题发送消息'],
    ['Sends transactional SMS via MSG91', '通过 MSG91 发送事务短信'],
    ['Split data into batches and iterate over each batch', '将数据分批并逐批循环处理'],
    ['Split text into chunks by characters', '按字符数将文本切分为片段'],
    ['Split text into chunks by characters recursively, recommended for most use cases', '按字符递归切分文本片段（大多数场景推荐）'],
    ['Split text into chunks by tokens', '按 Token 数将文本切分为片段'],
    ['Standalone MCP Client', '独立 MCP 客户端'],
    ['Starts a workflow when a file or list item changes in Microsoft SharePoint', '当 Microsoft SharePoint 中的文件或列表项发生变动时启动工作流'],
    ['Starts a workflow when an RSS feed is updated', '当 RSS 订阅源更新时启动工作流'],
    ['Starts the workflow when Databricks job runs or pipeline updates change state', '当 Databricks 作业运行或流水线状态变化时启动工作流'],
    ['Starts the workflow when a webhook is called', '当 Webhook 被调用时启动工作流'],
    ['Stores in n8n memory, so no credentials required', '存储在 n8n 内存中，无需配置凭据'],
    ['Subscribe to redis channel', '订阅 Redis 频道'],
    ['Sum, count, max, etc. across items', '对数据项执行求和、计数、最大值等汇总计算'],
    ['The easiest way to experiment with vector stores, without external setup.', '体验向量存储最简单的方式，无需额外外部配置。'],
    ['Throw an error in the workflow', '在工作流中主动抛出错误'],
    ['Transfer files via FTP or SFTP', '通过 FTP 或 SFTP 传输文件'],
    ['Transforms text into a concise summary', '将文本提炼为简洁摘要'],
    ['Translate data using DeepL', '使用 DeepL 翻译数据'],
    ['Translate data using Google Translate', '使用 Google Translate 翻译数据'],
    ['Trigger LoneScale Workflow', '触发 LoneScale 工作流'],
    ['Trigger for Microsoft Agent 365', 'Microsoft Agent 365 触发器'],
    ['Trigger for Microsoft OneDrive API.', 'Microsoft OneDrive API 触发器。'],
    ['Triggers the workflow on a given schedule', '按设定的时间计划触发工作流'],
    ['Triggers workflows in n8n based on events from Microsoft Teams, such as new messages or team updates, using specified configurations.', '根据 Microsoft Teams 中的事件（如新消息或团队更新）按配置触发 n8n 工作流。'],
    ['Turn a list inside item(s) into separate items', '将数据项内部的列表拆分为独立数据项'],
    ['Update item field names', '重命名数据项字段名'],
    ['Use Cohere Reranker to reorder documents after retrieval from a vector store by relevance to the given query.', '从向量存储检索文档后，使用 Cohere Reranker 按查询相关性重新排序。'],
    ['Use NVIDIA NeMo Retriever embedding models from build.nvidia.com or a self-hosted NIM', '使用来自 build.nvidia.com 或自部署 NIM 的 NVIDIA NeMo Retriever 嵌入模型'],
    ['Use Xata Memory', '使用 Xata 记忆存储'],
    ['Use a Vector Store as Retriever', '将向量存储用作检索器'],
    ['Use an n8n Workflow as Retriever', '将 n8n 工作流用作检索器'],
    ['Use this node to select one of the connected models to this node based on workflow data', '根据工作流数据从已连接的模型中动态选择一个模型'],
    ['Uses another n8n workflow as a tool. Allows packaging any n8n node(s) as a tool.', '将另一个 n8n 工作流封装为 AI 工具供调用。'],
    ['Wait before continue with execution', '暂停等待一段时间或事件后再继续执行'],
    ['Work with HTML', '处理与提取 HTML 内容'],
    ['Work with KoBoToolbox forms and submissions', '处理 KoBoToolbox 表单与提交记录'],
    ['Work with your data in Databricks Vector Search', '在 Databricks Vector Search 中操作数据'],
    ['Work with your data in OracleDB vector support', '在 OracleDB 向量支持中操作数据'],
    ['Work with your data in Postgresql with the PGVector extension', '在启用 PGVector 扩展的 PostgreSQL 中操作数据'],
    ['Work with your data in a Qdrant collection', '在 Qdrant 集合中操作数据'],
    ['Work with your data in a Redis vector index', '在 Redis 向量索引中操作数据'],
    ['Work with your data in a Weaviate Cluster', '在 Weaviate 集群中操作数据'],
    ['Write a tool in JS or Python', '使用 JS 或 Python 编写工具'],
    ['Automatically continue workflows when a Guardian approval is resolved', '当 Guardian 审批完成后自动继续执行工作流'],
    ['Policy-based safety gate for AI agents and workflows. Check actions against Guardian policies, enforce previously-evaluated intents, or gate AI agent tool calls. Returns Allowed (including OBSERVED advisory decisions), Denied, or Needs Approval.', '面向 AI Agent 与工作流的策略安全闸门：按 Guardian 策略校验操作、执行已评估意图或拦截工具调用，返回允许、拒绝或需审批。'],
    ['Wait for a cQnce decision and route the item to Approved or Rejected', '等待 cQnce 审批结果，并将数据项路由至“已批准”或“已拒绝”'],

    // 高频核心节点通用显示名称（非第三方品牌）
    ['Code', '代码'],
    ['Compare Datasets', '比对数据集'],
    ['Compression', '压缩与解压'],
    ['Crypto', '加密与哈希'],
    ['Date & Time', '日期与时间'],
    ['Edit Fields (Set)', '编辑字段（Set）'],
    ['Edit Image', '编辑图片'],
    ['Email Trigger (IMAP)', '邮件触发器（IMAP）'],
    ['Send Email', '发送邮件'],
    ['Error Trigger', '错误触发器'],
    ['Execute Sub-workflow', '执行子工作流'],
    ['Execute Workflow Trigger', '子工作流触发器'],
    ['Execution Data', '执行数据'],
    ['Read/Write Files from Disk', '读写本地文件'],
    ['Convert to File', '转换为文件'],
    ['Extract from File', '从文件提取'],
    ['Manual Trigger', '手动触发器'],
    ['Merge', '合并'],
    ['Sticky Note', '便签'],
    ['No Operation, do nothing', '空操作（不执行任何动作）'],
    ['Rename Keys', '重命名键'],
    ['Respond to Webhook', '响应 Webhook'],
    ['RSS Read', '读取 RSS'],
    ['Schedule Trigger', '定时触发器'],
    ['Loop Over Items (Split in Batches)', '分批循环（Loop Over Items）'],
    ['Stop and Error', '停止并报错'],
    ['Switch', '分支切换（Switch）'],
    ['Wait', '等待'],
    ['Aggregate', '聚合'],
    ['Limit', '数量限制'],
    ['Remove Duplicates', '去重'],
    ['Split Out', '拆分列表'],
    ['Sort', '排序'],
    ['Summarize', '汇总统计'],
    ['Track Time Saved', '统计节省时间'],
    ['Basic LLM Chain', '基础 LLM 链'],
    ['Summarization Chain', '文本摘要链'],
    ['Question and Answer Chain', '问答链'],
    ['Sentiment Analysis', '情感分析'],
    ['Information Extractor', '信息提取器'],
    ['Text Classifier', '文本分类器'],
    ['Guardrails', '安全护栏'],
    ['Evaluation', '评估'],
    ['n8n Form', 'n8n 表单'],
    ['n8n Form Trigger', 'n8n 表单触发器'],

    // 核心节点高频动作（73 条）
    ['Add Transparency to Image', '为图片添加透明通道'],
    ['Apply Text to Image', '在图片上添加文字'],
    ['Blur Image', '模糊图片'],
    ['Border Image', '添加图片边框'],
    ['Check text for violations', '检测文本违规内容'],
    ['Clear a data table', '清空数据表'],
    ['Clear deduplication history', '清除去重历史'],
    ['Code in JavaScript', '使用 JavaScript 编写代码'],
    ['Code in Python', '使用 Python 编写代码'],
    ['Composite Image', '合成图片'],
    ['Compress file(s)', '压缩文件'],
    ['Convert to CSV', '转换为 CSV'],
    ['Convert to HTML', '转换为 HTML'],
    ['Convert to HTML Table', '转换为 HTML 表格'],
    ['Convert to ICS', '转换为 ICS'],
    ['Convert to JSON', '转换为 JSON'],
    ['Convert to ODS', '转换为 ODS'],
    ['Convert to RTF', '转换为 RTF'],
    ['Convert to XLS', '转换为 XLS'],
    ['Convert to XLSX', '转换为 XLSX'],
    ['Convert to text file', '转换为文本文件'],
    ['Create Image', '创建图片'],
    ['Create a data table', '创建数据表'],
    ['Crop Image', '裁剪图片'],
    ['Customize item output with JSON', '使用 JSON 自定义输出项'],
    ['Decompress file(s)', '解压文件'],
    ['Decrypt a string', '解密字符串'],
    ['Delete a data table', '删除数据表'],
    ['Delete row(s)', '删除行'],
    ['Download a file', '下载文件'],
    ['Draw Image', '绘制图形'],
    ['Edit item fields one by one', '逐个编辑数据项字段'],
    ['Encrypt a string', '加密字符串'],
    ['Execute a command', '执行命令'],
    ['Extract HTML Content', '提取 HTML 内容'],
    ['Extract from CSV', '从 CSV 提取'],
    ['Extract from HTML', '从 HTML 提取'],
    ['Extract from ICS', '从 ICS 提取'],
    ['Extract from JSON', '从 JSON 提取'],
    ['Extract from ODS', '从 ODS 提取'],
    ['Extract from PDF', '从 PDF 提取'],
    ['Extract from RTF', '从 RTF 提取'],
    ['Extract from XLS', '从 XLS 提取'],
    ['Extract from XLSX', '从 XLSX 提取'],
    ['Extract from XML', '从 XML 提取'],
    ['Extract from text file', '从文本文件提取'],
    ['Generate HTML template', '生成 HTML 模板'],
    ['Generate random string', '生成随机字符串'],
    ['Get row(s)', '获取行'],
    ['HMAC a text or file in a specified format', '按指定格式计算文本或文件的 HMAC'],
    ['Hash a text or file in a specified format', '按指定格式计算文本或文件的哈希值'],
    ['If row does not exist', '若行不存在'],
    ['If row exists', '若行存在'],
    ['Insert row', '插入行'],
    ['List data tables', '列出数据表'],
    ['Move base64 string to file', '将 Base64 字符串转为文件'],
    ['Move file to base64 string', '将文件转为 Base64 字符串'],
    ['Read File(s) From Disk', '从磁盘读取文件'],
    ['Remove items processed in previous executions', '移除此前执行已处理的数据项'],
    ['Remove items repeated within current input', '移除当前输入中的重复数据项'],
    ['Rename a data table', '重命名数据表'],
    ['Resize Image', '调整图片尺寸'],
    ['Rotate Image', '旋转图片'],
    ['Sanitize text', '净化文本'],
    ['Send an Email', '发送邮件'],
    ['Send message and wait for response', '发送消息并等待回复'],
    ['Send and wait for response', '发送并等待回复'],
    ['Shear Image', '切变图片'],
    ['Sign a string using a private key', '使用私钥签名字符串'],
    ['Update row(s)', '更新行'],
    ['Upload a file', '上传文件'],
    ['Upsert row(s)', '插入或更新行（Upsert）'],
    ['When executed by Another Workflow', '被其他工作流调用时'],
    ['Write File to Disk', '写入文件到磁盘'],

    // NDV 节点详情弹窗通用标签、设置项与高频核心参数
    ['Parameters', '参数'],
    ['Input', '输入'],
    ['Output', '输出'],
    ['Schema', '结构'],
    ['Table', '表格'],
    ['Fixed', '固定值'],
    ['Expression', '表达式'],
    ['Focus parameter', '聚焦参数'],
    ['Open Edit Window', '打开编辑窗口'],
    ['Edit Output', '编辑输出'],
    ['No trigger output', '暂无触发器输出'],
    ['Test this trigger', '测试此触发器'],
    ['set mock data', '设置模拟数据'],
    ['Pull in a test form submission', '拉取一次测试表单提交'],
    ['I wish this node would...', '向官方反馈此节点建议…'],
    ['Always Output Data', '始终输出数据'],
    ['Execute Once', '仅执行一次'],
    ['Retry On Fail', '失败时重试'],
    ['On Error', '出错时行为'],
    ['Notes', '备注'],
    ['Display Note in Flow?', '在画布中显示备注？'],
    ['Form URLs', '表单 URL'],
    ['Test URL', '测试 URL'],
    ['Production URL', '生产 URL'],
    ['Click to hide Form URL', '点击隐藏表单 URL'],
    ['Click to display Form URL', '点击显示表单 URL'],
    ['Form Title', '表单标题'],
    ['Form Description', '表单描述'],
    ['Form Elements', '表单元素'],
    ['Form Fields', '表单字段'],
    ['Form Path', '表单路径'],
    ['Form Ending', '表单结束页'],
    ['Append n8n Attribution', '附加 n8n 署名'],
    ['Custom Form Styling', '自定义表单样式'],
    ['Parameter: ""', '参数'],
    ['Add Form Element', '添加表单元素'],
    ['Add Radio Button', '添加单选项'],
    ['Add Attributes', '添加属性'],
    ['Element Type', '元素类型'],
    ['Required Field', '必填字段'],
    ['Placeholder', '占位提示'],
    ['Text Input', '文本输入'],
    ['Textarea', '多行文本'],
    ['Radio Buttons', '单选按钮'],
    ['Radio Button Label', '单选项标签'],
    ['Respond When', '响应时机'],
    ['Respond With', '响应内容'],
    ['Build multi-step forms by adding a form page later in your workflow', '可在工作流后续添加表单页来构建多步骤表单'],
    ["This node will also trigger automatically on new form submissions (but those executions won't show up here).", '当收到新的表单提交时此节点也会自动触发（但这些生产执行不会显示在此处）。'],
    ['e.g. Contact us', '例如：联系我们'],
    ['e.g. What is your name?', '例如：请问怎么称呼？'],
    ['Method', '请求方法'],
    ['HTTP Method', 'HTTP 方法'],
    ['HTTP Methods', 'HTTP 方法'],
    ['Generic Credential Type', '通用凭据类型'],
    ['Generic Auth Type', '通用认证类型'],
    ['Predefined Credential Type', '预定义凭据类型'],
    ['Send Query Parameters', '发送查询参数'],
    ['Specify Query Parameters', '指定查询参数'],
    ['Query Parameters', '查询参数'],
    ['Send Headers', '发送请求头'],
    ['Specify Headers', '指定请求头'],
    ['Headers', '请求头'],
    ['Send Body', '发送请求体'],
    ['Specify Body', '指定请求体'],
    ['Response Body', '响应体'],
    ['Response Code', '响应状态码'],
    ['Response Data', '响应数据'],
    ['Response Type', '响应类型'],
    ['Options', '选项'],
    ['Option', '选项'],
    ['Mode', '模式'],
    ['Operation', '操作'],
    ['Resource', '资源'],
    ['Language', '语言'],
    ['Source', '来源'],
    ['Source Data', '源数据'],
    ['Prompt', '提示词'],
    ['Prompt (User Message)', '提示词（用户消息）'],
    ['Source for Prompt (User Message)', '提示词来源（用户消息）'],
    ['System Message', '系统消息'],
    ['Require Specific Output Format', '要求指定输出格式'],
    ['Enable Fallback Model', '启用备用模型'],
    ['Streaming', '流式输出'],
    ['Session ID', '会话 ID'],
    ['Session Key', '会话键'],
    ['Session Key From Previous Node', '来自上一步节点的会话键'],
    ['Simple (Define Below)', '简单模式（下方定义）'],
    ['Manual Mapping', '手动映射'],
    ['Include Other Input Fields', '包含其他输入字段'],
    ['Fields to Set', '要设置的字段'],
    ['Fields To Include', '要包含的字段'],
    ['Fields To Exclude', '要排除的字段'],
    ['Fields to Include', '要包含的字段'],
    ['Fields to Exclude', '要排除的字段'],
    ['Fields To Compare', '要比较的字段'],
    ['Fields To Sort By', '排序依据字段'],
    ['Fields To Split Out', '要拆分的字段'],
    ['Fields To Aggregate', '要聚合的字段'],
    ['Fields to Group By', '分组依据字段'],
    ['Fields to Summarize', '要汇总的字段'],
    ['Fields to Match', '匹配字段'],
    ['Matching Fields', '匹配字段'],
    ['Keep Items Where', '保留满足条件的数据项'],
    ['Keep Matches', '保留匹配项'],
    ['Keep Non-Matches', '保留不匹配项'],
    ['Keep Everything', '保留全部'],
    ['Max Items', '最大条数'],
    ['Run Once for All Items', '对所有数据项仅运行一次'],
    ['Run Once for Each Item', '对每条数据项各运行一次'],
    ['Run once for each item', '对每条数据项各运行一次'],
    ['Run once with all items', '对所有数据项仅运行一次'],
    ['Routing Rules', '路由规则'],
    ['Rules', '规则'],
    ['Number of Inputs', '输入数量'],
    ['Number of Outputs', '输出数量'],
    ['Output Field Name', '输出字段名'],
    ['Input Field Name', '输入字段名'],
    ['Input Data Field Name', '输入数据字段名'],
    ['Input Binary Field', '输入二进制字段'],
    ['Put Output in Field', '将结果写入字段'],
    ['Put Output File in Field', '将输出文件写入字段'],
    ['File Name', '文件名'],
    ['File Path and Name', '文件路径与名称'],
    ['Encoding', '编码'],
    ['Format', '格式'],
    ['Key', '键'],
    ['Keys', '键'],
    ['Path', '路径'],
    ['Payload', '载荷'],
    ['Text', '文本'],
    ['File', '文件'],
    ['Message', '消息'],
    ['Subject', '主题'],
    ['From Email', '发件人邮箱'],
    ['Email', '邮箱'],
    ['Email Format', '邮件格式'],
    ['Password', '密码'],
    ['Private Key', '私钥'],
    ['Endpoint', '端点'],
    ['Server Transport', '服务传输方式'],
    ['Return All', '返回全部'],
    ['Return Only Content', '仅返回内容'],
    ['Return Binary File', '返回二进制文件'],
    ['No Response Body', '无响应体'],
    ['No Data', '无数据'],
    ['Resume', '恢复条件'],
    ['Limit Wait Time', '限制等待时长'],
    ['Start', '开始'],
    ['End', '结束'],
    ['Start Date', '开始日期'],
    ['End Date', '结束日期'],
    ['Error Message', '错误信息'],
    ['Error Type', '错误类型'],
    ['Error Object', '错误对象'],
    ['SQL Query', 'SQL 查询'],
    ['Row', '行'],
    ['Insert', '插入'],
    ['Get', '获取'],
    ['Execute', '执行'],
    ['Generate', '生成'],
    ['Encrypt', '加密'],
    ['Hash', '哈希'],
    ['Sign', '签名'],
    ['Resize', '调整大小'],
    ['Shear', '切变'],
    ['Redirect', '重定向'],
    ['Redirect URL', '重定向 URL'],
    ['Redirect to URL', '重定向到 URL'],
    ['Show Completion Screen', '显示完成页'],
    ['Show Text', '显示文本'],
    ['Next Form Page', '下一页表单'],
    ['Embedded Chat', '嵌入式聊天'],
    ['Hosted Chat', '托管聊天页'],
    ['Make Chat Publicly Available', '公开开放聊天'],
    ['Make Available in n8n Chat Hub', '在 n8n 聊天中心可见'],
    ['Initial Message(s)', '初始欢迎语'],
    ['Schema Type', '结构类型'],
    ['JSON Schema', 'JSON Schema'],
    ['JSON Example', 'JSON 示例'],
    ['Generate From JSON Example', '从 JSON 示例生成'],
    ['Specify Input Schema', '指定输入结构'],
    ['Input Schema', '输入结构'],
    ['Second', '秒'],
    ['Seconds', '秒'],
    ['Minute', '分钟'],
    ['Minutes', '分钟'],
    ['Hour', '小时'],
    ['Hours', '小时'],
    ['Month', '月'],
    ['Months', '月'],
    ['Quarters', '季度'],
    ['Millisecond', '毫秒'],
    ['Milliseconds', '毫秒'],
    ['Length', '长度'],
    ['Width', '宽度'],
    ['Height', '高度'],
    ['Left', '左'],
    ['Right', '右'],
    ['Middle', '居中'],
    ['Font Size', '字号'],
    ['Font Color', '字体颜色'],
    ['Image Width', '图片宽度'],
    ['Image Height', '图片高度'],
    ['Horizontal Alignment', '水平对齐'],
    ['Ignore Aspect Ratio', '忽略宽高比'],
    ['Position', '位置'],
    ['Position X', 'X 坐标'],
    ['Position Y', 'Y 坐标'],
    ['Start Position X', '起始 X 坐标'],
    ['Start Position Y', '起始 Y 坐标'],
    ['End Position X', '结束 X 坐标'],
    ['End Position Y', '结束 Y 坐标'],
    ['Immediately', '立即'],
    ['Fuzzy Compare', '模糊比对'],
    ['Include Both Versions', '同时包含两个版本'],
    ['Include in Output', '包含在输出中'],
    ['Include Current Time', '包含当前时间'],
    ['Include User in Output', '输出中包含用户信息'],
    ['Items to Return', '返回数据项'],
    ['First Items', '前几项'],
    ['Last Items', '后几项'],
    ['First Incoming Item', '首条输入数据项'],
    ['First Entry JSON', '首条 JSON 数据'],
    ['First Entry Binary', '首条二进制数据'],
    ['Selected Fields', '指定字段'],
    ['Specified Fields', '指定字段'],
    ['Selected Input Fields', '指定输入字段'],
    ['Selected Other Fields', '指定其他字段'],
    ['No Input Fields', '不含输入字段'],
    ['No Other Fields', '不含其他字段'],
    ['Individual Fields', '逐个字段'],
    ['All Fields', '全部字段'],
    ['Selector (CSS)', 'CSS 选择器'],
    ['HTML Template', 'HTML 模板'],
    ['Markdown to HTML', 'Markdown 转 HTML'],
    ['HTML to Markdown', 'HTML 转 Markdown'],
    ['Get Current Date', '获取当前日期'],
    ['Format a Date', '格式化日期'],
    ['Extract Part of a Date', '提取日期部分'],
    ['Get Time Between Dates', '计算日期间隔'],
    ['Round a Date', '日期取整'],
    ['Subtract From a Date', '日期相减'],
    ['Add to a Date', '日期相加'],
    ['Round Up', '向上取整'],
    ['Round Down', '向下取整'],
    ['End of Month', '月末'],
    ['Order By', '排序字段'],
    ['Order By Column', '排序列'],
    ['Order By Direction', '排序方向'],
    ['Must Match', '匹配条件'],
    ['Operator', '运算符'],
    ['Limit Type', '限制类型'],
    ['Limit Per Input Row', '每行输入条数上限'],
    ['Max Line Length', '单行最大长度'],
    ['Max Response Characters', '响应最大字符数'],
    ['Optimize Response', '优化响应内容'],
    ['Expected Response Type', '预期响应类型'],
    ['Text to Analyze', '待分析文本'],
    ['Text to Classify', '待分类文本'],
    ['Text To Check', '待检测文本'],
    ['Text Input Field', '文本输入字段'],
    ['Sanitize Text', '净化文本'],
    ['Instructions', '指令说明'],
    ['Suggestions', '建议']
  ]);

  // 公共锚定模板（含 23 条官方/社区节点介绍模板 + 全站相对时间、日期、分页、版本与参数模板）
  const COMMON_RULES = [
    // 分页与计数
    ['Total {n}', '共 {n} 项'],
    ['{n}/page', '{n} 条/页'],
    ['Page {n}', '第 {n} 页'],
    ['Version {id}', '版本 {id}'],
    ['Update ({n} versions behind)', '更新（落后 {n} 个版本）'],
    ['(Latest version: {id})', '（最新版本：{id}）'],
    ['Values {n}', '选项 {n}'],
    ['Parameter: "{id}"', '参数：“{id}”'],
    ['Environment variable: {id}', '环境变量：{id}'],

    // 相对时间与创建日期
    ['1 second ago', '1 秒前'],
    ['{n} seconds ago', '{n} 秒前'],
    ['1 minute ago', '1 分钟前'],
    ['{n} minutes ago', '{n} 分钟前'],
    ['1 hour ago', '1 小时前'],
    ['{n} hours ago', '{n} 小时前'],
    ['1 day ago', '1 天前'],
    ['{n} days ago', '{n} 天前'],
    ['1 week ago', '1 周前'],
    ['{n} weeks ago', '{n} 周前'],
    ['1 month ago', '1 个月前'],
    ['{n} months ago', '{n} 个月前'],
    ['1 year ago', '1 年前'],
    ['{n} years ago', '{n} 年前'],
    ['Created {n} January', '创建于 1 月 {n} 日'],
    ['Created {n} February', '创建于 2 月 {n} 日'],
    ['Created {n} March', '创建于 3 月 {n} 日'],
    ['Created {n} April', '创建于 4 月 {n} 日'],
    ['Created {n} May', '创建于 5 月 {n} 日'],
    ['Created {n} June', '创建于 6 月 {n} 日'],
    ['Created {n} July', '创建于 7 月 {n} 日'],
    ['Created {n} August', '创建于 8 月 {n} 日'],
    ['Created {n} September', '创建于 9 月 {n} 日'],
    ['Created {n} October', '创建于 10 月 {n} 日'],
    ['Created {n} November', '创建于 11 月 {n} 日'],
    ['Created {n} December', '创建于 12 月 {n} 日'],
    ['January {n}', '{n} 年 1 月'],
    ['February {n}', '{n} 年 2 月'],
    ['March {n}', '{n} 年 3 月'],
    ['April {n}', '{n} 年 4 月'],
    ['May {n}', '{n} 年 5 月'],
    ['June {n}', '{n} 年 6 月'],
    ['July {n}', '{n} 年 7 月'],
    ['August {n}', '{n} 年 8 月'],
    ['September {n}', '{n} 年 9 月'],
    ['October {n}', '{n} 年 10 月'],
    ['November {n}', '{n} 年 11 月'],
    ['December {n}', '{n} 年 12 月'],
    ['Jan {n}, {id}', '1 月 {n} 日 {id}'],
    ['Feb {n}, {id}', '2 月 {n} 日 {id}'],
    ['Mar {n}, {id}', '3 月 {n} 日 {id}'],
    ['Apr {n}, {id}', '4 月 {n} 日 {id}'],
    ['May {n}, {id}', '5 月 {n} 日 {id}'],
    ['Jun {n}, {id}', '6 月 {n} 日 {id}'],
    ['Jul {n}, {id}', '7 月 {n} 日 {id}'],
    ['Aug {n}, {id}', '8 月 {n} 日 {id}'],
    ['Sep {n}, {id}', '9 月 {n} 日 {id}'],
    ['Oct {n}, {id}', '10 月 {n} 日 {id}'],
    ['Nov {n}, {id}', '11 月 {n} 日 {id}'],
    ['Dec {n}, {id}', '12 月 {n} 日 {id}'],
    ['Event Date, {date}', '事件日期，{date}'],

    // 执行重试标记
    ['(Retry of {n})', '（重试 #{n}）'],
    ['(Success retry {n})', '（重试成功 #{n}）'],
    ['Retry of execution #{n}', '重试执行 #{n}'],

    // 资源计数
    ['{n} user', '{n} 位用户'],
    ['{n} users', '{n} 位用户'],
    ['{n} workflow', '{n} 个工作流'],
    ['{n} workflows', '{n} 个工作流'],
    ['{n} Workflows', '{n} 个工作流'],
    ['{n} workflows, {n} credentials', '{n} 个工作流，{n} 个凭据'],
    ['{n} preference', '{n} 条偏好'],
    ['{n} preferences', '{n} 条偏好'],
    ['{n} skill', '{n} 项技能'],
    ['{n} skills', '{n} 项技能'],
    ['{n} node:', '{n} 个节点：'],
    ['{n} nodes:', '{n} 个节点：'],
    ['{n} open', '{n} 项待处理'],
    ['{n} of {n} compatible', '{n} / {n} 个兼容'],
    ['{n} of {n} scopes selected', '已选 {n} / {n} 项权限范围'],
    ['{provider} node version {id}', '{provider} 节点版本 {id}'],

    // 官方与社区节点介绍锚定模板（覆盖 399 条官方内置节点介绍 + 500+ 社区节点介绍）
    ['Connect to the {provider} MCP Server', '连接至 {provider} MCP 服务器'],
    ['Consume the {provider} REST API', '调用 {provider} REST API'],
    ['Consume {provider} REST API', '调用 {provider} REST API'],
    ['Consume {provider} API (Beta)', '调用 {provider} API（测试版）'],
    ['Consume the {provider} API.', '调用 {provider} API。'],
    ['Consume the {provider} API', '调用 {provider} API'],
    ['Consume {provider} API.', '调用 {provider} API。'],
    ['Consume {provider} API', '调用 {provider} API'],
    ['Access data on {provider}', '访问 {provider} 上的数据'],
    ['Starts the workflow when {provider} events occur.', '当发生 {provider} 事件时启动工作流。'],
    ['Starts the workflow when {provider} events occur', '当发生 {provider} 事件时启动工作流'],
    ['Handle {provider} events via webhooks (Beta)', '通过 Webhook 处理 {provider} 事件（测试版）'],
    ['Handle {provider} events via webhooks.', '通过 Webhook 处理 {provider} 事件。'],
    ['Handle {provider} events via webhooks', '通过 Webhook 处理 {provider} 事件'],
    ['Handle {provider} events via webhook', '通过 Webhook 处理 {provider} 事件'],
    ['Get, add and update data in {provider}', '在 {provider} 中查询、新增和更新数据'],
    ['Add and update data in {provider}', '在 {provider} 中新增和更新数据'],
    ['Create and edit data in {provider}', '在 {provider} 中创建和编辑数据'],
    ['Read, update and write data to {provider}', '读取、更新并写入 {provider} 数据'],
    ['Interact with the {provider} API', '与 {provider} API 交互'],
    ['Interact with {provider} API', '与 {provider} API 交互'],
    ['Interact with {provider}', '与 {provider} 交互'],
    ['Use the {provider} API', '使用 {provider} API'],
    ['Use {provider} API', '使用 {provider} API'],
    ['Use Embeddings {provider}', '使用 {provider} 嵌入模型'],
    ['Use {provider} Embeddings', '使用 {provider} 嵌入模型'],
    ['Language Model {provider}', '{provider} 语言模型'],
    ['Chat Model {provider}', '{provider} 对话模型'],
    ['Work with your data in {provider} Vector Store', '在 {provider} 向量存储中操作数据'],
    ['Stores the chat history in {provider}.', '将聊天记录保存在 {provider} 中。'],
    ['Stores the chat history in {provider}', '将聊天记录保存在 {provider} 中'],
    ['Fetches {id} from {provider} and starts the workflow on specified polling intervals.', '按指定轮询间隔从 {provider} 拉取 {id} 并启动工作流。'],
    ['Fetches {id} from {provider} and starts the workflow on specified polling intervals', '按指定轮询间隔从 {provider} 拉取 {id} 并启动工作流'],
    ['Starts the workflow on a {provider} form submission.', '收到 {provider} 表单提交时启动工作流。'],
    ['Starts the workflow on a {provider} form submission', '收到 {provider} 表单提交时启动工作流'],
    ['Starts the workflow on a {provider} update (Beta)', '收到 {provider} 更新时启动工作流（测试版）'],
    ['Starts the workflow on a {provider} update', '收到 {provider} 更新时启动工作流'],
    ['Starts the workflow on an {provider} event', '收到 {provider} 事件时启动工作流'],
    ['Starts the workflow on a {provider} event', '收到 {provider} 事件时启动工作流'],
    ['Listens to {provider}', '监听 {provider}'],
    ['Triggers the workflow when {provider}', '当 {provider} 时触发工作流'],
    ['Connect to {provider}', '连接至 {provider}']
  ];

  // 2. 页面分区：按路径正则区分特定页面文案、覆盖项与碎片化句子。
  const SCOPES = [
    // A01 assistant ^/(?:assistant|instance-ai)(?:/.*)?$
    {
      id: 'A01',
      slug: 'assistant',
      path: /^\/(?:assistant|instance-ai)(?:\/.*)?$/,
      exact: new Map([
        ['Build and debug faster with the n8n Assistant', '使用 n8n 助手更快地构建与调试'],
        ['Build and edit workflows through conversation', '通过对话构建和编辑工作流'],
        ['Debug failed executions and suggest fixes', '排查失败的执行记录并提供修复建议'],
        ['Ask anything about n8n and get contextual help', '随时提问 n8n 相关问题并获取上下文帮助'],
        ['Get started', '立即开始'],
        ['Set up later in Settings', '稍后在设置中配置'],
        ['Turn off for this instance', '在此实例中关闭']
      ]),
      rules: [],
      overrides: new Map(),
      fragments: []
    },

    // H01 home-overview ^/(?:home|projects/[^/]+)/(?:workflows|agents|credentials|executions|variables|datatables|folders)(?:/.*)?$
    {
      id: 'H01',
      slug: 'home-overview',
      path: /^\/(?:home|projects\/[^/]+)(?:\/(?:workflows|agents|credentials|executions|variables|datatables|folders))?(?:\/.*)?$/,
      exact: new Map([
        ['Upgrade to unlock variables', '升级以解锁变量功能'],
        ['Variables can be used to store and access data across workflows. Reference them in n8n using the prefix', '变量可用于跨工作流存储与访问数据。在 n8n 中引用时请使用前缀'],
        ['). Variables are immutable and cannot be modified within your workflows.', '）。变量不可变，无法在工作流运行过程中修改。'],
        ['(e.g.', '（例如'],
        ['Basic Auth |', '基础认证 |'],
        ['Bearer Auth |', 'Bearer 认证 |'],
        ['Header Auth |', '请求头认证 |'],
        ['SMTP |', 'SMTP |'],
        ['IMAP |', 'IMAP |']
      ]),
      rules: [
        ['{provider} |', '{provider} |']
      ],
      overrides: new Map(),
      fragments: []
    },

    // I01 insights ^/insights(?:/.*)?$
    {
      id: 'I01',
      slug: 'insights',
      path: /^\/insights(?:\/.*)?$/,
      exact: new Map([
        ['Upgrade to access more detailed insights', '升级以查看更详细的洞察数据'],
        ['Gain access to more granular, per-workflow insights and visual breakdown of production executions over different time periods.', '获取更细粒度的单工作流洞察，以及不同时间维度下的生产执行可视化分析。']
      ]),
      rules: [],
      overrides: new Map(),
      fragments: []
    },

    // W01 workflow-editor ^/workflow(?:/.*)?$
    {
      id: 'W01',
      slug: 'workflow-editor',
      path: /^\/workflow(?:\/.*)?$/,
      exact: new Map([
        ['Execution Logic', '执行逻辑'],
        ['Select execution order', '选择执行顺序'],
        ['Error Workflow (to notify when this one errors)', '错误通知工作流（当前工作流出错时触发）'],
        ['Select workflow', '选择工作流'],
        ['Timezone', '时区'],
        ['Select timezone', '选择时区'],
        ['Save failed production executions', '保存失败的生产执行'],
        ['Save successful production executions', '保存成功的生产执行'],
        ['Save manual executions', '保存手动执行'],
        ['Save execution progress', '保存执行进度'],
        ['Redact production execution data', '脱敏生产执行数据'],
        ['Redact manual execution data', '脱敏手动执行数据'],
        ['Timeout Workflow', '工作流超时控制'],
        ['Estimated time saved', '预计节省时间'],
        ['Minutes per production execution', '每次生产执行节省（分钟）'],
        ['Which executions is this workflow saving?', '此工作流正在保存哪些执行记录？'],
        ['Copy to editor', '复制到编辑器'],
        ['Delete this execution', '删除此执行记录'],
        ['Retry of execution', '重试执行'],
        ['Test your AI workflow over multiple inputs', '使用多组输入测试你的 AI 工作流'],
        ['Evaluations measure performance against a test dataset.', '评估功能会基于测试数据集衡量工作流表现。'],
        ['Wire up a test dataset', '连接测试数据集'],
        ['Create a Data table or Google Sheet with one input per row', '创建数据表或 Google Sheet，每行填写一组输入'],
        ['Add an evaluation trigger to your workflow and wire it up', '向工作流添加评估触发器并完成连线'],
        ['Add evaluation trigger', '添加评估触发器'],
        ['Write workflow outputs back to dataset', '将工作流输出写回数据集'],
        ['Set up a quality score', '配置质量评分'],
        ['Run in editor', '在编辑器中运行'],
        ['or', '或']
      ]),
      rules: [
        ['Workflow settings for {id}', '工作流设置：{id}'],
        ['in {id}', '耗时 {id}'],
        ['Running for {id}', '已运行 {id}'],
        ['Error in {id}', '出错，耗时 {id}']
      ],
      overrides: new Map([
        ['Operations', '操作']
      ]),
      fragments: []
    },

    // S01 settings-personal ^/settings/personal/?$
    {
      id: 'S01',
      slug: 'settings-personal',
      path: /^\/settings\/personal\/?$/,
      exact: new Map([
        ['Your name, sign-in security, and how n8n looks for you. These settings only affect your account.', '你的姓名、登录安全与界面外观设置。这些设置仅对你的账户生效。'],
        ['Basic information', '基本信息'],
        ['Profile picture', '头像'],
        ['First name', '名'],
        ['Last name', '姓'],
        ['The password you use to sign in.', '你用于登录的密码。'],
        ['Change password', '修改密码'],
        ['Two-factor authentication (2FA)', '双因素认证（2FA）'],
        ['Not set up. Adds a second verification step when you sign in.', '尚未设置。登录时增加第二道验证步骤。'],
        ['Enable 2FA', '启用 2FA'],
        ['Personalization', '个性化'],
        ['Theme', '主题'],
        ['How n8n looks in this browser.', 'n8n 在当前浏览器中的外观主题。'],
        ['System default', '跟随系统'],
        ['Light theme', '浅色主题'],
        ['Dark theme', '深色主题'],
        ["Use a password that you don't use for other accounts.", '请使用未在其他账户中使用过的密码。'],
        ['New password', '新密码'],
        ['8+ characters', '至少 8 个字符'],
        ['1 number', '至少 1 个数字'],
        ['1 capital letter', '至少 1 个大写字母'],
        ['Set up authenticator app', '设置身份验证器应用'],
        ['1. Scan the QR code', '1. 扫描二维码'],
        ["Use an authenticator app, such as Google Authenticator or 1Password. If you can't scan the code, enter the key below it.", '使用身份验证器应用（如 Google Authenticator 或 1Password）扫描；若无法扫码，可手动输入下方密钥。'],
        ['2. Enter the 6-digit code from the app', '2. 输入应用生成的 6 位验证码']
      ]),
      rules: [],
      overrides: new Map(),
      fragments: []
    },

    // S02 settings-users ^/settings/users/?$
    {
      id: 'S02',
      slug: 'settings-users',
      path: /^\/settings\/users\/?$/,
      exact: new Map([
        ['User', '用户'],
        ['Instance role', '实例角色'],
        ['Last Active', '最近活跃'],
        ['Projects', '项目'],
        ['Search by name or email', '按姓名或邮箱搜索'],
        ['Invite new users', '邀请新用户'],
        ['New User Email Addresses', '新用户邮箱地址'],
        ['Create invite link', '生成邀请链接'],
        ['to unlock the ability to create additional admin users', '以解锁创建更多管理员用户的能力']
      ]),
      rules: [],
      overrides: new Map(),
      fragments: []
    },

    // S03 settings-roles ^/settings/(?:roles|instance-roles|project-roles)(?:/.*)?$
    {
      id: 'S03',
      slug: 'settings-roles',
      path: /^\/settings\/(?:roles|instance-roles|project-roles)(?:\/.*)?$/,
      exact: new Map([
        ['Instance roles', '实例角色'],
        ['Project roles', '项目角色'],
        ["Roles allow you to manage specific permissions tailored to your team's needs. Define granular access to workflows, credentials, project resources and instance settings. Learn more in", '角色功能可按团队需求精细管理权限，灵活控制对工作流、凭据、项目资源和实例设置的访问。更多详情请查看'],
        ['Upgrade to Enterprise to unlock custom roles. It will allow to create custom, granular permissions that let you fine-tune access.', '升级至企业版即可解锁自定义角色，创建细粒度权限以精准控制访问。']
      ]),
      rules: [],
      overrides: new Map(),
      fragments: []
    },

    // S04 settings-authentication ^/settings/authentication(?:/.*)?$
    {
      id: 'S04',
      slug: 'settings-authentication',
      path: /^\/settings\/authentication(?:\/.*)?$/,
      exact: new Map([
        ['Back to Authentication', '返回身份认证'],
        ['Sign-in methods', '登录方式'],
        ['Requirements', '安全要求'],
        ['Choose how people sign in to this instance: single sign-on (SSO) through your identity provider, or LDAP.', '选择成员登录此实例的方式：通过身份提供商使用单点登录（SSO），或使用 LDAP。'],
        ['Single sign-on (SSO)', '单点登录（SSO）'],
        ['Single Sign-On', '单点登录'],
        ['Let people sign in through your identity provider with SAML or OpenID Connect.', '允许成员通过身份提供商使用 SAML 或 OpenID Connect 登录。'],
        ['Configure SSO to let your team sign in using your identity provider. Supports SAML 2.0 and OpenID Connect protocols.', '配置 SSO 让团队通过身份提供商登录，支持 SAML 2.0 与 OpenID Connect 协议。'],
        ['Use Single Sign On to consolidate authentication into a single platform to improve security and agility.', '使用单点登录将身份验证整合至统一平台，提升安全性与管理效率。'],
        ['Let people sign in with their directory account and keep users in sync.', '允许成员使用目录账户登录并保持用户同步。'],
        ["LDAP allows users to authenticate with their centralized account. It's compatible with services that provide an LDAP interface like Active Directory, Okta and Jumpcloud.", 'LDAP 允许用户使用集中式账户登录，兼容 Active Directory、Okta、Jumpcloud 等提供 LDAP 接口的服务。'],
        ['LDAP is available as a paid feature. Learn more about it.', 'LDAP 为付费功能，了解更多详情。'],
        ['Two-factor authentication', '双因素认证'],
        ['Require two-factor authentication for people who sign in with email and password. Managed in Policies.', '要求使用邮箱和密码登录的成员启用双因素认证（在“安全策略”中管理）。']
      ]),
      rules: [],
      overrides: new Map(),
      fragments: []
    },

    // S05 settings-mcp ^/settings/mcp(?:/.*)?$
    {
      id: 'S05',
      slug: 'settings-mcp',
      path: /^\/settings\/mcp(?:\/.*)?$/,
      exact: new Map([
        ['Back to Instance level MCP', '返回实例级 MCP'],
        ['Connection details', '连接详情'],
        ['Access', '访问权限'],
        ['Connected clients', '已连接客户端'],
        ['Workflows enabled', '已启用工作流'],
        ['Agents enabled', '已启用 Agents'],
        ['Enable workflows', '启用工作流'],
        ['Enable MCP access', '启用 MCP 访问'],
        ['Let AI assistants and IDEs connect to this instance over the Model Context Protocol (MCP), then control which tools and workflows they can use.', '允许 AI 助手和 IDE 通过模型上下文协议（MCP）连接此实例，并控制它们可使用的工具与工作流。'],
        ['Connect AI assistants to build and run workflows', '连接 AI 助手以构建和运行工作流'],
        ['Let MCP clients like Claude Code and Cursor build, run, and iterate on workflows in your instance.', '允许 Claude Code、Cursor 等 MCP 客户端在此实例中构建、运行和迭代工作流。'],
        ['Choose which workflows connected clients can reach over MCP. Changes apply immediately.', '选择已连接客户端可通过 MCP 访问的工作流，更改会立即生效。'],
        ['Choose which agents connected clients can reach over MCP. Changes apply immediately.', '选择已连接客户端可通过 MCP 访问的 Agent，更改会立即生效。'],
        ['Assistants and IDEs connected to this instance over MCP, what they can access, and when they were last active.', '查看通过 MCP 连接到此实例的助手与 IDE、其可访问范围及最近活跃时间。']
      ]),
      rules: [],
      overrides: new Map(),
      fragments: []
    },

    // S06 settings-assistant ^/settings/assistant(?:/.*)?$
    {
      id: 'S06',
      slug: 'settings-assistant',
      path: /^\/settings\/assistant(?:\/.*)?$/,
      exact: new Map([
        ['Control how the n8n Assistant runs on this instance and what data it can use.', '控制 n8n 助手在此实例中的运行方式及其可访问的数据。'],
        ['n8n Assistant docs', 'n8n 助手文档'],
        ['Build automations by describing them', '用自然语言描述即可构建自动化'],
        ['Describe what you want to automate. The n8n Assistant plans, builds, tests, and fixes workflows and AI agents in your projects.', '描述你想要自动化的任务，n8n 助手将在你的项目中规划、构建、测试并修复工作流与 AI Agent。'],
        ['Enable n8n Assistant', '启用 n8n 助手'],
        ['You control permissions, MCP access, and what data is sent to the model after enabling.', '启用后，你可以控制权限、MCP 访问以及发送给模型的数据范围。'],
        ['Needs first setup', '需要首次配置']
      ]),
      rules: [],
      overrides: new Map(),
      fragments: []
    },

    // S07 settings-agents ^/settings/agents/?$
    {
      id: 'S07',
      slug: 'settings-agents',
      path: /^\/settings\/agents\/?$/,
      exact: new Map([
        ['Build agents that use tools, respond to messages, and run on a schedule.', '构建可调用工具、响应消息并按计划运行的 Agent。'],
        ['Read about setup and current limits in the', '关于配置方式与当前限制，请查阅'],
        ['Agents docs', 'Agents 文档'],
        ['Enable Agents', '启用 Agents'],
        ['Allow users to build and run agents. Turning this off blocks new runs and cancels pending messages. Active runs can finish. Saved agents and history stay available when you enable Agents again.', '允许用户构建和运行 Agent。关闭后会阻止新运行并取消待处理消息，正在进行的运行可正常结束；重新启用后，已保存的 Agent 与历史记录仍会保留。'],
        ['Shared sandbox', '共享沙箱'],
        ['Agents and Assistant use the same sandbox connection. Changes here affect both.', 'Agents 与助手共用同一个沙箱连接，此处的修改将同时影响两者。']
      ]),
      rules: [],
      overrides: new Map(),
      fragments: []
    },

    // S08 settings-context ^/settings/context(?:/.*)?$
    {
      id: 'S08',
      slug: 'settings-context',
      path: /^\/settings\/context(?:\/.*)?$/,
      exact: new Map([
        ['Back to Context', '返回上下文'],
        ['A centralized place to manage reusable information and resources. Applied across n8n assistant, workflows, agents, and connected AI tools', '集中管理可复用的信息与资源，应用于 n8n 助手、工作流、Agents 及已连接的 AI 工具'],
        ['Preferences', '偏好'],
        ['Preference', '偏好'],
        ['Make AI work more like you do', '让 AI 更贴合你的工作方式'],
        ['Skills', '技能'],
        ['Skill', '技能'],
        ['Teach the assistant and agents how to work', '教助手和 Agents 如何处理任务'],
        ['Sources', '数据源'],
        ['Share your preferred communication style, nodes, credentials, and ways of building workflows and agents. The n8n assistant and connected AI tools will use these preferences when they work with you.', '分享你偏好的沟通风格、常用节点、凭据以及搭建工作流和 Agent 的习惯。n8n 助手与已连接的 AI 工具在协助你时会参考这些偏好。'],
        ['Search preferences...', '搜索偏好…'],
        ['Create preference', '创建偏好'],
        ['Created by', '创建者'],
        ['No preferences yet', '暂无偏好'],
        ['Add guidance for how AI communicates, chooses nodes, and builds workflows and agents', '添加关于 AI 如何沟通、挑选节点以及构建工作流与 Agent 的指导规则'],
        ['Give the n8n assistant and your agents a shared way to handle specific tasks.', '为 n8n 助手与你的 Agents 提供统一的特定任务处理方式。'],
        ['Search skills by name...', '按名称搜索技能…'],
        ['Create skills', '创建技能'],
        ['Create skill', '创建技能'],
        ['No skills yet', '暂无技能'],
        ['Add a skill by hand or upload a SKILL.md file. Agents in the scope of the skill can then use it.', '手动添加技能或上传 SKILL.md 文件，处于作用域内的 Agents 即可使用该技能。'],
        ['Connect to GitHub', '连接至 GitHub'],
        ['Create manually', '手动创建']
      ]),
      rules: [],
      overrides: new Map(),
      fragments: []
    },

    // S09 settings-chat ^/settings/chat/?$
    {
      id: 'S09',
      slug: 'settings-chat',
      path: /^\/settings\/chat\/?$/,
      exact: new Map([
        ['Enable Chat', '启用聊天'],
        ['When disabled, Chat is hidden across the app and its API endpoints are turned off. You can re-enable it here at any time.', '停用后，聊天功能将在全站隐藏且对应 API 端点关闭。你随时可在此重新启用。'],
        ['Chat is currently disabled. Enable it above to configure providers.', '聊天功能当前已停用，请在上方启用后再配置模型提供商。']
      ]),
      rules: [],
      overrides: new Map(),
      fragments: []
    },

    // S10 settings-api ^/settings/api/?$
    {
      id: 'S10',
      slug: 'settings-api',
      path: /^\/settings\/api\/?$/,
      exact: new Map([
        ['Use your API key to control n8n programmatically. Try it in the', '使用 API 密钥以编程方式控制 n8n。你可以在'],
        ['API playground', 'API 演练场'],
        [', or use the', '中体验，或直接使用'],
        ['Webhook node', 'Webhook 节点'],
        ['if you only need to trigger workflows. You can learn more in the', '（若仅需触发工作流）。更多信息请查看'],
        ['Mine', '我的'],
        ['Create API key', '创建 API 密钥'],
        ['Create API Key', '创建 API 密钥'],
        ['Expiration', '过期时间'],
        ['Last used', '最近使用'],
        ['e.g Internal Project', '例如：内部项目'],
        ['All Full access to everything this instance offers.', '全部：拥有此实例提供的所有完整访问权限。'],
        ['Full access to everything this instance offers.', '拥有此实例提供的所有完整访问权限。'],
        ['Read only View workflows and data without making changes.', '只读：仅查看工作流和数据，不做任何修改。'],
        ['View workflows and data without making changes.', '仅查看工作流和数据，不做任何修改。'],
        ['Custom Choose exactly which scopes to grant.', '自定义：精确勾选要授予的权限范围。'],
        ['Choose exactly which scopes to grant.', '精确勾选要授予的权限范围。']
      ]),
      rules: [
        ['The API key will expire on {date}', '该 API 密钥将于 {date} 过期']
      ],
      overrides: new Map(),
      fragments: []
    },

    // S12 settings-security ^/settings/security/?$
    {
      id: 'S12',
      slug: 'settings-security',
      path: /^\/settings\/security\/?$/,
      exact: new Map([
        ['Manage security policies for this instance.', '管理此实例的安全策略。'],
        ['Two-factor authentication', '双因素认证'],
        ['Enforce two-factor authentication', '强制启用双因素认证'],
        ['Require two-factor authentication for users who sign in with email and password.', '要求使用邮箱和密码登录的用户启用双因素认证。'],
        ['Data redaction', '数据脱敏'],
        ['Enforce data redaction', '强制执行数据脱敏'],
        ['Set the minimum redaction level for execution data across this instance.', '为此实例的执行数据设置最低脱敏级别。'],
        ['Redact executions', '脱敏执行数据'],
        ['Production executions (Recommended)', '生产执行（推荐）'],
        ['Publishing workflows', '发布工作流'],
        ['Allow users to publish workflows from personal spaces. Turning this off doesn’t unpublish existing workflows.', '允许用户在个人空间发布工作流。关闭后不会取消发布已有工作流。'],
        ['Existing published workflows', '已有已发布工作流'],
        ['Sharing workflows and credentials', '共享工作流与凭据'],
        ['Allow users to share workflows and credentials from personal spaces. Turning this off doesn’t affect existing shares.', '允许用户在个人空间共享工作流和凭据。关闭后不影响已有共享。'],
        ['Existing shares', '已有共享'],
        ['Public API Limits', '公共 API 速率限制'],
        ['Enable API key rate limits', '启用 API 密钥速率限制'],
        ['Cap how many requests your public', '限制你的公共'],
        ['API keys', 'API 密钥'],
        ['can make with', '的请求频次，详情查看'],
        ['rate limits', '速率限制']
      ]),
      rules: [],
      overrides: new Map(),
      fragments: []
    },

    // S13-S15 enterprise-ops ^/settings/(?:external-secrets|environments|log-streaming)/?$
    {
      id: 'S13',
      slug: 'settings-enterprise-ops',
      path: /^\/settings\/(?:external-secrets|environments|log-streaming)\/?$/,
      exact: new Map([
        ['Use multiple instances for different environments (dev, prod, etc.), deploying between them via a Git repository.', '为不同环境（开发、生产等）使用多个实例，并通过 Git 仓库在各环境间部署。'],
        ['Send logs to external endpoints of your choice. You can also write logs to a file or the console using environment variables.', '将日志发送至指定的外部端点，也可通过环境变量将日志写入文件或控制台。'],
        ['Log Streaming is available as a paid feature. Learn more about it.', '日志流为付费功能，了解更多详情。']
      ]),
      rules: [],
      overrides: new Map(),
      fragments: []
    },

    // S16 settings-opentelemetry ^/settings/opentelemetry/?$
    {
      id: 'S16',
      slug: 'settings-opentelemetry',
      path: /^\/settings\/opentelemetry\/?$/,
      exact: new Map([
        ['Export workflow and node spans to any OTLP collector. Every setting mirrors an n8n environment variable.', '将工作流和节点 Span 导出到任意 OTLP 收集器。每项设置均对应一个 n8n 环境变量。'],
        ['Tracing is off. No traces leave this instance.', '追踪已关闭，此实例不会向外发送任何追踪数据。'],
        ['Enable OpenTelemetry', '启用 OpenTelemetry'],
        ['Collector connection', '收集器连接'],
        ['OTLP endpoint', 'OTLP 端点'],
        ['The base URL of your OTLP collector (e.g. https://collector.example.com).', '你的 OTLP 收集器基础 URL（例如 https://collector.example.com）。'],
        ['Protocol', '协议'],
        ['How spans are sent to the collector. Most collectors accept HTTP on port 4318 and gRPC on port 4317.', '向收集器发送 Span 的协议。大多数收集器在 4318 端口接收 HTTP，在 4317 端口接收 gRPC。'],
        ['Trace path', '追踪路径'],
        ['Appended to the endpoint. /v1/traces is the OTLP default.', '追加在端点 URL 之后，OTLP 默认路径为 /v1/traces。'],
        ['Service name', '服务名称'],
        ['How this instance appears in your collector.', '此实例在收集器中显示的服务名称。'],
        ['Custom headers', '自定义请求头'],
        ['Sent with every OTLP export. Use for Bearer tokens or tenant IDs.', '每次导出 OTLP 数据时附带发送，可用于传递 Bearer Token 或租户 ID。'],
        ['Add header', '添加请求头'],
        ['Startup connectivity timeout', '启动连通性检测超时'],
        ['Reachability check at startup. n8n boots regardless.', '启动时的连通性探测超时；即使失败 n8n 仍会正常启动。'],
        ['Verify configuration', '验证配置'],
        ['Send a test span to check n8n can reach your collector.', '发送一条测试 Span 以检查 n8n 能否连通你的收集器。'],
        ['Send test trace', '发送测试追踪'],
        ['Tracing', '追踪设置'],
        ['Trace sample rate', '追踪采样率'],
        ['Fraction of traces exported. 1.00 = all traces.', '导出的追踪比例。1.00 表示全量导出。'],
        ['of 1.00', '/ 1.00'],
        ['Include node spans', '包含节点 Span'],
        ['One span per node, or workflow-level spans only.', '为每个节点生成独立 Span，或仅记录工作流级别 Span。'],
        ['Send workflow start spans', '发送工作流启动 Span'],
        ['Send a 0 ms span when a run starts, so it shows before the run ends.', '运行开始时发送一条 0 ms 的 Span，以便在运行结束前就能看到记录。'],
        ['Send node start spans', '发送节点启动 Span'],
        ['Send a 0 ms span when each node starts.', '每个节点开始执行时发送一条 0 ms 的 Span。'],
        ['Send outbound trace headers', '透传出站追踪请求头'],
        ['Add W3C trace headers to the HTTP requests that n8n sends, so the services it calls join the same trace. n8n sends the traceparent, and the caller baggage when it has some and the propagators include it.', '在 n8n 发出的 HTTP 请求中注入 W3C 追踪请求头，使下游服务加入同一条追踪链路（包含 traceparent 及可用的 baggage）。'],
        ['Track published workflows only', '仅追踪已发布工作流'],
        ['Skip manual canvas runs. Less noise in production.', '跳过画布上的手动运行，减少生产环境噪点。']
      ]),
      rules: [],
      overrides: new Map(),
      fragments: []
    },

    // S17 settings-migration-report ^/settings/migration-report(?:/.*)?$
    {
      id: 'S17',
      slug: 'settings-migration-report',
      path: /^\/settings\/migration-report(?:\/.*)?$/,
      exact: new Map([
        ['Workflow issues', '工作流问题'],
        ['Instance issues', '实例问题'],
        ['Executions will fail', '执行将会失败'],
        ['Executions might fail', '执行可能失败'],
        ['Behavior changes', '行为变更'],
        ['Capability removed', '功能移除'],
        ['Edit Image versions below 2 are removed', '已移除 2.0 以下版本的 Edit Image 节点'],
        ['n8n 3.0 removes Edit Image versions 1 and 1.1, so workflows that use them fail. Upgrade each node to version 2. Version 2 uses a different image library, so some operations can change output shape or appearance.', 'n8n 3.0 移除了 Edit Image 1 与 1.1 版本，使用这些版本的工作流将执行失败。请将相关节点升级至版本 2（版本 2 更换了图像库，部分操作的输出尺寸或外观可能有所变化）。'],
        ['Compression node limits are lowered', 'Compression 节点默认上限已调低'],
        ['The default maximum decompressed size goes down from 2 GiB to 256 MiB, and the default maximum number of ZIP entries goes down from 5000 to 1000. Only the defaults change. You can set the limits to keep the current values.', '默认最大解压体积从 2 GiB 下调至 256 MiB，默认 ZIP 条目上限从 5000 下调至 1000。仅默认值变更，你可通过配置保留原上限。'],
        ['Task runner timeout default is reduced to 1 minute', '任务运行器默认超时缩短至 1 分钟'],
        ['The default of N8N_RUNNERS_TASK_TIMEOUT goes down from 300 seconds (5 minutes) to 60 seconds (1 minute). Only the default changes. You can set the variable to keep the current timeout.', 'N8N_RUNNERS_TASK_TIMEOUT 默认值从 300 秒（5 分钟）降至 60 秒（1 分钟）。仅默认值变更，可通过环境变量维持原超时时间。'],
        ['Unverified community packages are disabled by default', '默认禁用未验证的社区包'],
        ['The default of N8N_UNVERIFIED_PACKAGES_ENABLED changes to false. Installed community packages that are not verified by n8n will stop loading unless the variable is explicitly set to true.', 'N8N_UNVERIFIED_PACKAGES_ENABLED 默认值改为 false。未经 n8n 验证的已安装社区包将停止加载，除非显式将该变量设为 true。'],
        ['Workflow import from URL is removed', '已移除“从 URL 导入工作流”功能'],
        ['The "Import from URL" option in the editor is removed.', '编辑器中的“从 URL 导入”选项已被移除。']
      ]),
      rules: [
        [
          '{n} of your {n} workflows are already compatible with version {id}. Review the details below to understand and resolve any compatibility problems. Learn more about all breaking changes in our',
          '你的 {n} 个工作流中已有 {n} 个兼容版本 {id}。请查看下方详情以了解并解决兼容性问题。如需了解全部破坏性变更，请查看我们的'
        ]
      ],
      overrides: new Map(),
      fragments: []
    },

    // S18 settings-usage ^/settings/usage/?$
    {
      id: 'S18',
      slug: 'settings-usage',
      path: /^\/settings\/usage\/?$/,
      exact: new Map([
        ['You’re on the', '你当前使用的是'],
        ["You're on the", '你当前使用的是'],
        ['Community', '社区'],
        ['Edition', '版'],
        ['Registered', '已注册'],
        ['Published workflows', '已发布工作流'],
        ['Published workflows with multiple triggers count multiple times. Error and Sub-workflow triggers are excluded.', '包含多个触发器的已发布工作流会按触发器数量重复计次（错误触发器与子工作流触发器不计入）。'],
        ['Enter activation key', '输入激活密钥'],
        ['Manage plan', '管理套餐']
      ]),
      rules: [],
      overrides: new Map(),
      fragments: []
    }
  ];

  // 3. 配置：属性白名单、必须跳过的区域与保留英文词
  const ATTRS = ['placeholder', 'title', 'aria-label', 'alt', 'aria-description'];
  const BLOCK = [
    'script',
    'style',
    'noscript',
    'code',
    'pre',
    'kbd',
    'textarea',
    'iframe',
    '[contenteditable="true"]',
    '.cm-editor',
    '.monaco-editor',
    '.ag-cell',
    '[data-test-id="workflow-card-name"]',
    '[data-test-id="resources-list-item-workflow"] h2',
    '[data-test-id="credential-card-name"]',
    '[data-test-id="resources-list-item-credential"] h2',
    '[data-test-id="data-table-card-name"]',
    '[data-test-id="resources-list-item-dataTable"] h2',
    '[data-test-id="data-table-column-header-text"]',
    '[data-test-id="workflow-name-input"] span',
    '[data-test-id="canvas-node-label"]',
    '[data-test-id="sticky-content"]',
    '[data-test-id="ndv-data-display"]',
    'read-frog',
    '[data-read-frog]',
    '[class*="read-frog"]'
  ].join(',');

  const PRESERVED = new Set([
    'n8n', 'AI', 'API', 'MCP', 'OTLP', 'OpenTelemetry', 'LDAP', 'SSO', '2FA', 'JSON', 'CSV', 'XML', 'HTML',
    'URL', 'HTTP', 'HTTPS', 'gRPC', 'SSH', 'SFTP', 'FTP', 'SMTP', 'IMAP', 'JWT', 'SSL', 'TLS', 'SQL',
    'ID', 'Ctrl', 'Alt', 'Shift', 'Esc', 'Del', 'Space', 'GET', 'POST', 'PUT', 'PATCH', 'HEAD', 'OPTIONS',
    'Git', 'Webhook', 'Markdown', 'Agents', 'OpenAI', 'Anthropic', 'Google Gemini', 'Ollama', 'DeepSeek',
    'Groq', 'MiniMax', 'Moonshot', 'Moonshot Kimi', 'Qwen Cloud', 'OpenRouter', 'Slack', 'Telegram',
    'Discord', 'Gmail', 'GitHub', 'Notion', 'Postgres', 'MySQL', 'MongoDB', 'Redis', 'Snowflake'
  ]);

  const PLACEHOLDER_RE = {
    n: '([\\d,]+(?:\\.\\d+)?)',
    amount: '([$€£¥]?[\\d,]+(?:\\.\\d+)?)',
    date: '([A-Za-z0-9,:\\-\\/ ]+?)',
    user: '([^\\n]+?)',
    domain: '([A-Za-z0-9.-]+\\.[A-Za-z]{2,})',
    email: '([^\\s@]+@[^\\s@]+\\.[^\\s@]+)',
    url: '(https?:\\/\\/\\S+)',
    id: '([^\\n]+?)',
    token: '([^\\s]+)',
    ip: '([0-9a-fA-F:.]+)',
    model: '([^\\n]+?)',
    provider: '([^\\n]+?)'
  };

  function normalize(text) {
    return (text || '').replace(/\s+/g, ' ').trim();
  }

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function compileRule(source, target) {
    const names = [];
    const regexStr = escapeRegex(source).replace(/\\\{([a-z]+)\\\}/g, (_, name) => {
      names.push(name);
      return PLACEHOLDER_RE[name] || '(.+?)';
    });
    return {
      re: new RegExp(`^${regexStr}$`),
      names,
      target
    };
  }

  function applyRule(rule, text) {
    const m = rule.re.exec(text);
    if (!m) return null;
    let idx = 1;
    return rule.target.replace(/\{([a-z]+)\}/g, () => m[idx++] ?? '');
  }

  const compiledCommonRules = COMMON_RULES.map(([s, t]) => compileRule(s, t));
  const compiledScopes = SCOPES.map(scope => ({
    ...scope,
    compiledRules: (scope.rules || []).map(([s, t]) => compileRule(s, t)),
    compiledFragments: (scope.fragments || []).map(f => ({
      ...f,
      fullRegex: compileRule(f.source, f.source).re,
      spacedRegex: compileRule(f.source, f.source).re,
      atoms: f.atoms.map(([s, t]) => compileRule(s, t))
    }))
  }));

  let pathname = '';
  let currentScopes = [];
  let currentFragments = new Map();

  function selectPath() {
    pathname = location.pathname;
    currentScopes = compiledScopes.filter(s => s.path.test(pathname));
    currentFragments = new Map();
    for (const s of currentScopes) {
      for (const f of s.compiledFragments) {
        const list = currentFragments.get(f.tag) || [];
        list.push(f);
        currentFragments.set(f.tag, list);
      }
    }
  }
  selectPath();

  function translateText(raw) {
    const text = normalize(raw);
    if (!text || !/[A-Za-z]/.test(text) || PRESERVED.has(text)) return null;
    for (const s of currentScopes) {
      if (s.overrides.has(text)) return s.overrides.get(text);
    }
    for (const s of currentScopes) {
      if (s.exact.has(text)) return s.exact.get(text);
    }
    if (COMMON_EXACT.has(text)) return COMMON_EXACT.get(text);
    for (const s of currentScopes) {
      for (const r of s.compiledRules) {
        const out = applyRule(r, text);
        if (out !== null) return out;
      }
    }
    for (const r of compiledCommonRules) {
      const out = applyRule(r, text);
      if (out !== null) return out;
    }
    return null;
  }

  function keepWhitespace(raw, translated) {
    const lead = raw.match(/^\s*/)[0];
    const trail = raw.match(/\s*$/)[0];
    return `${lead}${translated}${trail}`;
  }

  const ownText = new WeakMap();
  const ownAttributes = new WeakMap();

  function skip(element) {
    if (!element || element.nodeType !== 1) return true;
    return Boolean(element.closest(BLOCK));
  }

  function writeText(node, raw, translated) {
    const next = keepWhitespace(raw, translated);
    if (node.nodeValue === next) return;
    ownText.set(node, next);
    node.nodeValue = next;
  }

  function processText(node) {
    const el = node.parentElement;
    if (skip(el)) return;
    const raw = node.nodeValue;
    if (!raw || ownText.get(node) === raw) return;
    const translated = translateText(raw);
    if (translated !== null) {
      writeText(node, raw, translated);
    } else {
      collectMiss(normalize(raw), el, 'text');
    }
  }

  function processAttributes(element) {
    if (skip(element)) return;
    let map = ownAttributes.get(element);
    for (const attr of ATTRS) {
      const val = element.getAttribute(attr);
      if (!val) continue;
      if (map && map.get(attr) === val) continue;
      const translated = translateText(val);
      if (translated !== null) {
        const next = keepWhitespace(val, translated);
        if (!map) { map = new Map(); ownAttributes.set(element, map); }
        map.set(attr, next);
        if (val !== next) element.setAttribute(attr, next);
      } else {
        collectMiss(normalize(val), element, `attr:${attr}`);
      }
    }
    if (element.tagName === 'INPUT' && /^(button|submit|reset)$/i.test(element.type) && element.value) {
      const val = element.value;
      if (!map || map.get('value') !== val) {
        const translated = translateText(val);
        if (translated !== null) {
          const next = keepWhitespace(val, translated);
          if (!map) { map = new Map(); ownAttributes.set(element, map); }
          map.set('value', next);
          element.value = next;
        }
      }
    }
  }

  function translateTitle() {
    if (!document.title) return;
    const translated = translateText(document.title);
    if (translated !== null && document.title !== translated) {
      document.title = translated;
    }
  }

  // 调试开关：默认关闭，仅打印页面分区和控件类型，不输出任何页面文本内容，上限 100 条。
  let debug = false;
  try { debug = localStorage.getItem('n8n.zhCN.debug') === '1'; } catch (_) { /* storage unavailable */ }
  const reported = new Set();
  function collectMiss(text, element, type) {
    if (!debug || reported.size >= 100 || !/[A-Za-z]{2}/.test(text) || PRESERVED.has(text)) return;
    const control = element.closest('button,label,h1,h2,h3,h4,h5,h6,th,p,a,[role="menuitem"],[role="dialog"]');
    if (!control && type === 'text') return;
    const scope = currentScopes[0]?.slug || 'shared-shell';
    const locationHint = [scope, control?.localName || 'element', type].join(' / ');
    if (reported.has(locationHint)) return;
    reported.add(locationHint);
    console.info('[n8n 简体中文] 未匹配位置', locationHint);
  }

  const roots = new Set();
  let activeWalker = null;
  let activeRoot = null;
  let scheduled = false;

  function schedule(root = document.documentElement) {
    if (!root) return;
    if (root.nodeType !== 1) root = root.parentElement;
    if (!root || root.nodeType !== 1 || !root.isConnected || root.closest(BLOCK)) return;
    if (root === document.documentElement) roots.clear();
    if (!roots.has(document.documentElement)) roots.add(root);
    if (!scheduled) { scheduled = true; setTimeout(flush, 24); }
  }

  function flush() {
    scheduled = false;
    applySystemFont();
    translateTitle();
    if (location.pathname !== pathname) {
      selectPath();
      activeWalker = null;
      activeRoot = null;
      roots.clear();
      roots.add(document.documentElement);
    }
    const deadline = performance.now() + 8;
    let visited = 0;
    while ((activeWalker || roots.size) && performance.now() < deadline && visited < 600) {
      if (!activeWalker) {
        activeRoot = roots.values().next().value;
        roots.delete(activeRoot);
        if (!activeRoot || !activeRoot.isConnected) continue;
        processAttributes(activeRoot);
        activeWalker = (activeRoot.ownerDocument || document).createTreeWalker(
          activeRoot,
          NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
          {
            acceptNode(node) {
              return node.nodeType === 1 && node.matches(BLOCK) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
            }
          }
        );
      }
      const node = activeWalker.nextNode();
      if (!node) { activeWalker = null; activeRoot = null; continue; }
      if (node.nodeType === 3) processText(node);
      else processAttributes(node);
      visited++;
    }
    if (activeWalker || roots.size) {
      scheduled = true;
      setTimeout(flush, 0);
    }
  }

  function observeChanges(records) {
    for (const record of records) {
      if (record.type === 'characterData') {
        if (ownText.get(record.target) === record.target.nodeValue) continue;
        schedule(record.target.parentElement);
      } else if (record.type === 'attributes') {
        if (ownAttributes.get(record.target)?.get(record.attributeName) === record.target.getAttribute(record.attributeName)) continue;
        schedule(record.target);
      } else {
        for (const node of record.addedNodes) {
          if (node.nodeType === 8) continue;
          schedule(node);
        }
      }
    }
  }

  const observer = new MutationObserver(observeChanges);
  observer.observe(document, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ATTRS
  });

  function routeChanged() {
    selectPath();
    translateTitle();
    activeWalker = null;
    activeRoot = null;
    schedule(document.documentElement);
  }

  for (const name of ['pushState', 'replaceState']) {
    const original = history[name];
    history[name] = function (...args) {
      const result = Reflect.apply(original, this, args);
      routeChanged();
      return result;
    };
  }
  window.addEventListener('popstate', routeChanged);
  document.addEventListener('DOMContentLoaded', () => {
    applySystemFont();
    schedule(document.documentElement);
  }, { once: true });

  if (document.documentElement) {
    applySystemFont();
    schedule(document.documentElement);
  }
})();
