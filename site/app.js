(function () {
  "use strict";

  const CONTACT_EMAIL = "smnetstudio@duck.com";
  const STORAGE_THEME_KEYS = ["smnet_theme", "wa_studio_theme"];
  const STORAGE_LANG_KEYS = ["smnet_lang", "wa_studio_lang"];

  const LANG_COLORS = {
    TypeScript: "#0066dc",
    JavaScript: "#d49b1a",
    Go: "#0099c4",
    PHP: "#6e7585",
    Python: "#128048",
  };

  const META_REPOS = new Set(["smnetstudio", "smnetstudio.github.io"]);

  const CLI_COMMANDS = {
    wechat: "git clone https://github.com/SMNETSTUDIO/WeChat-AI && docker compose up -d",
    starlive: "git clone https://github.com/SMNETSTUDIO/StarLive && docker compose -f infra/docker-compose.yml up -d",
  };

  const REPOS = [
    {
      name: "WeChat-AI",
      url: "https://github.com/SMNETSTUDIO/WeChat-AI",
      homepage: "https://smnetstudio.github.io/WeChat-AI/",
      language: "TypeScript",
      stars: 2049,
      forks: 1295,
      archived: false,
      category: "ai",
      domainZh: "AI 智能体通信",
      domainEn: "AI Messaging",
      stack: ["PostgreSQL 17", "iLink", "Chatflow", "MCP"],
      zh: "自托管微信角色扮演对话平台：直连腾讯 iLink，PostgreSQL 主存储 + 可选通用 Redis，人设与表情包广场、可视化 Chatflow 编排与隔离式 AI 工具网关。",
      en: "Self-hosted WeChat roleplay platform via Tencent iLink with PostgreSQL storage, optional Redis, persona/sticker hubs, Chatflow, and isolated AI tools gateway.",
      tags: ["wechat", "ai", "ilink", "postgresql", "redis", "chatflow", "roleplay"],
    },
    {
      name: "Groq2API",
      url: "https://github.com/SMNETSTUDIO/Groq2API",
      homepage: "",
      language: "Go",
      stars: 343,
      forks: 87,
      archived: true,
      category: "legacy",
      domainZh: "历史 API 代理",
      domainEn: "Legacy API Proxy",
      stack: ["Go", "OpenAI API"],
      zh: "将 Groq 服务封装为兼容 OpenAI 格式 API 的 Go 代理工具（历史归档项目，仅作源码参考）。",
      en: "Go proxy wrapping Groq into OpenAI-compatible API endpoints (archived legacy repository).",
      tags: ["go", "ai", "chatgpt-api", "groq", "proxy", "archived"],
    },
    {
      name: "StarLive",
      url: "https://github.com/SMNETSTUDIO/StarLive",
      homepage: "https://smnetstudio.github.io/StarLive/",
      language: "TypeScript",
      stars: 179,
      forks: 76,
      archived: false,
      category: "media",
      domainZh: "实时直播系统",
      domainEn: "Live Streaming",
      stack: ["NestJS", "MediaMTX", "Mux", "Socket.IO"],
      zh: "可自部署的双擎直播互动平台（Apache-2.0 + Commons Clause）：后台热切换 MediaMTX / Mux 推流，内置实时弹幕礼物、多支付网关与星币账本。",
      en: "Self-hosted dual-engine live streaming platform (Apache-2.0 + Commons Clause) with MediaMTX/Mux switching, Socket.IO engagement, and StarCoin ledger.",
      tags: ["livestream", "mediamtx", "mux", "socketio", "redis", "nestjs"],
    },
    {
      name: "GetMerlin2Api",
      url: "https://github.com/SMNETSTUDIO/GetMerlin2Api",
      homepage: "",
      language: "Go",
      stars: 117,
      forks: 38,
      archived: true,
      category: "legacy",
      domainZh: "历史 API 代理",
      domainEn: "Legacy API Proxy",
      stack: ["Go", "API Adapter"],
      zh: "基于 Go 实现的 GetMerlin API 适配与转发服务（历史归档项目）。",
      en: "Go adapter converting GetMerlin into standard API endpoints (archived legacy repository).",
      tags: ["go", "ai", "api", "proxy", "archived"],
    },
    {
      name: "You2API",
      url: "https://github.com/SMNETSTUDIO/You2API",
      homepage: "",
      language: "Go",
      stars: 102,
      forks: 21,
      archived: true,
      category: "legacy",
      domainZh: "历史 API 代理",
      domainEn: "Legacy API Proxy",
      stack: ["Go", "API Adapter"],
      zh: "基于 Go 实现的 You.com API 适配与转发服务（历史归档项目）。",
      en: "Go adapter converting You.com into standard API endpoints (archived legacy repository).",
      tags: ["go", "ai", "api", "proxy", "archived"],
    },
    {
      name: "File-Transfer",
      url: "https://github.com/SMNETSTUDIO/File-Transfer",
      homepage: "",
      language: "JavaScript",
      stars: 75,
      forks: 14,
      archived: false,
      category: "infra",
      domainZh: "边缘对象存储",
      domainEn: "Edge Storage",
      stack: ["CF Workers", "R2", "100GB Multipart"],
      zh: "基于 Cloudflare Workers + R2 的企业级文件中转服务：自动分片支持最大 100GB 上传、访问密码、过期清理与 5 分钟签名临时链接。",
      en: "Cloudflare Workers + R2 file delivery service with 100GB automatic multipart uploads, password gates, auto-expiry, and 5-minute signed download URLs.",
      tags: ["cloudflare", "workers", "r2", "upload", "storage", "infra", "edge"],
    },
    {
      name: "MCSP",
      url: "https://github.com/SMNETSTUDIO/MCSP",
      homepage: "",
      language: "JavaScript",
      stars: 60,
      forks: 13,
      archived: false,
      category: "infra",
      domainZh: "游戏服运维面板",
      domainEn: "Game Server Infra",
      stack: ["10 Cores", "6 NAT Tunnels", "Multi-Tenant"],
      zh: "像素风 / 液态玻璃双主题 Minecraft 管理面板：10 种官方服务端一键拉起、6 种内网穿透、多租户配额与实时 JVM CPU/内存监控。",
      en: "Dual-theme Minecraft Server Panel supporting 10 official cores, 6 built-in NAT tunnels, one-click Java setup, multi-tenant quotas, and live JVM telemetry.",
      tags: ["minecraft", "panel", "server", "java", "gaming", "infra", "ops"],
    },
    {
      name: "NMAP-Web",
      url: "https://github.com/SMNETSTUDIO/NMAP-Web",
      homepage: "",
      language: "JavaScript",
      stars: 58,
      forks: 14,
      archived: false,
      category: "infra",
      domainZh: "网络安全诊断",
      domainEn: "SecOps Utility",
      stack: ["Docker", "Flask", "WebSocket"],
      zh: "基于 Docker + Flask + WebSocket 的在线 Nmap 端口扫描诊断平台，支持多线程 SYN/TCP/UDP 扫描、服务版本检测与实时进度推流。",
      en: "Dockerized Flask + WebSocket interface for multi-threaded Nmap port scanning with real-time SYN/TCP/UDP progress streaming and service detection.",
      tags: ["nmap", "security", "docker", "flask", "websocket", "secops", "infra"],
    },
    {
      name: "LDC-DGLab",
      url: "https://github.com/SMNETSTUDIO/LDC-DGLab",
      homepage: "",
      language: "JavaScript",
      stars: 23,
      forks: 0,
      archived: false,
      category: "infra",
      domainZh: "支付联动控制",
      domainEn: "Interactive Payment",
      stack: ["WebSocket", "EPay", "Caddy"],
      zh: "DG-LAB × EPay 支付解锁互动控制平台：支持扫码配对房间、支付鉴权解锁限时控制与多端脉冲参数实时调节。",
      en: "DG-LAB × EPay interactive WebSocket control platform with QR room pairing, payment-gated timed sessions, and Docker + Caddy deployment.",
      tags: ["dglab", "epay", "websocket", "interactive", "infra"],
    },
    {
      name: "ShineVote",
      url: "https://github.com/SMNETSTUDIO/ShineVote",
      homepage: "",
      language: "PHP",
      stars: 12,
      forks: 0,
      archived: false,
      category: "web",
      domainZh: "轻量 Web 应用",
      domainEn: "Web Application",
      stack: ["PHP", "MySQL", "Vercel"],
      zh: "轻量级在线投票系统，基于 PHP 与 MySQL，开箱支持快速部署至 Vercel 等托管环境。",
      en: "Lightweight online voting application built with PHP and MySQL with streamlined Vercel deployment.",
      tags: ["php", "mysql", "vote", "vercel"],
    },
    {
      name: "One-Wish-Willow",
      url: "https://github.com/SMNETSTUDIO/One-Wish-Willow",
      homepage: "",
      language: "JavaScript",
      stars: 10,
      forks: 2,
      archived: false,
      category: "web",
      domainZh: "3D AI 交互体验",
      domainEn: "3D Experience",
      stack: ["Three.js", "CF Pages", "DeepSeek"],
      zh: "程序化 3D 许愿互动站点：结合 Cloudflare Pages、Three.js 实时渲染场景、WebAudio 与 DeepSeek AI 裁决代理。",
      en: "Interactive 3D wishing experience powered by Cloudflare Pages, procedural Three.js scenes, WebAudio, and a DeepSeek AI judge proxy.",
      tags: ["threejs", "3d", "cloudflare-pages", "deepseek", "ai"],
    },
  ];

  const WORKBENCH_DATA = {
    wechat: {
      title: "WeChat-AI · iLink Runtime",
      statusText: { zh: "生产就绪", en: "Production" },
      statusClass: "",
      primaryHref: "https://smnetstudio.github.io/WeChat-AI/",
      primaryLabel: { zh: "访问 WeChat-AI 官网", en: "Visit WeChat-AI Site" },
      secondaryHref: "https://github.com/SMNETSTUDIO/WeChat-AI",
      secondaryLabel: { zh: "GitHub 源码", en: "GitHub Repo" },
      render(lang) {
        if (lang === "en") {
          return `<div class="wb-pane">
            <div class="wb-meta-line">
              <span class="wb-mono">iLink Direct · PostgreSQL 17 · Tools Isolation</span>
              <span class="wb-badge is-green">ONLINE</span>
            </div>
            <div class="wb-chat-stream">
              <div class="wb-bubble is-user">Just finished overtime — check tomorrow morning's HK weather for me?</div>
              <div class="wb-tool-call">
                <span class="wb-tool-tag">gateway</span>
                <span>parallel-mcp.search("Hong Kong weather") → 24°C Clear · 182ms</span>
              </div>
              <div class="wb-bubble is-bot">Rest up and grab warm water — I remember you skip iced drinks. Tomorrow morning in HK is 24°C and clear.</div>
            </div>
            <div class="wb-telemetry-row">
              <span class="wb-chip">AES-256-GCM</span>
              <span class="wb-chip">Chatflow SSRF Guard</span>
              <span class="wb-chip">CF Worker LB</span>
            </div>
          </div>`;
        }
        return `<div class="wb-pane">
          <div class="wb-meta-line">
            <span class="wb-mono">iLink Direct · PostgreSQL 17 · Tools Isolation</span>
            <span class="wb-badge is-green">ONLINE</span>
          </div>
          <div class="wb-chat-stream">
            <div class="wb-bubble is-user">刚加完班到家，有点累，顺便帮我查下明早香港天气</div>
            <div class="wb-tool-call">
              <span class="wb-tool-tag">gateway</span>
              <span>parallel-mcp.search("Hong Kong weather") → 24°C Clear · 182ms</span>
            </div>
            <div class="wb-bubble is-bot">先歇一会儿喝点温水吧。我记得你不爱喝冰的。明早香港多云转晴 24°C，出门不用带伞。</div>
          </div>
          <div class="wb-telemetry-row">
            <span class="wb-chip">AES-256-GCM</span>
            <span class="wb-chip">Chatflow SSRF Guard</span>
            <span class="wb-chip">CF Worker LB</span>
          </div>
        </div>`;
      },
    },
    starlive: {
      title: "StarLive · Broadcast Monitor",
      statusText: { zh: "LIVE · 推流中", en: "LIVE · Streaming" },
      statusClass: "is-live",
      primaryHref: "https://smnetstudio.github.io/StarLive/",
      primaryLabel: { zh: "访问 StarLive 官网", en: "Visit StarLive Site" },
      secondaryHref: "https://github.com/SMNETSTUDIO/StarLive",
      secondaryLabel: { zh: "GitHub 源码", en: "GitHub Repo" },
      render(lang) {
        const dm1 = lang === "en" ? "Ultra-clean feed, latency dropped drastically." : "画面非常清晰，低延迟稳得很";
        const dm2 = lang === "en" ? "Starlight Meteor ×1 · +120 SC settled" : "星光流星 ×1 · +120 SC 幂等入账";
        const meta = lang === "en" ? "Dual Engine: MediaMTX / Mux" : "双擎推流：MediaMTX / Mux";
        return `<div class="wb-pane">
          <div class="wb-meta-line">
            <span class="wb-mono">HLS fMP4 · room:1024 · Socket.IO</span>
            <span class="wb-badge is-live">LIVE</span>
          </div>
          <div class="wb-live-box">
            <div class="wb-live-row">
              <span class="wb-mono">${escapeHtml(meta)}</span>
              <span class="wb-coin">12,480 SC</span>
            </div>
            <div class="wb-dm-stack">
              <span class="wb-dm">${escapeHtml(dm1)}</span>
              <span class="wb-dm is-gift">${escapeHtml(dm2)}</span>
            </div>
            <div class="wb-eq-row">
              <div class="wb-eq" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
              <span class="wb-mono">1,284 viewers · atomic lock OK</span>
            </div>
          </div>
          <div class="wb-telemetry-row">
            <span class="wb-chip">Alipay</span>
            <span class="wb-chip">WeChat APIv3</span>
            <span class="wb-chip">Stripe</span>
            <span class="wb-chip">EPay</span>
          </div>
        </div>`;
      },
    },
    edge: {
      title: "SMNET · Edge & Infrastructure",
      statusText: { zh: "套件活跃", en: "Suite Active" },
      statusClass: "",
      primaryHref: "#suite",
      primaryLabel: { zh: "浏览全部运维套件", en: "Browse Infra Suite" },
      secondaryHref: "https://github.com/SMNETSTUDIO/File-Transfer",
      secondaryLabel: { zh: "File-Transfer", en: "File-Transfer" },
      render(lang) {
        const ftDesc =
          lang === "en"
            ? "Auto-multipart uploads up to 100GB, password protection, and 5-minute signed download URLs."
            : "自动分片支持最大 100GB 上传、访问密码与 5 分钟签名临时下载链接。";
        const mcDesc =
          lang === "en"
            ? "10 official cores, 6 built-in NAT tunnels, multi-tenant quotas, and live JVM telemetry."
            : "内置 10 种服务端、6 种内网穿透、多租户配额与实时 JVM CPU/内存曲线。";
        const nwDesc =
          lang === "en"
            ? "Dockerized multi-threaded SYN/TCP/UDP port scanning streamed over WebSocket."
            : "Docker 化多线程 SYN/TCP/UDP 端口扫描与服务检测，WebSocket 实时回传进度。";
        return `<div class="wb-pane">
          <div class="wb-meta-line">
            <span class="wb-mono">Edge Storage · Game Ops · SecOps</span>
            <span class="wb-badge is-blue">SUITE</span>
          </div>
          <div class="wb-infra-list">
            <div class="wb-infra-item">
              <div class="wb-infra-head">
                <span class="wb-infra-name">File-Transfer</span>
                <span class="wb-infra-spec">CF Workers + R2 · 100GB</span>
              </div>
              <div class="wb-infra-desc">${escapeHtml(ftDesc)}</div>
            </div>
            <div class="wb-infra-item">
              <div class="wb-infra-head">
                <span class="wb-infra-name">MCSP</span>
                <span class="wb-infra-spec">10 Cores · 6 Tunnels</span>
              </div>
              <div class="wb-infra-desc">${escapeHtml(mcDesc)}</div>
            </div>
            <div class="wb-infra-item">
              <div class="wb-infra-head">
                <span class="wb-infra-name">NMAP-Web</span>
                <span class="wb-infra-spec">Docker · Flask · WS</span>
              </div>
              <div class="wb-infra-desc">${escapeHtml(nwDesc)}</div>
            </div>
          </div>
        </div>`;
      },
    },
  };

  const INQUIRY_TEMPLATES = {
    license: {
      zh: {
        subject: "[商业授权] SMNET Studio 产品商业授权咨询",
        body: "您好 SMNET Studio，\n\n我方希望咨询商业授权与 OEM 合作方案：\n- 目标产品：WeChat-AI / StarLive / MCSP / 其他套件项目\n- 预计部署规模 / 用户量：\n- 是否需要移除品牌标识 / 白标定制：\n- 预期上线时间：\n- 联系称呼与公司/团队：",
      },
      en: {
        subject: "[Commercial License] SMNET Studio Product Licensing Inquiry",
        body: "Hello SMNET Studio,\n\nWe would like to inquire about commercial licensing / OEM rights:\n- Target product: WeChat-AI / StarLive / MCSP / Other suite product\n- Estimated deployment scale / users:\n- White-label / OEM branding needed:\n- Target launch timeline:\n- Name & organization:",
      },
    },
    enterprise: {
      zh: {
        subject: "[私有化交付] 企业部署与定制开发需求",
        body: "您好 SMNET Studio，\n\n我方有私有化部署或定制开发需求：\n- 涉及产品：WeChat-AI / StarLive / 边缘套件\n- 现有基础设施（云厂商 / 自建机房 / PG & Redis）：\n- 定制范围（Chatflow / 支付网关 / 内部系统集成）：\n- 预算范围与期望交付周期：\n- 联系称呼与团队：",
      },
      en: {
        subject: "[Enterprise Delivery] Private Deployment & Custom Dev",
        body: "Hello SMNET Studio,\n\nWe are interested in private deployment or custom engineering:\n- Product(s): WeChat-AI / StarLive / Edge suite\n- Infrastructure environment (Cloud / On-Prem / PG & Redis):\n- Customization scope (Chatflow / Payments / Integrations):\n- Timeline & budget range:\n- Name & organization:",
      },
    },
    sponsor: {
      zh: {
        subject: "[生态赞助] 品牌合作与广告投放咨询",
        body: "您好 SMNET Studio，\n\n我方希望洽谈生态赞助或广告投放合作：\n- 品牌 / 产品名称及官网：\n- 合作形式（README 展位 / 官网推荐 / 上游接入 / 联合文档）：\n- 期望合作周期（月度 / 季度）：\n- 预计启动时间与联系人：",
      },
      en: {
        subject: "[Sponsorship] Ecosystem Placement & Brand Partnership",
        body: "Hello SMNET Studio,\n\nWe would like to discuss sponsorship or ecosystem placement:\n- Brand / product & website:\n- Format (README slot / Site showcase / Upstream integration / Docs):\n- Desired term (Monthly / Quarterly):\n- Target start date & contact:",
      },
    },
  };

  const I18N = {
    zh: {
      pageTitle: "SMNET Studio — 自托管 AI 与实时互动软件工作室 | 开源基础设施与商业授权",
      ecoTag: "开源自托管 · 商业授权 · 私有化交付",
      navProducts: "旗舰产品",
      navSuite: "产品矩阵",
      navArch: "工程标准",
      navCommercial: "商业授权",
      navContact: "关于与联系",
      navSearchLabel: "检索",
      navBizCta: "商务合作",
      heroEyebrow: "SMNET STUDIO // 独立软件与基础设施工程",
      heroTitleMain: "构建私有可控的商业级开源软件。",
      heroTitleSub: "零厂商锁定，从单机延伸至生产舰队。",
      heroLead:
        "专注研发可完全私有化掌控的 AI 智能体对话平台、双擎实时直播互动系统与边缘基础设施套件。既支持单条命令开箱自部署，亦提供官方商业授权、品牌定制与企业级交付支持。",
      heroCtaProducts: "探索旗舰产品",
      heroCtaCommercial: "商业授权与定制",
      statStarsLabel: "开源生态累计 Stars",
      statForksLabel: "累计 Forks 与私有部署",
      statActiveLabel: "活跃维护核心产品",
      statOwnershipLabel: "数据主权 · 零云厂商锁定",
      productsKicker: "FLAGSHIP PLATFORMS",
      productsTitleMain: "两款旗舰自托管产品线。",
      productsTitleSub: "按生产级架构标准交付。",
      productsLead: "从高并发对话智能体到双擎音视频直播平台，均内置完整管理后台、安全边界与单命令容器化部署。",
      wcSubtitle: "自托管微信角色扮演对话平台",
      wcLicense: "Apache-2.0 + Commons Clause · 商业使用需授权",
      featWechatDesc:
        "直连腾讯 iLink 协议，默认 PostgreSQL 主存储与可选厂商无关 Redis 缓存。集成扫码绑定多机器人、人设与表情包广场、可视化 Chatflow 编排、隔离式 AI 工具网关与 Cloudflare Worker 多节点舰队。",
      wcSpec1K: "数据与存储",
      wcSpec1V: "PostgreSQL 17 主存储 · 可选通用 Redis",
      wcSpec2K: "安全边界",
      wcSpec2V: "AES-256-GCM 凭证 · 隔离式工具网关",
      wcSpec3K: "编排能力",
      wcSpec3V: "Chatflow 图形流 · Parallel Search MCP",
      wcSpec4K: "运维交付",
      wcSpec4V: "四端控制台 · 多节点租约与差量 OTA",
      featStarliveTitle: "StarLive 星播",
      slSubtitle: "可自部署的双擎实时直播互动平台",
      slLicense: "Apache-2.0 + Commons Clause · 商业使用需授权",
      featStarliveDesc:
        "独立 NestJS 后端与 Socket.IO 长连接架构，后台一键切换自托管 MediaMTX 或云端 Mux 推流。内建弹幕礼物、红包抽奖、星币虚拟经济、多支付网关与 FFmpeg 录播 Worker。",
      slSpec1K: "推流引擎",
      slSpec1V: "MediaMTX 自托管 / Mux 云端热切换",
      slSpec2K: "互动与经济",
      slSpec2V: "弹幕礼物 · 红包抽奖 · 幂等星币账本",
      slSpec3K: "支付适配",
      slSpec3V: "支付宝 · 微信 APIv3 · Stripe · EPay",
      slSpec4K: "一体化交付",
      slSpec4V: "单端口 :3000 托管 · 独立录播 Worker",
      visitWebsite: "访问产品官网",
      openDocs: "在线文档",
      openArchDocs: "架构文档",
      viewGithubLink: "GitHub 仓库",
      inquireLicenseLink: "商业授权咨询",
      suiteKicker: "PRODUCT SUITE & DIRECTORY",
      suiteTitleMain: "全栈工具与基础设施矩阵。",
      suiteTitleSub: "默认聚焦活跃维护产品。",
      suiteLead: "覆盖 AI 通信、实时媒体、边缘大文件传输、游戏服运维与安全诊断，支持按类别筛选与关键词实时检索。",
      spectrumLabel: "产品矩阵语言构成",
      filterActive: "核心活跃",
      filterInfra: "边缘与运维",
      filterAll: "全部",
      filterArchived: "历史归档",
      searchPlaceholder: "搜索产品名、领域或技术栈…",
      emptyState: "没有匹配的项目，请尝试切换筛选条件或关键词。",
      badgeActive: "活跃维护",
      badgeArchived: "已归档",
      linkWebsite: "官网 ↗",
      linkRepo: "源码 ↗",
      archKicker: "ENGINEERING STANDARDS",
      archTitleMain: "以商业交付的标准打造每一行代码。",
      archTitleSub: "可靠、可审计、可长期演进。",
      archLead: "从存储主权到离线门禁，SMNET Studio 的每款核心产品均遵循统一的四项工程契约。",
      p1Title: "数据主权与可插拔存储",
      p1Desc: "PostgreSQL 17 作为 ACID 主存储，Redis / Valkey 作为可选且厂商无关的 L2 缓存与协调层，杜绝强制绑定私有云 BaaS。",
      p2Title: "零信任边界与出站隔离",
      p2Desc: "默认 fail-closed 鉴权、AES-256-GCM AAD 凭证加密、四层 HTTP SSRF 防护与独立 AI/搜索出站网关，隔离外部不可信风险。",
      p3Title: "容器化交付与边缘协同",
      p3Desc: "单条 docker compose up -d 拉起完整栈，配合 GHCR 预构建镜像、Cloudflare Workers 负载均衡、R2 分片链路与差量 OTA。",
      p4Title: "自动化门禁与热配置运维",
      p4Desc: "内置类型检查、单元测试与嵌入式数据库离线验收门禁；管理后台支持零重启热配置、分布式账务幂等锁与双语无障碍界面。",
      rtLangs: "核心运行时",
      rtData: "存储与实时流媒体",
      rtEdge: "边缘网络与交付",
      commKicker: "COMMERCIAL & LICENSING",
      commTitleMain: "清晰的开源与商业合作体系。",
      commTitleSub: "支持从个人探索到企业级运营。",
      commLead: "无论是个人自托管体验、合法商业化授权与私有化交付，还是开发者生态赞助与品牌投放，均提供透明清晰的合作路径。",
      t1Kicker: "COMMUNITY",
      t1Title: "开源社区版",
      t1Sub: "个人与非商业项目免费自部署",
      t1Price: "¥0",
      t1Unit: "Open Source",
      t1Item1: "Docker Compose / GHCR 单命令开箱即用",
      t1Item2: "全系项目统一采用 Apache-2.0 + Commons Clause 协议",
      t1Item3: "个人学习、研究与非商业自托管永久免费",
      t1Item4: "完整公开在线文档与开源社区交流支持",
      t1Cta: "获取开源代码",
      t2Kicker: "COMMERCIAL & ENTERPRISE",
      t2Badge: "企业推荐",
      t2Title: "商业授权与私有化定制",
      t2Sub: "合法商业运营、品牌白标与企业级交付",
      t2Price: "按需报价",
      t2Unit: "商业协议 · SLA",
      t2Item1: "全系产品官方商业授权，解除 Commons Clause 限制并支持 OEM 白标",
      t2Item2: "高可用多节点舰队部署、PostgreSQL/Redis 生产调优与网关安全加固",
      t2Item3: "专属功能定制：人设/Chatflow 编排、多支付网关与内部系统集成",
      t2Item4: "1v1 资深工程师技术支持与长期版本升级保障",
      t2Cta: "咨询商业授权与定制",
      t3Kicker: "ECOSYSTEM & ADS",
      t3Title: "品牌赞助与生态投放",
      t3Sub: "精准触达 AI、云原生与自托管开发者",
      t3Price: "月度 / 季度",
      t3Unit: "生态合作",
      t3Item1: "覆盖 3,000+ GitHub Stars 与活跃自托管站长群体的仓库及官网展示位",
      t3Item2: "契合 LLM API / 算力平台、云服务器 / VPS、托管数据库与开发工具",
      t3Item3: "支持官方推荐上游接入、联合技术方案文档与社区曝光",
      t3Item4: "中英双语受众触达，合作形式与排期透明可控",
      t3Cta: "洽谈品牌赞助与投放",
      contactKicker: "STUDIO & INQUIRY DESK",
      contactTitleMain: "与工程团队直接对话。",
      contactTitleSub: "高效响应每一项合作需求。",
      contactLead: "技术交流与 Issue 反馈请前往 GitHub 或社群；商业授权、定制交付与广告赞助请通过右侧联络台发送邮件。",
      founderName: "神墨 (Shenmo)",
      founderRole: "Founder & Principal Engineer · SMNET Studio",
      founderQuote:
        "SMNET Studio 自 2024 年起专注打造兼顾工程严谨性与产品体验的自托管软件。每一款公开发布的系统均经过生产级架构设计与自动化门禁验证，致力于把数据与控制权交还给部署者。",
      socialTitle: "生态与社区渠道",
      socialTgChannel: "Telegram 官方频道",
      socialTgGroup: "Telegram 开发者社群",
      socialLinuxdo: "LINUX DO 开源社区",
      inqTitle: "商务联络与需求速递",
      inqSla: "通常 24 小时内回复",
      inqDesc: "选择合作主题即可自动生成结构化邮件标题与需求清单，一键唤起客户端或复制模板发送。",
      inqTabLicense: "商业授权 / OEM",
      inqTabEnterprise: "私有化部署 / 定制",
      inqTabSponsor: "品牌赞助 / 投放",
      inqSubjectLabel: "SUBJECT",
      adEmailLabel: "官方商务邮箱",
      adCopyBtn: "复制邮箱",
      adCopiedBtn: "已复制",
      adMailtoBtn: "发送商务邮件",
      copyTemplateBtn: "复制需求模板",
      copiedTemplateBtn: "已复制模板",
      footerTagline: "构建私有可控的 AI 智能体、实时互动与边缘基础设施软件。",
      footerCopy: "© 2027 SMNET Studio · 神墨工作室",
      footerColProducts: "旗舰产品",
      footerDocs: "在线文档中心",
      footerColCommercial: "商业合作",
      footerLicense: "商业授权与 OEM",
      footerSponsor: "生态赞助与投放",
      footerInquiry: "商务联络台",
      footerColConnect: "渠道与联系",
      ariaSearchTrigger: "检索产品矩阵",
      ariaThemeToggle: "切换浅色/深色主题",
      ariaCliCopy: "复制部署命令",
      ariaMenuBtn: "展开菜单",
    },
    en: {
      pageTitle: "SMNET Studio — Sovereign AI & Real-Time Self-Hosted Software Studio",
      ecoTag: "Self-Hosted · Commercial Licensing · Enterprise",
      navProducts: "Products",
      navSuite: "Suite",
      navArch: "Architecture",
      navCommercial: "Commercial",
      navContact: "Contact",
      navSearchLabel: "Search",
      navBizCta: "Enterprise",
      heroEyebrow: "SMNET STUDIO // SOVEREIGN SOFTWARE INFRASTRUCTURE",
      heroTitleMain: "Commercial-grade software built to self-host.",
      heroTitleSub: "Zero cloud lock-in, from single node to fleet.",
      heroLead:
        "Engineering sovereign AI messaging platforms, dual-engine live streaming systems, and edge utilities. Deploy on your own infrastructure in minutes, backed by commercial licensing, white-label customization, and enterprise support.",
      heroCtaProducts: "Explore Flagship Products",
      heroCtaCommercial: "Licensing & Enterprise",
      statStarsLabel: "GitHub Stars Across Suite",
      statForksLabel: "Forks & Production Deployments",
      statActiveLabel: "Actively Maintained Products",
      statOwnershipLabel: "Data Sovereignty · Zero Lock-In",
      productsKicker: "FLAGSHIP PLATFORMS",
      productsTitleMain: "Two flagship self-hosted product lines.",
      productsTitleSub: "Engineered for production ownership.",
      productsLead: "From high-concurrency AI agents to dual-engine live streaming, shipped with complete admin consoles, security guards, and single-command Docker setups.",
      wcSubtitle: "Self-hosted WeChat roleplay agent platform",
      wcLicense: "Apache-2.0 + Commons Clause · Commercial License Required",
      featWechatDesc:
        "Connects directly to Tencent iLink with PostgreSQL primary storage and optional provider-agnostic Redis. Features multi-bot QR pairing, persona/sticker hubs, visual Chatflow, isolated AI tools gateway, and Cloudflare Worker multi-node fleets.",
      wcSpec1K: "Storage",
      wcSpec1V: "PostgreSQL 17 primary · Optional generic Redis",
      wcSpec2K: "Security",
      wcSpec2V: "AES-256-GCM secrets · Isolated tools gateway",
      wcSpec3K: "Orchestration",
      wcSpec3V: "Visual Chatflow · Parallel Search MCP",
      wcSpec4K: "Operations",
      wcSpec4V: "4-portal console · Multi-node leases & delta OTA",
      featStarliveTitle: "StarLive",
      slSubtitle: "Self-hosted dual-engine live streaming platform",
      slLicense: "Apache-2.0 + Commons Clause · Commercial License Required",
      featStarliveDesc:
        "Standalone NestJS backend and Socket.IO persistent gateway with one-click switching between self-hosted MediaMTX and cloud Mux ingest. Includes danmaku, gifts, lotteries, StarCoin ledger, multi-gateway payments, and an FFmpeg worker.",
      slSpec1K: "Ingest Engine",
      slSpec1V: "MediaMTX self-hosted / Mux cloud hot switch",
      slSpec2K: "Economy",
      slSpec2V: "Gifts · Red packets · Idempotent StarCoin ledger",
      slSpec3K: "Payments",
      slSpec3V: "Alipay · WeChat APIv3 · Stripe · EPay",
      slSpec4K: "Delivery",
      slSpec4V: "Unified :3000 port · Optional FFmpeg worker",
      visitWebsite: "Official Site",
      openDocs: "Documentation",
      openArchDocs: "Architecture Docs",
      viewGithubLink: "GitHub Repo",
      inquireLicenseLink: "Commercial License",
      suiteKicker: "PRODUCT SUITE & DIRECTORY",
      suiteTitleMain: "Full-stack tools & infrastructure matrix.",
      suiteTitleSub: "Focused on active products by default.",
      suiteLead: "Covering AI messaging, real-time media, edge storage, game server operations, and SecOps — filterable by category or instant keyword search.",
      spectrumLabel: "Codebase Language Distribution",
      filterActive: "Active",
      filterInfra: "Edge & Ops",
      filterAll: "All",
      filterArchived: "Archived",
      searchPlaceholder: "Search product, domain, or stack…",
      emptyState: "No matching products found. Try adjusting the filter or search query.",
      badgeActive: "Active",
      badgeArchived: "Archived",
      linkWebsite: "Site ↗",
      linkRepo: "Repo ↗",
      archKicker: "ENGINEERING STANDARDS",
      archTitleMain: "Built to commercial delivery standards.",
      archTitleSub: "Reliable, auditable, built to last.",
      archLead: "From storage sovereignty to offline CI gates, every core SMNET Studio product adheres to four architectural contracts.",
      p1Title: "Sovereign Data & Pluggable Storage",
      p1Desc: "PostgreSQL 17 handles primary ACID persistence with optional provider-agnostic Redis / Valkey L2 caching — zero forced cloud BaaS lock-in.",
      p2Title: "Zero-Trust Boundaries & Isolation",
      p2Desc: "Fail-closed authentication, AES-256-GCM AAD credential encryption, 4-layer HTTP SSRF guards, and isolated external AI/search egress gateways.",
      p3Title: "Container & Edge-Native Delivery",
      p3Desc: "Single-command docker compose up -d stacks paired with GHCR prebuilt images, Cloudflare Workers load balancing, R2 multipart pipelines, and delta OTA.",
      p4Title: "Acceptance Gates & Live Operations",
      p4Desc: "Automated typecheck, unit, and embedded-DB offline acceptance checks alongside zero-restart runtime settings, idempotent ledger locks, and bilingual UIs.",
      rtLangs: "Core Runtimes",
      rtData: "Data & Real-Time Media",
      rtEdge: "Edge & Delivery",
      commKicker: "COMMERCIAL & LICENSING",
      commTitleMain: "Transparent open-source & commercial tiers.",
      commTitleSub: "From personal self-hosting to enterprise operations.",
      commLead: "Clear engagement paths for personal deployment, authorized commercial operations, custom private delivery, and developer ecosystem sponsorship.",
      t1Kicker: "COMMUNITY",
      t1Title: "Community Self-Hosted",
      t1Sub: "Free for personal & non-commercial use",
      t1Price: "$0",
      t1Unit: "Open Source",
      t1Item1: "Single-command Docker Compose / GHCR setup",
      t1Item2: "Unified Apache-2.0 + Commons Clause across all projects",
      t1Item3: "Free for personal study, research & non-commercial self-hosting",
      t1Item4: "Public documentation & community discussion support",
      t1Cta: "Explore Open Source",
      t2Kicker: "COMMERCIAL & ENTERPRISE",
      t2Badge: "Enterprise",
      t2Title: "Commercial License & Custom Dev",
      t2Sub: "Commercial operations, OEM white-label & private delivery",
      t2Price: "Custom",
      t2Unit: "Licensing · SLA",
      t2Item1: "Official commercial license across all products (lifts Commons Clause + OEM white-label)",
      t2Item2: "High-availability multi-node fleets, PG/Redis tuning & gateway hardening",
      t2Item3: "Custom Chatflow pipelines, payment gateways & internal system integrations",
      t2Item4: "1-on-1 senior engineering support & long-term upgrade assurance",
      t2Cta: "Inquire Commercial License",
      t3Kicker: "ECOSYSTEM & ADS",
      t3Title: "Sponsorship & Ecosystem",
      t3Sub: "Reach high-intent AI & self-hosting developers",
      t3Price: "Monthly / Qtr",
      t3Unit: "Partnership",
      t3Item1: "Featured slots across repos & studio sites (3,000+ GitHub Stars)",
      t3Item2: "Ideal for LLM API/compute providers, VPS hosts, managed DBs & dev tools",
      t3Item3: "Official upstream presets, joint integration guides & community reach",
      t3Item4: "Bilingual ZH/EN audience coverage with transparent scheduling",
      t3Cta: "Discuss Sponsorship",
      contactKicker: "STUDIO & INQUIRY DESK",
      contactTitleMain: "Speak directly with engineering.",
      contactTitleSub: "Fast, structured response for every inquiry.",
      contactLead: "Join GitHub or Telegram for technical discussions; use the business desk for commercial licensing, enterprise delivery, or sponsorships.",
      founderName: "Shenmo (神墨)",
      founderRole: "Founder & Principal Engineer · SMNET Studio",
      founderQuote:
        "Since 2024, SMNET Studio has focused on self-hosted software that balances engineering rigor with product craft. Every public release ships with production architecture and automated acceptance gates.",
      socialTitle: "Ecosystem & Community",
      socialTgChannel: "Telegram Channel",
      socialTgGroup: "Telegram Developer Group",
      socialLinuxdo: "LINUX DO Community",
      inqTitle: "Business & Partnership Desk",
      inqSla: "Replies within ~24h",
      inqDesc: "Pick an inquiry topic to generate a structured email subject and project checklist for one-click sending or copying.",
      inqTabLicense: "Commercial / OEM",
      inqTabEnterprise: "Enterprise / Custom",
      inqTabSponsor: "Sponsorship / Ads",
      inqSubjectLabel: "SUBJECT",
      adEmailLabel: "Business Email",
      adCopyBtn: "Copy Email",
      adCopiedBtn: "Copied",
      adMailtoBtn: "Compose Email",
      copyTemplateBtn: "Copy Brief Template",
      copiedTemplateBtn: "Template Copied",
      footerTagline: "Engineering sovereign AI agents, real-time streaming, and edge infrastructure.",
      footerCopy: "© 2027 SMNET Studio · Shenmo",
      footerColProducts: "Flagship Products",
      footerDocs: "Docs Hub",
      footerColCommercial: "Commercial",
      footerLicense: "Licensing & OEM",
      footerSponsor: "Sponsorship & Ads",
      footerInquiry: "Inquiry Desk",
      footerColConnect: "Connect",
      ariaSearchTrigger: "Search product suite",
      ariaThemeToggle: "Toggle light/dark theme",
      ariaCliCopy: "Copy deploy command",
      ariaMenuBtn: "Toggle navigation menu",
    },
  };

  let currentLang = document.documentElement.getAttribute("data-lang") === "en" ? "en" : "zh";
  let currentWbTab = "wechat";
  let currentCli = "wechat";
  let currentFilter = "active";
  let currentQuery = "";
  let currentTopic = "license";
  let liveStats = { stars: 3028, forks: 1560 };

  const $ = (id) => document.getElementById(id);

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.zh[key] || key;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatNumber(n) {
    return Number(n).toLocaleString("en-US");
  }

  function setStoredKeys(keys, value) {
    try {
      keys.forEach((k) => localStorage.setItem(k, value));
    } catch (_) {}
  }

  function applyTheme(theme, persist = true) {
    const next = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    const meta = $("themeColor");
    if (meta) meta.setAttribute("content", next === "dark" ? "#08090a" : "#fafafa");
    if (persist) setStoredKeys(STORAGE_THEME_KEYS, next);
  }

  function renderWorkbench(tabKey) {
    currentWbTab = WORKBENCH_DATA[tabKey] ? tabKey : "wechat";
    const data = WORKBENCH_DATA[currentWbTab];

    document.querySelectorAll(".wb-tab").forEach((btn) => {
      const active = btn.dataset.wb === currentWbTab;
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    const stage = $("wbStage");
    if (stage) {
      stage.innerHTML = data.render(currentLang);
      const tabIdMap = { wechat: "wbTabWechat", starlive: "wbTabStarlive", edge: "wbTabEdge" };
      stage.setAttribute("aria-labelledby", tabIdMap[currentWbTab]);
    }

    const titleEl = $("wbWindowTitle");
    if (titleEl) titleEl.textContent = data.title;

    const statusChip = $("wbStatusChip");
    const statusText = $("wbStatusText");
    if (statusChip) {
      statusChip.className = data.statusClass ? `wb-status ${data.statusClass}` : "wb-status";
    }
    if (statusText) statusText.textContent = data.statusText[currentLang] || data.statusText.zh;

    const pLink = $("wbPrimaryLink");
    const pLabel = $("wbPrimaryLabel");
    if (pLink) {
      pLink.setAttribute("href", data.primaryHref);
      if (data.primaryHref.startsWith("#")) {
        pLink.removeAttribute("target");
        pLink.removeAttribute("rel");
      } else {
        pLink.setAttribute("target", "_blank");
        pLink.setAttribute("rel", "noopener noreferrer");
      }
    }
    if (pLabel) pLabel.textContent = data.primaryLabel[currentLang] || data.primaryLabel.zh;

    const sLink = $("wbSecondaryLink");
    const sLabel = $("wbSecondaryLabel");
    if (sLink) sLink.setAttribute("href", data.secondaryHref);
    if (sLabel) sLabel.textContent = data.secondaryLabel[currentLang] || data.secondaryLabel.zh;
  }

  function renderCli(target) {
    currentCli = CLI_COMMANDS[target] ? target : "wechat";
    document.querySelectorAll(".cli-tab").forEach((btn) => {
      btn.setAttribute("aria-selected", btn.dataset.cli === currentCli ? "true" : "false");
    });
    const cmdEl = $("heroCliCmd");
    if (cmdEl) cmdEl.textContent = CLI_COMMANDS[currentCli];
  }

  function renderLanguageSpectrum() {
    const bar = $("langSpectrumBar");
    const legend = $("langSpectrumLegend");
    const totalEl = $("spectrumTotal");
    if (!bar || !legend) return;

    const counts = {};
    REPOS.forEach((repo) => {
      const lang = repo.language || "Other";
      counts[lang] = (counts[lang] || 0) + 1;
    });

    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const total = REPOS.length || 1;
    if (totalEl) {
      totalEl.textContent = currentLang === "en" ? `${total} repositories` : `${total} 个公开产品仓库`;
    }

    bar.innerHTML = entries
      .map(([lang, count]) => {
        const pct = ((count / total) * 100).toFixed(2);
        const color = LANG_COLORS[lang] || "#6e7585";
        return `<span class="spectrum-seg" style="width:${pct}%;background:${color}" title="${escapeHtml(lang)}: ${count}"></span>`;
      })
      .join("");

    legend.innerHTML = entries
      .map(([lang, count]) => {
        const color = LANG_COLORS[lang] || "#6e7585";
        const pct = Math.round((count / total) * 100);
        return `<span class="spectrum-item"><span class="spectrum-dot" style="background:${color}" aria-hidden="true"></span>${escapeHtml(lang)} ${pct}%</span>`;
      })
      .join("");
  }

  function renderMetrics() {
    const activeCount = REPOS.filter((r) => !r.archived).length;
    $("statStars").textContent = `${formatNumber(liveStats.stars)}+`;
    $("statForks").textContent = `${formatNumber(liveStats.forks)}+`;
    $("statActiveProducts").textContent = String(activeCount);

    const wc = REPOS.find((r) => r.name === "WeChat-AI");
    const sl = REPOS.find((r) => r.name === "StarLive");
    if (wc) {
      $("featWechatStars").textContent = `${formatNumber(wc.stars)} ★`;
      $("featWechatForks").textContent = `${formatNumber(wc.forks)} forks`;
    }
    if (sl) {
      $("featStarliveStars").textContent = `${formatNumber(sl.stars)} ★`;
      $("featStarliveForks").textContent = `${formatNumber(sl.forks)} forks`;
    }
    renderLanguageSpectrum();
  }

  function updateFilterLabels() {
    const activeCount = REPOS.filter((r) => !r.archived).length;
    const infraCount = REPOS.filter((r) => !r.archived && r.category === "infra").length;
    const archivedCount = REPOS.filter((r) => r.archived).length;
    $("filterActive").textContent = `${t("filterActive")} (${activeCount})`;
    $("filterInfra").textContent = `${t("filterInfra")} (${infraCount})`;
    $("filterAll").textContent = `${t("filterAll")} (${REPOS.length})`;
    $("filterArchived").textContent = `${t("filterArchived")} (${archivedCount})`;
  }

  function renderProjects() {
    const grid = $("projectsGrid");
    const q = currentQuery.trim().toLowerCase();

    const filtered = REPOS.filter((repo) => {
      if (currentFilter === "active" && repo.archived) return false;
      if (currentFilter === "infra" && (repo.archived || repo.category !== "infra")) return false;
      if (currentFilter === "archived" && !repo.archived) return false;
      if (!q) return true;
      const haystack = [
        repo.name,
        repo.language,
        repo.domainZh,
        repo.domainEn,
        repo.zh,
        repo.en,
        ...(repo.stack || []),
        ...(repo.tags || []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state">${escapeHtml(t("emptyState"))}</div>`;
      return;
    }

    const starSvg = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5Z"/></svg>`;

    grid.innerHTML = filtered
      .map((repo) => {
        const dotColor = LANG_COLORS[repo.language] || "#6e7585";
        const badgeCls = repo.archived ? "is-archived" : "is-active";
        const badgeText = repo.archived ? t("badgeArchived") : t("badgeActive");
        const desc = currentLang === "en" ? repo.en : repo.zh;
        const domain = currentLang === "en" ? repo.domainEn : repo.domainZh;
        const stackHtml = (repo.stack || [])
          .map((item) => `<span class="repo-pill">${escapeHtml(item)}</span>`)
          .join("");
        const websiteLink = repo.homepage
          ? `<a href="${escapeHtml(repo.homepage)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("linkWebsite"))}</a>`
          : "";

        return `<article class="repo-card">
          <div class="repo-top">
            <div>
              <div class="repo-domain">${escapeHtml(domain)}</div>
              <a class="repo-title" href="${escapeHtml(repo.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(repo.name)}</a>
            </div>
            <span class="status-badge ${badgeCls}"><span class="status-dot" aria-hidden="true"></span>${escapeHtml(badgeText)}</span>
          </div>
          <p class="repo-desc">${escapeHtml(desc)}</p>
          <div class="repo-stack">${stackHtml}</div>
          <div class="repo-foot">
            <div class="repo-stats">
              <span class="lang-chip"><span class="lang-dot" style="background:${dotColor}" aria-hidden="true"></span>${escapeHtml(repo.language)}</span>
              <span class="star-stat">${starSvg}${formatNumber(repo.stars)}</span>
              <span>${formatNumber(repo.forks)} forks</span>
            </div>
            <div class="repo-links">
              ${websiteLink}
              <a href="${escapeHtml(repo.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("linkRepo"))}</a>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function renderInquiryTopic(topic) {
    currentTopic = INQUIRY_TEMPLATES[topic] ? topic : "license";
    const tpl = INQUIRY_TEMPLATES[currentTopic][currentLang] || INQUIRY_TEMPLATES.license.zh;

    document.querySelectorAll(".inq-tab").forEach((btn) => {
      btn.setAttribute("aria-checked", btn.dataset.topic === currentTopic ? "true" : "false");
    });

    const subjectEl = $("inquirySubjectPreview");
    const bodyEl = $("inquiryTemplatePreview");
    const mailtoBtn = $("mailtoBtn");
    if (subjectEl) subjectEl.textContent = tpl.subject;
    if (bodyEl) bodyEl.textContent = tpl.body;
    if (mailtoBtn) {
      mailtoBtn.setAttribute(
        "href",
        `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(tpl.subject)}&body=${encodeURIComponent(tpl.body)}`
      );
    }
  }

  function applyStaticTranslations() {
    document.title = t("pageTitle");
    document.documentElement.lang = currentLang === "en" ? "en" : "zh-CN";
    document.documentElement.setAttribute("data-lang", currentLang);
    $("langToggle").textContent = currentLang === "en" ? "中文" : "EN";
    $("projectSearch").setAttribute("placeholder", t("searchPlaceholder"));
    const navSearchBtn = $("navSearchBtn");
    if (navSearchBtn) navSearchBtn.setAttribute("aria-label", t("ariaSearchTrigger"));
    const themeBtn = $("themeToggle");
    if (themeBtn) {
      themeBtn.setAttribute("aria-label", t("ariaThemeToggle"));
      themeBtn.setAttribute("title", t("ariaThemeToggle"));
    }
    const cliCopyBtn = $("heroCliCopyBtn");
    if (cliCopyBtn) {
      cliCopyBtn.setAttribute("aria-label", t("ariaCliCopy"));
      cliCopyBtn.setAttribute("title", t("ariaCliCopy"));
    }
    const menuBtn = $("mobileMenuBtn");
    if (menuBtn) menuBtn.setAttribute("aria-label", t("ariaMenuBtn"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && I18N[currentLang][key] !== undefined) {
        el.textContent = I18N[currentLang][key];
      }
    });

    updateFilterLabels();
    renderWorkbench(currentWbTab);
    renderInquiryTopic(currentTopic);
    renderLanguageSpectrum();
  }

  async function refreshLiveStatsSilently() {
    if (!window.fetch) return;
    try {
      const reposRes = await fetch("https://api.github.com/users/SMNETSTUDIO/repos?per_page=100&type=owner", {
        cache: "no-store",
      });
      if (!reposRes.ok) return;
      const list = await reposRes.json();
      if (!Array.isArray(list)) return;

      let totalStars = 0;
      let totalForks = 0;
      list.forEach((remote) => {
        if (!remote || remote.private) return;
        const lower = String(remote.name || "").toLowerCase();
        if (META_REPOS.has(lower)) return;
        totalStars += Number(remote.stargazers_count || 0);
        totalForks += Number(remote.forks_count || 0);
        const match = REPOS.find((r) => r.name.toLowerCase() === lower);
        if (match) {
          match.stars = Number(remote.stargazers_count ?? match.stars);
          match.forks = Number(remote.forks_count ?? match.forks);
          match.archived = Boolean(remote.archived);
          if (!match.homepage && remote.homepage) match.homepage = String(remote.homepage);
        }
      });

      if (totalStars > 0) liveStats.stars = totalStars;
      if (totalForks > 0) liveStats.forks = totalForks;
      REPOS.sort((a, b) => b.stars - a.stars);
      renderMetrics();
      updateFilterLabels();
      renderProjects();
    } catch (_) {
      // Fail silently when offline or rate-limited.
    }
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {}
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (_) {
      return false;
    }
  }

  function flashCopied(btn, labelEl, doneKey, idleKey, timerRef) {
    btn.classList.add("is-copied");
    if (labelEl) labelEl.textContent = t(doneKey);
    window.clearTimeout(timerRef.id);
    timerRef.id = window.setTimeout(() => {
      btn.classList.remove("is-copied");
      if (labelEl) labelEl.textContent = t(idleKey);
    }, 2000);
  }

  function focusSuiteSearch() {
    const suite = $("suite");
    const input = $("projectSearch");
    if (suite) suite.scrollIntoView({ behavior: "smooth", block: "start" });
    if (input) window.setTimeout(() => input.focus({ preventScroll: true }), 180);
  }

  function initScrollChrome() {
    const header = $("site-header");
    const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    const onScroll = () => {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
      if (!sections.length) return;
      const pivot = window.scrollY + 150;
      let activeId = "";
      sections.forEach((sec) => {
        if (sec.offsetTop <= pivot) activeId = sec.id;
      });
      navLinks.forEach((a) => {
        a.classList.toggle("is-active", a.getAttribute("href") === `#${activeId}`);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function bindEvents() {
    $("themeToggle").addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      applyTheme(cur === "dark" ? "light" : "dark", true);
    });

    $("langToggle").addEventListener("click", () => {
      currentLang = currentLang === "en" ? "zh" : "en";
      setStoredKeys(STORAGE_LANG_KEYS, currentLang);
      applyStaticTranslations();
      renderProjects();
    });

    window.addEventListener("storage", (e) => {
      if (STORAGE_THEME_KEYS.includes(e.key) && (e.newValue === "dark" || e.newValue === "light")) {
        applyTheme(e.newValue, false);
      } else if (STORAGE_LANG_KEYS.includes(e.key) && (e.newValue === "en" || e.newValue === "zh")) {
        currentLang = e.newValue;
        applyStaticTranslations();
        renderProjects();
      }
    });

    // Workbench tabs + keyboard arrows
    const wbTabs = Array.from(document.querySelectorAll(".wb-tab"));
    wbTabs.forEach((btn, idx) => {
      btn.addEventListener("click", () => renderWorkbench(btn.dataset.wb));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const dir = e.key === "ArrowRight" ? 1 : -1;
          const next = wbTabs[(idx + dir + wbTabs.length) % wbTabs.length];
          next.focus();
          renderWorkbench(next.dataset.wb);
        }
      });
    });

    // Hero CLI switcher + copy
    document.querySelectorAll(".cli-tab").forEach((btn) => {
      btn.addEventListener("click", () => renderCli(btn.dataset.cli));
    });
    const cliTimer = { id: null };
    $("heroCliCopyBtn").addEventListener("click", async () => {
      const ok = await copyText(CLI_COMMANDS[currentCli]);
      if (!ok) return;
      flashCopied($("heroCliCopyBtn"), null, "", "", cliTimer);
    });

    // Product Matrix filters
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter || "active";
        document.querySelectorAll(".filter-btn").forEach((b) => {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        renderProjects();
      });
    });

    // Search input + shortcuts (/ or Cmd/Ctrl+K)
    const searchInput = $("projectSearch");
    const searchWrap = searchInput.closest(".search-box");
    const syncSearchHasValue = () => {
      if (searchWrap) searchWrap.classList.toggle("has-value", Boolean(searchInput.value));
    };

    searchInput.addEventListener("input", (e) => {
      currentQuery = e.target.value || "";
      syncSearchHasValue();
      renderProjects();
    });

    const navSearchBtn = $("navSearchBtn");
    if (navSearchBtn) navSearchBtn.addEventListener("click", focusSuiteSearch);

    // Inquiry Composer tabs + cross-section [data-inquire] triggers
    document.querySelectorAll(".inq-tab").forEach((btn) => {
      btn.addEventListener("click", () => renderInquiryTopic(btn.dataset.topic));
    });

    document.querySelectorAll("[data-inquire]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const topic = trigger.getAttribute("data-inquire") || "license";
        renderInquiryTopic(topic);
        const contact = $("contact");
        if (contact) contact.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    const emailTimer = { id: null };
    $("copyEmailBtn").addEventListener("click", async () => {
      const ok = await copyText(CONTACT_EMAIL);
      if (!ok) return;
      flashCopied($("copyEmailBtn"), $("copyEmailLabel"), "adCopiedBtn", "adCopyBtn", emailTimer);
    });

    const tplTimer = { id: null };
    $("copyTemplateBtn").addEventListener("click", async () => {
      const tpl = INQUIRY_TEMPLATES[currentTopic][currentLang] || INQUIRY_TEMPLATES.license.zh;
      const ok = await copyText(`Subject: ${tpl.subject}\n\n${tpl.body}`);
      if (!ok) return;
      flashCopied($("copyTemplateBtn"), $("copyTemplateLabel"), "copiedTemplateBtn", "copyTemplateBtn", tplTimer);
    });

    // Mobile drawer
    const siteHeader = $("site-header");
    const mobileBtn = $("mobileMenuBtn");
    const mobileDrawer = $("mobileDrawer");
    const syncDrawerTop = () => {
      if (!siteHeader || !mobileDrawer) return;
      const bottom = Math.max(52, Math.round(siteHeader.getBoundingClientRect().bottom));
      mobileDrawer.style.top = `${bottom}px`;
    };
    const closeDrawer = () => {
      mobileDrawer.classList.remove("open");
      mobileDrawer.setAttribute("aria-hidden", "true");
      mobileBtn.setAttribute("aria-expanded", "false");
    };

    mobileBtn.addEventListener("click", () => {
      const opening = !mobileDrawer.classList.contains("open");
      if (opening) syncDrawerTop();
      mobileDrawer.classList.toggle("open", opening);
      mobileDrawer.setAttribute("aria-hidden", opening ? "false" : "true");
      mobileBtn.setAttribute("aria-expanded", opening ? "true" : "false");
    });

    mobileDrawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeDrawer));
    window.addEventListener("scroll", () => {
      if (mobileDrawer.classList.contains("open")) syncDrawerTop();
    }, { passive: true });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 1040) closeDrawer();
      else if (mobileDrawer.classList.contains("open")) syncDrawerTop();
    });

    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      const isEditable = tag === "INPUT" || tag === "TEXTAREA" || (e.target && e.target.isContentEditable);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        focusSuiteSearch();
      } else if (e.key === "/" && !isEditable && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        focusSuiteSearch();
      } else if (e.key === "Escape") {
        if (mobileDrawer.classList.contains("open")) closeDrawer();
        if (document.activeElement === searchInput) {
          if (searchInput.value) {
            searchInput.value = "";
            currentQuery = "";
            syncSearchHasValue();
            renderProjects();
          }
          searchInput.blur();
        }
      }
    });
  }

  function initReveal() {
    const nodes = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    nodes.forEach((n) => io.observe(n));
  }

  renderCli("wechat");
  applyStaticTranslations();
  renderMetrics();
  renderProjects();
  bindEvents();
  initScrollChrome();
  initReveal();
  refreshLiveStatsSilently();
})();
