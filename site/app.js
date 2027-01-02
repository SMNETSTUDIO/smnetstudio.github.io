(function () {
  "use strict";

  const CONTACT_EMAIL = "smnetstudio@duck.com";

  const LANG_COLORS = {
    TypeScript: "#3178c6",
    JavaScript: "#d4a72c",
    Go: "#00add8",
    PHP: "#4f5d95",
    Python: "#3572a5",
  };

  const REPOS = [
    {
      name: "WeChat-AI",
      url: "https://github.com/SMNETSTUDIO/WeChat-AI",
      homepage: "https://smnetstudio.github.io/WeChat-AI/",
      language: "TypeScript",
      stars: 2046,
      forks: 1295,
      archived: false,
      zh: "自托管微信角色扮演对话服务：直连腾讯 iLink，PostgreSQL 主存储 + 可选通用 Redis，人设与表情包广场、Chatflow 编排与隔离式 AI 工具网关。",
      en: "Self-hosted WeChat roleplay agents via Tencent iLink, PostgreSQL + optional provider-agnostic Redis, persona/sticker hubs, Chatflow, and isolated AI tools gateway.",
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
      zh: "将 Groq 服务封装为兼容 OpenAI 格式 API 的 Go 代理工具（已归档）。",
      en: "Go API proxy wrapping Groq into OpenAI-compatible endpoints (archived).",
      tags: ["go", "ai", "chatgpt-api", "groq", "proxy"],
    },
    {
      name: "StarLive",
      url: "https://github.com/SMNETSTUDIO/StarLive",
      homepage: "https://smnetstudio.github.io/StarLive/",
      language: "TypeScript",
      stars: 179,
      forks: 76,
      archived: false,
      zh: "可自部署的直播互动平台：支持 MediaMTX 自托管推流与云端 Mux 切换，Socket.IO 实时互动与星币（StarCoin）虚拟经济。",
      en: "Self-hosted live-streaming & interaction platform with switchable MediaMTX/Mux ingest, Socket.IO real-time chat, and StarCoin virtual economy.",
      tags: ["livestream", "mediamtx", "mux", "socketio", "redis"],
    },
    {
      name: "GetMerlin2Api",
      url: "https://github.com/SMNETSTUDIO/GetMerlin2Api",
      homepage: "",
      language: "Go",
      stars: 117,
      forks: 38,
      archived: true,
      zh: "基于 Go 实现的 GetMerlin API 适配与转发服务（已归档）。",
      en: "Go adapter converting GetMerlin into standard API endpoints (archived).",
      tags: ["go", "ai", "api", "proxy"],
    },
    {
      name: "You2API",
      url: "https://github.com/SMNETSTUDIO/You2API",
      homepage: "",
      language: "Go",
      stars: 102,
      forks: 21,
      archived: true,
      zh: "基于 Go 实现的 You.com API 适配与转发服务（已归档）。",
      en: "Go adapter converting You.com into standard API endpoints (archived).",
      tags: ["go", "ai", "api", "proxy"],
    },
    {
      name: "File-Transfer",
      url: "https://github.com/SMNETSTUDIO/File-Transfer",
      homepage: "",
      language: "JavaScript",
      stars: 75,
      forks: 14,
      archived: false,
      zh: "基于 Cloudflare Workers + R2 的文件中转服务，支持最大 100GB 大文件分片上传、分享密码与过期自动清理。",
      en: "File sharing service built on Cloudflare Workers + R2 with chunked uploads up to 100GB, password protection, and automatic expiry cleanup.",
      tags: ["cloudflare", "workers", "r2", "upload", "storage"],
    },
    {
      name: "MCSP",
      url: "https://github.com/SMNETSTUDIO/MCSP",
      homepage: "",
      language: "JavaScript",
      stars: 60,
      forks: 13,
      archived: false,
      zh: "像素风 / 液态玻璃双主题 Minecraft 服务器管理面板，支持官方源下载服务端、实时控制台与 CPU/内存曲线监控。",
      en: "Minecraft Server Panel with Pixel & Liquid Glass dual themes, official server downloads, live console, player list, and CPU/RAM telemetry.",
      tags: ["minecraft", "panel", "server", "java", "gaming"],
    },
    {
      name: "NMAP-Web",
      url: "https://github.com/SMNETSTUDIO/NMAP-Web",
      homepage: "",
      language: "JavaScript",
      stars: 58,
      forks: 14,
      archived: false,
      zh: "基于 Docker + Flask + WebSocket 的在线 Nmap 端口扫描工具，支持 SYN/TCP/UDP 扫描与服务版本检测的实时可视化。",
      en: "Dockerized web UI for Nmap port scanning powered by Flask and WebSocket, streaming live SYN/TCP/UDP scans and service detection.",
      tags: ["nmap", "security", "docker", "flask", "websocket"],
    },
    {
      name: "LDC-DGLab",
      url: "https://github.com/SMNETSTUDIO/LDC-DGLab",
      homepage: "",
      language: "JavaScript",
      stars: 23,
      forks: 0,
      archived: false,
      zh: "DG-LAB × EPay 支付解锁互动 Web 平台：支持扫码建立房间、支付解锁限时控制与多端脉冲参数调节。",
      en: "DG-LAB × EPay interactive web control room platform featuring QR socket pairing and timed payment-gated controls.",
      tags: ["dglab", "epay", "websocket", "interactive"],
    },
    {
      name: "ShineVote",
      url: "https://github.com/SMNETSTUDIO/ShineVote",
      homepage: "",
      language: "PHP",
      stars: 12,
      forks: 0,
      archived: false,
      zh: "轻量级在线投票系统，基于 PHP 与 MySQL，支持一键部署至 Vercel。",
      en: "Lightweight online voting application built with PHP and MySQL with one-click Vercel deployment support.",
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
      zh: "许愿柳互动站点：基于 Cloudflare Pages、Three.js 程序化 3D 场景与 DeepSeek AI 裁决代理。",
      en: "Interactive 3D wishing experience built with Cloudflare Pages, procedural Three.js scenes, WebAudio, and a DeepSeek AI judge proxy.",
      tags: ["threejs", "3d", "cloudflare-pages", "deepseek", "ai"],
    },
  ];

  const I18N = {
    zh: {
      pageTitle: "SMNET Studio（神墨）— 独立开发者与自托管开源项目",
      navProjects: "开源作品",
      navStack: "技术栈",
      navAbout: "理念",
      navContact: "联系与合作",
      heroTitle: "你好，我是神墨。专注打造自托管开源工具。",
      heroLead:
        "独立开发者，长期围绕 AI 智能体、实时直播互动、游戏服务器面板与 Cloudflare 边缘工具进行设计与开源，追求开箱即用、可自部署、不绑架云厂商的工程体验。",
      heroCtaProjects: "浏览开源项目",
      heroCtaContact: "联系与合作",
      profileBio: "代码语言涉猎 TypeScript、Go、Python、JavaScript 与 PHP，持续维护面向个人与小团队的自托管应用。",
      statStarsLabel: "累计 Stars",
      statForksLabel: "累计 Forks",
      statReposLabel: "公开仓库",
      statFollowersLabel: "关注者",
      flagshipLinkLabel: "旗舰项目 · WeChat-AI 官网",
      featuredKicker: "代表作品",
      featuredTitle: "代表性自托管项目",
      featuredLead: "从对话智能体到实时音视频互动，均支持 Docker 一键部署与独立运维。",
      featWechatDesc:
        "自托管微信角色扮演对话服务：直连腾讯 iLink，PostgreSQL 主存储与可选通用 Redis，内置人设与表情包广场、Chatflow 编排、隔离式 AI 工具网关与多节点舰队。",
      featStarliveTitle: "StarLive 星播",
      featStarliveDesc:
        "可自部署的直播互动平台：推流支持自托管 MediaMTX 与云端 Mux 无缝切换，基于 Socket.IO 实现实时弹幕与互动，并内置星币（StarCoin）虚拟经济系统。",
      visitWebsite: "访问官网",
      viewRepo: "查看仓库",
      projectsKicker: "开源目录",
      projectsTitle: "全部公开项目",
      projectsLead: "收录 SMNETSTUDIO 账号下 11 个开源项目，支持按维护状态筛选或按关键词实时检索。",
      filterAll: "全部",
      filterActive: "活跃维护",
      filterArchived: "历史归档",
      searchPlaceholder: "搜索项目名、语言或关键词…",
      emptyState: "没有匹配的开源项目，请尝试更换筛选条件或关键词。",
      badgeActive: "活跃维护",
      badgeArchived: "已归档",
      linkWebsite: "官网 ↗",
      linkRepo: "仓库 ↗",
      stackKicker: "技术栈",
      stackTitle: "常用技术栈",
      stackLead: "按实际场景选择简单、稳定、易自部署的技术组合。",
      stackLangs: "编程语言",
      stackData: "数据与实时通信",
      stackEdge: "边缘与工程化",
      aboutKicker: "开发理念",
      aboutTitle: "开发理念",
      p1Title: "自托管优先",
      p1Desc: "不锁死特定云平台，数据与密钥由部署者自己掌控；能用单条 docker compose 拉起的服务，绝不增加多余门槛。",
      p2Title: "安全与边界",
      p2Desc: "默认 fail-closed 鉴权、SSRF 防护、白名单准入与出站隔离网关，在提供强大扩展能力的同时守住安全底线。",
      p3Title: "工程质感",
      p3Desc: "兼顾后端并发可靠性与前端视觉细节：清晰的文档、自动化验收门禁、双语界面与顺滑的浅深色主题。",
      contactKicker: "社区与合作",
      contactTitle: "社区交流与商务合作",
      contactLead: "欢迎在 GitHub 或 Telegram 交流技术与部署心得；广告投放、赞助与合作事宜请直接发邮件联系。",
      socialTitle: "社区与社交",
      socialDesc: "追踪项目动态、提交 Issue，或加入交流群与其他开发者互动。",
      socialTgGroup: "Telegram 交流群",
      adTitle: "广告合作与赞助",
      adDesc: "欢迎广告投放、项目赞助与生态合作咨询，来信请简要说明合作形式与预期周期。",
      adEmailLabel: "广告投放与商务合作邮箱",
      adMailtoBtn: "发送邮件",
      adCopyBtn: "复制邮箱",
      adCopiedBtn: "已复制邮箱",
      footerWechat: "WeChat-AI 官网",
      footerStarlive: "StarLive 官网",
    },
    en: {
      pageTitle: "SMNET Studio (Shenmo) — Independent Developer & Self-Hosted Open Source",
      navProjects: "Projects",
      navStack: "Stack",
      navAbout: "Philosophy",
      navContact: "Contact",
      heroTitle: "Hi, I'm Shenmo. Building self-hosted open-source tools.",
      heroLead:
        "Independent developer crafting open-source AI agents, live-streaming platforms, game server panels, and Cloudflare edge utilities designed for effortless self-hosting with zero vendor lock-in.",
      heroCtaProjects: "Explore Projects",
      heroCtaContact: "Get in Touch",
      profileBio: "Working across TypeScript, Go, Python, JavaScript, and PHP to maintain practical self-hosted software for individuals and small teams.",
      statStarsLabel: "Total Stars",
      statForksLabel: "Total Forks",
      statReposLabel: "Public Repos",
      statFollowersLabel: "Followers",
      flagshipLinkLabel: "Flagship · WeChat-AI Website",
      featuredKicker: "Selected Works",
      featuredTitle: "Featured self-hosted projects",
      featuredLead: "From conversational AI agents to real-time live streaming — ready for single-command Docker deployment.",
      featWechatDesc:
        "Self-hosted WeChat roleplay agents connecting directly to Tencent iLink with PostgreSQL primary storage, optional provider-agnostic Redis, persona/sticker hubs, Chatflow, and an isolated AI tools gateway.",
      featStarliveTitle: "StarLive",
      featStarliveDesc:
        "Self-hosted live-streaming and interaction platform with switchable MediaMTX or Mux ingest, Socket.IO real-time engagement, and a built-in StarCoin virtual economy.",
      visitWebsite: "Visit Website",
      viewRepo: "View Repository",
      projectsKicker: "Open Source Directory",
      projectsTitle: "All public projects",
      projectsLead: "11 open-source repositories under SMNETSTUDIO, filterable by maintenance status or live keyword search.",
      filterAll: "All",
      filterActive: "Active",
      filterArchived: "Archived",
      searchPlaceholder: "Search name, language, or topic…",
      emptyState: "No matching repositories found. Try adjusting the filter or query.",
      badgeActive: "Active",
      badgeArchived: "Archived",
      linkWebsite: "Website ↗",
      linkRepo: "Repo ↗",
      stackKicker: "Tech Stack",
      stackTitle: "Core engineering stack",
      stackLead: "Simple, battle-tested, and easy-to-self-host tools chosen per problem.",
      stackLangs: "Languages",
      stackData: "Data & Real-Time",
      stackEdge: "Edge & Cloud",
      aboutKicker: "Philosophy",
      aboutTitle: "Engineering principles",
      p1Title: "Self-Hosted First",
      p1Desc: "No cloud lock-in. Operators own their data and keys, and services run cleanly with minimal docker compose setup.",
      p2Title: "Security Boundaries",
      p2Desc: "Fail-closed auth by default, SSRF guards, whitelist controls, and isolated egress gateways keep extensibility safe.",
      p3Title: "Craft & Polish",
      p3Desc: "Reliable backends paired with thoughtful interfaces: clear docs, offline acceptance checks, bilingual UX, and crisp dark mode.",
      contactKicker: "Connect & Contact",
      contactTitle: "Community & business inquiries",
      contactLead: "Connect on GitHub or Telegram for technical discussions. For advertising, sponsorships, or partnerships, reach out by email.",
      socialTitle: "Community & Social",
      socialDesc: "Follow updates, open issues, or chat with other self-hosters.",
      socialTgGroup: "Telegram Group",
      adTitle: "Advertising & Sponsorship",
      adDesc: "Open to ad placements, sponsorships, and ecosystem collaborations. Please briefly share your format and timeline.",
      adEmailLabel: "Business & Advertising Email",
      adMailtoBtn: "Send Email",
      adCopyBtn: "Copy Email",
      adCopiedBtn: "Email Copied",
      footerWechat: "WeChat-AI Site",
      footerStarlive: "StarLive Site",
    },
  };

  let currentLang = document.documentElement.getAttribute("data-lang") === "en" ? "en" : "zh";
  let currentFilter = "all";
  let currentQuery = "";
  let liveStats = { stars: 3025, forks: 1560, repos: 12, followers: 118 };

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

  function applyTheme(theme) {
    const next = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    const meta = $("themeColor");
    if (meta) meta.setAttribute("content", next === "dark" ? "#0d0f14" : "#f8f7f4");
    try {
      localStorage.setItem("wa_studio_theme", next);
    } catch (_) {}
  }

  function renderMetrics() {
    $("statStars").textContent = formatNumber(liveStats.stars);
    $("statForks").textContent = formatNumber(liveStats.forks);
    $("statRepos").textContent = String(liveStats.repos);
    $("statFollowers").textContent = formatNumber(liveStats.followers);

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
  }

  function updateFilterLabels() {
    const activeCount = REPOS.filter((r) => !r.archived).length;
    const archivedCount = REPOS.filter((r) => r.archived).length;
    $("filterAll").textContent = `${t("filterAll")} (${REPOS.length})`;
    $("filterActive").textContent = `${t("filterActive")} (${activeCount})`;
    $("filterArchived").textContent = `${t("filterArchived")} (${archivedCount})`;
  }

  function renderProjects() {
    const grid = $("projectsGrid");
    const q = currentQuery.trim().toLowerCase();

    const filtered = REPOS.filter((repo) => {
      if (currentFilter === "active" && repo.archived) return false;
      if (currentFilter === "archived" && !repo.archived) return false;
      if (!q) return true;
      const haystack = [
        repo.name,
        repo.language,
        repo.zh,
        repo.en,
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
        const dotColor = LANG_COLORS[repo.language] || "#64748b";
        const badgeCls = repo.archived ? "is-archived" : "is-active";
        const badgeText = repo.archived ? t("badgeArchived") : t("badgeActive");
        const desc = currentLang === "en" ? repo.en : repo.zh;
        const websiteLink = repo.homepage
          ? `<a href="${escapeHtml(repo.homepage)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("linkWebsite"))}</a>`
          : "";
        return `<article class="repo-card">
          <div class="repo-top">
            <a class="repo-title" href="${escapeHtml(repo.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(repo.name)}</a>
            <span class="status-badge ${badgeCls}">${escapeHtml(badgeText)}</span>
          </div>
          <p class="repo-desc">${escapeHtml(desc)}</p>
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

  function applyStaticTranslations() {
    document.title = t("pageTitle");
    document.documentElement.lang = currentLang === "en" ? "en" : "zh-CN";
    document.documentElement.setAttribute("data-lang", currentLang);
    $("langToggle").textContent = currentLang === "en" ? "中文" : "EN";
    $("projectSearch").setAttribute("placeholder", t("searchPlaceholder"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && I18N[currentLang][key] !== undefined) {
        el.textContent = I18N[currentLang][key];
      }
    });

    updateFilterLabels();
  }

  async function refreshLiveStatsSilently() {
    if (!window.fetch) return;
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch("https://api.github.com/users/SMNETSTUDIO", { cache: "no-store" }),
        fetch("https://api.github.com/users/SMNETSTUDIO/repos?per_page=100&type=owner", {
          cache: "no-store",
        }),
      ]);
      if (userRes.ok) {
        const user = await userRes.json();
        if (typeof user.followers === "number") liveStats.followers = user.followers;
        if (typeof user.public_repos === "number") liveStats.repos = user.public_repos;
      }
      if (reposRes.ok) {
        const list = await reposRes.json();
        if (Array.isArray(list)) {
          let totalStars = 0;
          let totalForks = 0;
          list.forEach((remote) => {
            if (!remote || remote.private) return;
            totalStars += Number(remote.stargazers_count || 0);
            totalForks += Number(remote.forks_count || 0);
            const match = REPOS.find((r) => r.name.toLowerCase() === String(remote.name).toLowerCase());
            if (match) {
              match.stars = Number(remote.stargazers_count || match.stars);
              match.forks = Number(remote.forks_count || match.forks);
              match.archived = Boolean(remote.archived);
              if (!match.homepage && remote.homepage) match.homepage = String(remote.homepage);
            }
          });
          if (totalStars > 0) liveStats.stars = totalStars;
          if (totalForks > 0) liveStats.forks = totalForks;
          REPOS.sort((a, b) => b.stars - a.stars);
        }
      }
      renderMetrics();
      updateFilterLabels();
      renderProjects();
    } catch (_) {
      // Fail silently when offline or GitHub API rate-limited.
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

  function bindEvents() {
    $("themeToggle").addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      applyTheme(cur === "dark" ? "light" : "dark");
    });

    $("langToggle").addEventListener("click", () => {
      currentLang = currentLang === "en" ? "zh" : "en";
      try {
        localStorage.setItem("wa_studio_lang", currentLang);
      } catch (_) {}
      applyStaticTranslations();
      renderProjects();
    });

    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter || "all";
        document.querySelectorAll(".filter-btn").forEach((b) => {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        renderProjects();
      });
    });

    $("projectSearch").addEventListener("input", (e) => {
      currentQuery = e.target.value || "";
      renderProjects();
    });

    let emailCopyTimer = null;
    $("copyEmailBtn").addEventListener("click", async () => {
      const ok = await copyText(CONTACT_EMAIL);
      if (!ok) return;
      const btn = $("copyEmailBtn");
      const label = $("copyEmailLabel");
      btn.classList.add("is-copied");
      label.textContent = t("adCopiedBtn");
      window.clearTimeout(emailCopyTimer);
      emailCopyTimer = window.setTimeout(() => {
        btn.classList.remove("is-copied");
        label.textContent = t("adCopyBtn");
      }, 2000);
    });

    const mobileBtn = $("mobileMenuBtn");
    const mobileDrawer = $("mobileDrawer");
    const closeDrawer = () => {
      mobileDrawer.classList.remove("open");
      mobileDrawer.setAttribute("aria-hidden", "true");
      mobileBtn.setAttribute("aria-expanded", "false");
    };

    mobileBtn.addEventListener("click", () => {
      const opening = !mobileDrawer.classList.contains("open");
      mobileDrawer.classList.toggle("open", opening);
      mobileDrawer.setAttribute("aria-hidden", opening ? "false" : "true");
      mobileBtn.setAttribute("aria-expanded", opening ? "true" : "false");
    });

    mobileDrawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeDrawer));
    window.addEventListener("resize", () => {
      if (window.innerWidth > 980) closeDrawer();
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
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );
    nodes.forEach((n) => io.observe(n));
  }

  applyStaticTranslations();
  renderMetrics();
  renderProjects();
  bindEvents();
  initReveal();
  refreshLiveStatsSilently();
})();
