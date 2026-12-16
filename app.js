/**
 * TableJet 官网配置与中英双语切换（纯静态、零依赖）
 * 公测阶段可直接部署到 Cloudflare Pages / GitHub Pages，无需备案或预先接入收款。
 */
const CONFIG = {
  version: "1.0.0",
  installerSha256: "CF293F67533C777F6759E8B66452BD0FF8F6DB71A0D3ABA17155E546C506BB66",
  downloads: {
    github: "https://github.com/easyhjf/tablejet/releases/latest",
    issues: "https://github.com/easyhjf/tablejet/issues",
    mirror: "",
  },
  checkout: {
    cnProUrl: "",
    globalProUrl: "",
    email: "2444100685@qq.com",
    qqGroup: "1136079252",
    qqGroupQr: "./assets/qq-group-qr.jpg",
    communityNoteZh: "当前为 TableJet v1.0 公测期，欢迎加入官方 QQ 交流群（群号 1136079252）反馈真机问题、获取群文件直下安装包及早鸟福利。",
    communityNoteEn: "TableJet v1.0 is live in public beta. Report bugs on GitHub Issues or reach out via email for support and early-bird licensing.",
  },
};

const EN = {
  "nav.features": "Features",
  "nav.compare": "Architecture",
  "nav.pricing": "Pricing",
  "nav.security": "Security",
  "nav.faq": "FAQ",
  "nav.download": "Download Free",
  "hero.badge": "Native Win64 Binary · No JVM / No Electron · 100% Offline",
  "hero.title": "The fast, safety-first native database studio for Windows",
  "hero.sub": "Tired of 1 GB JVM bloat or pricey enterprise subscriptions? TableJet is compiled to native Win64 machine code — pairing instant startup with production safety guardrails, privacy-first AI SQL tuning, ER modeling, and 10 database engines.",
  "hero.cta_dl": "Download for Windows (x64)",
  "hero.cta_pro": "See Free & Pro Plans",
  "hero.note": "Public beta open for free testing · Core SQL & table workflows free forever · No account required",
  "stat.start": "Cold Startup",
  "stat.ram": "Typical Memory",
  "stat.engines": "Database Engines",
  "stat.privacy_val": "0 Bytes",
  "stat.privacy": "Row Data Uploaded",
  "ptab.ai": "AI SQL Benchmark",
  "ptab.guard": "Prod Safety Guard",
  "ptab.sync": "Cross-Engine Sync",
  "mock.menu": "Edit   Models   Favorites   Tools   Help",
  "mock.island": "AI Benchmark · -94% Latency",
  "mock.prod": "PRODUCTION · prod-orders-master (MySQL 8 via SSH Jump Host) · Auto safety checks enabled",
  "mock.conns": "Connections",
  "mock.sql_tab": "Query — slow_order_report.sql",
  "mock.ai_chip": "AI Tune · Schema Only",
  "mock.before": "Original Execution",
  "mock.after": "With AI Index & Rewrite",
  "mock.verified": "Result Set Hash 100% Identical",
  "mock.guard_chip": "Blocked · Focus on Cancel",
  "mock.guard_title": "⚠ Production Safety Guard Triggered",
  "mock.guard_count": "Line 1 DELETE orders: impacts <strong>12,840 rows (entire table)</strong>",
  "mock.guard_input": "Type <code>shop_prod</code> to unlock execution",
  "mock.guard_cancel": "Cancel (Default Focus)",
  "mock.sync_tab": "Schema Diff: MySQL 8.0 → PostgreSQL 16",
  "mock.sync_chip": "Transactional · Rename Aware",
  "mock.sync_foot": "PostgreSQL & SQLite run inside a single transaction with automatic rollback",
  "mock.sync_ok": "Review DDL Before Apply",
  "hero.visual_cap": "Switch tabs above to preview core workflows · Native Windows x64 UI",
  "engines.label": "One lightweight native workspace across relational, NoSQL, and enterprise databases",
  "feat.heading": "Built for real production work, not feature checklists",
  "feat.sub": "Focused on the six things developers and DBAs actually care about: speed, not breaking prod, data privacy, schema clarity, and clean exports.",
  "tag.free": "Free Core",
  "feat.1.title": "Production Safety Guardrails",
  "feat.1.desc": "Color-coded Dev/Staging/Prod banners, type-database-name confirmation for prod writes, automatic COUNT(*) impact preview before DELETE/UPDATE without WHERE, session-level read-only lock, and manual commit/rollback.",
  "feat.2.title": "Instant Native Speed & Large-Scale Redis",
  "feat.2.desc": "Compiled to native Win64 with zero JVM or Electron overhead. Built-in SSH tunnels with jump hosts, sub-second pagination on 200k-field Redis hashes, 512 MB SQL file runner, and step-by-step connection diagnostics.",
  "feat.3.title": "Privacy-First AI SQL Optimizer",
  "feat.3.desc": "Table rows never leave your machine — only DDL, indexes, row estimates, and EXPLAIN plans are sent to your chosen provider (OpenAI, Claude, DeepSeek, or local Ollama/LM Studio). Benchmark rewrites side-by-side and verify identical result-set checksums.",
  "feat.4.title": "Visual ER Modeling & Cross-Engine Schema Sync",
  "feat.4.desc": "Reverse-engineer clean auto-laid-out ER diagrams, edit schemas visually, and sync changes back safely. Diff and synchronize structures across engines including MySQL ↔ PostgreSQL ↔ SQLite with column rename detection.",
  "feat.5.title": "One-Click Word & Excel Data Dictionaries",
  "feat.5.desc": "Generate polished Word (.docx with auto table of contents) and multi-sheet Excel (.xlsx) schema handbooks for client handoffs and audits. HTML and Markdown dictionary exports remain free forever.",
  "feat.6.title": "Session & Lock Monitor + Visual EXPLAIN",
  "feat.6.desc": "Spot blocking queries and long-running transactions in real time with safe kill controls. Inspect tree-view execution plans with full-table-scan warnings and index suggestions.",
  "cmp.heading": "Why a native Win64 architecture matters",
  "cmp.sub": "An objective look at how TableJet's compiled native approach differs from common runtime categories.",
  "cmp.col.dim": "Dimension",
  "cmp.col.tj": "TableJet (Native Win64)",
  "cmp.col.jvm": "Typical JVM-Based Clients",
  "cmp.col.web": "Electron / Web-Wrapped Clients",
  "cmp.r1": "Startup & Memory Footprint",
  "cmp.r1.tj": "Native machine code, instant launch, ~35–80 MB RAM",
  "cmp.r1.jvm": "Requires VM warm-up; often 600 MB+ resident memory",
  "cmp.r1.web": "Bundles a browser engine; memory grows rapidly across tabs",
  "cmp.r2": "Production Safety Guardrails",
  "cmp.r2.tj": "Env banners + type-DB confirm + auto COUNT(*) row preview",
  "cmp.r2.jvm": "Usually requires manual connection rules and setup",
  "cmp.r2.web": "Often limited to generic popups without session read-only locks",
  "cmp.r3": "AI Assistance & Data Privacy",
  "cmp.r3.tj": "Schema-only (0 bytes of row data) + local Ollama + timing & hash diff",
  "cmp.r3.jvm": "Often requires cloud extensions or paid add-ons",
  "cmp.r3.web": "Frequently tied to cloud accounts or basic SQL generation",
  "cmp.r4": "Schema Governance & Handoff",
  "cmp.r4.tj": "Built-in ER canvas sync, cross-engine diff, Word/Excel dictionaries",
  "cmp.r4.jvm": "Advanced sync & modeling often gated behind enterprise tiers",
  "cmp.r4.web": "Focused on lightweight browsing rather than cross-engine sync",
  "cmp.r5": "Air-Gapped & Enterprise Networks",
  "cmp.r5.tj": "100% local + Ed25519 offline key + built-in SSH jump host",
  "cmp.r5.jvm": "Often requires manual offline driver & runtime setup",
  "cmp.r5.web": "Some workflows require online sign-in or cloud sync",
  "cmp.r6": "Licensing Model",
  "cmp.r6.tj": "<strong>Free Core Forever · Pro One-Time ($29)</strong>",
  "cmp.r6.jvm": "Advanced features typically require recurring subscriptions",
  "cmp.r6.web": "Commonly priced as recurring per-seat SaaS subscriptions",
  "dl.heading": "Download TableJet v1.0.0 (Windows x64)",
  "dl.sub": "Includes native MySQL, PostgreSQL, SQLite, and SSH libraries plus optional Microsoft ODBC Driver 18. Zero background daemons, no PATH pollution.",
  "dl.github": "Download from GitHub Releases",
  "dl.mirror": "Alternative Mirror / Community",
  "dl.copy_sha": "Copy SHA-256",
  "dl.sha_tip": "Verify integrity anytime with PowerShell <code>Get-FileHash</code>.",
  "price.heading": "Pay once, keep using it forever",
  "price.sub": "Currently in open v1.0 public beta — try it free today and lock in early-bird pricing when Pro checkout opens.",
  "price.forever": "Free forever",
  "price.onetime": "One-time purchase",
  "price.free.desc": "Everything you need for daily SQL development with zero ads or connection limits.",
  "price.free.cta": "Download Free",
  "price.pro.ribbon": "Early-Bird Offer",
  "price.pro.desc": "Perpetual fallback license + 1 year of free updates. Offline key works across your personal machines.",
  "price.pro.cta": "Lock In Early-Bird Pro",
  "price.pro.note": "Active beta testers who report reproducible bugs receive a complimentary Pro key.",
  "price.team.unit": "5 seats perpetual",
  "price.team.desc": "For engineering teams, agencies, and enterprise air-gapped deployments with official invoicing.",
  "price.team.cta": "Contact for Team License",
  "sec.heading": "Transparent and local-first by design",
  "sec.sub": "You should never have to guess what your database client sends over the network.",
  "sec.1.t": "Zero telemetry, local Windows DPAPI encryption",
  "sec.1.d": "All database credentials, SSH passphrases, and AI API keys stay encrypted locally using Windows DPAPI. Nothing is synced to our servers.",
  "sec.2.t": "Inspect every byte sent to AI",
  "sec.2.d": "TableJet never reads table rows for AI optimization. The 'Sent Prompt' tab shows the exact DDL, index, and EXPLAIN payload before and after every call.",
  "sec.3.t": "Windows SmartScreen & Checksum Verification",
  "sec.3.d": "Independent desktop builds may trigger an initial Windows SmartScreen notice before reputation builds. Every release publishes complete SHA-256 checksums and uses zero packers or hidden installers.",
  "faq.heading": "Frequently Asked Questions",
  "faq.1.q": "How does the perpetual license + 1 year of updates work?",
  "faq.1.a": "Every TableJet release built on or before your update cutoff date remains unlocked forever — it will never stop working after a year. Renew only if you want releases published after your update window.",
  "faq.2.q": "Does Pro work in completely air-gapped / offline networks?",
  "faq.2.a": "Yes. TableJet verifies TJ1. license keys locally with Ed25519 cryptography. Zero internet access is required to activate or run.",
  "faq.3.q": "Can I use my personal Pro license on both my desktop and laptop?",
  "faq.3.a": "Yes. Personal Pro keys are not locked to a hardware ID — you can activate them on all Windows machines you personally use without waiting for manual resets.",
  "faq.4.q": "Will upgrading from E-Dbview preserve my saved connections?",
  "faq.4.a": "Yes. TableJet automatically detects and preserves existing E-Dbview profiles, connections, folders, SQL drafts, and models.",
  "faq.5.q": "What is ProjectFlow mentioned in the Team tier?",
  "faq.5.a": "ProjectFlow is our companion desktop suite for private-cloud delivery: code scanning, offline middleware/K3s provisioning, zero-downtime release & rollback, security baselines, and Word/PDF handoff docs.",
  "footer.copy": " · Native Windows Database Studio · Local-first",
  "footer.issues": "Bug Reports (Issues)",
  "footer.community": "Community & Support",
};

const EN_LISTS = {
  "price.free.list": [
    "MySQL, MariaDB, PostgreSQL, SQLite, Redis, MongoDB, SQL Server, Oracle",
    "SSH tunnels with jump hosts & production safety guardrails",
    "SQL autocomplete, visual EXPLAIN, inline grid edit, import/export & SQL dump",
    "HTML & Markdown data dictionary export",
    "Session/lock monitor & backup manager",
  ],
  "price.pro.list": [
    "Everything in Free forever",
    "<strong>Visual ER Modeling</strong>, reverse engineering &amp; schema sync",
    "<strong>Cross-engine schema diff &amp; sync</strong> (MySQL ↔ PG ↔ SQLite)",
    "<strong>Privacy-first AI SQL optimizer</strong> with timing &amp; result checksum comparison",
    "One-click <strong>Word (.docx) &amp; Excel (.xlsx) data dictionaries</strong>",
    "Enterprise Xinchuang databases (<strong>KingbaseES &amp; Dameng</strong>)",
    "Pure offline Ed25519 license key (air-gap friendly)",
  ],
  "price.team.list": [
    "All Pro capabilities for 5 seats (expandable)",
    "Optional hardware-bound offline keys for enterprise compliance",
    "Official tax invoice / company reimbursement receipt",
    "Priority bug fixes &amp; enterprise driver guidance",
    "<strong>Early access to ProjectFlow private-cloud delivery suite</strong>",
  ],
};

const ISLAND_TEXT = {
  zh: {
    ai: "AI 对比完成 · 耗时 -94%",
    guard: "生产防手滑 · 已拦截整表删除",
    sync: "结构比对完成 · 发现 3 处差异",
  },
  en: {
    ai: "AI Benchmark · -94% Latency",
    guard: "Prod Guard · Blocked Full-Table Delete",
    sync: "Schema Diff · 3 Changes Ready",
  },
};

let currentLang = "zh";
let currentCurrency = "CNY";
let currentScene = "ai";
const zhCache = new Map();
const zhListCache = new Map();

function initCache() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    zhCache.set(el.dataset.i18n, el.innerHTML);
  });
  document.querySelectorAll("[data-i18n-list]").forEach((ul) => {
    zhListCache.set(ul.dataset.i18nList, ul.innerHTML);
  });
}

function switchScene(scene) {
  currentScene = scene;
  document.querySelectorAll(".ptab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.scene === scene);
  });
  document.querySelectorAll(".scene-panel").forEach((panel) => {
    panel.classList.toggle("hidden", panel.dataset.panel !== scene);
  });
  const island = document.getElementById("mockIsland");
  if (island) {
    island.textContent = ISLAND_TEXT[currentLang][scene];
  }
}

function applyLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
  document.title =
    lang === "en"
      ? "TableJet — Fast, Safety-First Native Database Studio for Windows"
      : "TableJet — 原生极速、生产安全优先的 Windows 数据库工作台";
  document.getElementById("langToggle").textContent = lang === "en" ? "中文" : "EN";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    el.innerHTML = lang === "en" && EN[k] ? EN[k] : zhCache.get(k);
  });
  document.querySelectorAll("[data-i18n-list]").forEach((ul) => {
    const k = ul.dataset.i18nList;
    if (lang === "en" && EN_LISTS[k]) {
      ul.innerHTML = EN_LISTS[k].map((li) => `<li>${li}</li>`).join("");
    } else {
      ul.innerHTML = zhListCache.get(k);
    }
  });
  switchScene(currentScene);
  applyCurrency(lang === "en" ? "USD" : "CNY");
}

function applyCurrency(cur) {
  currentCurrency = cur;
  document.getElementById("curCNY").classList.toggle("active", cur === "CNY");
  document.getElementById("curUSD").classList.toggle("active", cur === "USD");
  document.querySelectorAll("[data-cny]").forEach((el) => {
    el.textContent = cur === "USD" ? el.dataset.usd : el.dataset.cny;
  });
}

function openModal(title, html) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalBody").innerHTML = html;
  document.getElementById("checkoutModal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("checkoutModal").classList.add("hidden");
}

function showCommunityModal() {
  const isEn = currentLang === "en";
  openModal(
    isEn ? "TableJet Community & Support" : "加入 TableJet 官方 QQ 交流群",
    isEn
      ? `<div class="opt-box"><strong>GitHub Issues &amp; Releases</strong><a href="${CONFIG.downloads.issues}" target="_blank" rel="noopener">${CONFIG.downloads.issues}</a></div>
         <div class="opt-box"><strong>Email Support</strong><a href="mailto:${CONFIG.checkout.email}">${CONFIG.checkout.email}</a></div>`
      : `<div class="opt-box"><strong>v1.0 公测交流 &amp; 群文件高速下载</strong>${CONFIG.checkout.communityNoteZh}</div>
         <div class="qr-wrap">
           <img class="qr-img" src="${CONFIG.checkout.qqGroupQr}" alt="TableJet QQ 交流群 1136079252" />
           <div class="qr-num">QQ 群号：${CONFIG.checkout.qqGroup}</div>
         </div>
         <div class="opt-box" style="margin-top:12px;"><strong>邮箱联系</strong><a href="mailto:${CONFIG.checkout.email}">${CONFIG.checkout.email}</a> · <a href="${CONFIG.downloads.issues}" target="_blank" rel="noopener">GitHub Issues 提 Bug</a></div>`
  );
}

document.addEventListener("DOMContentLoaded", () => {
  initCache();
  document.getElementById("shaValue").textContent = CONFIG.installerSha256;
  document.getElementById("dlGithub").href = CONFIG.downloads.github;
  document.getElementById("footerEmail").href = `mailto:${CONFIG.checkout.email}`;
  document.getElementById("footerEmail").textContent = CONFIG.checkout.email;

  document.querySelectorAll(".ptab").forEach((btn) => {
    btn.addEventListener("click", () => switchScene(btn.dataset.scene));
  });

  const params = new URLSearchParams(location.search);
  if (params.get("lang") === "en") applyLang("en");

  document.getElementById("langToggle").addEventListener("click", () => {
    applyLang(currentLang === "zh" ? "en" : "zh");
  });
  document.getElementById("curCNY").addEventListener("click", () => applyCurrency("CNY"));
  document.getElementById("curUSD").addEventListener("click", () => applyCurrency("USD"));

  document.getElementById("dlMirrorBtn").addEventListener("click", () => {
    if (CONFIG.downloads.mirror) {
      window.open(CONFIG.downloads.mirror, "_blank", "noopener");
      return;
    }
    showCommunityModal();
  });

  document.getElementById("footerCommunity").addEventListener("click", (e) => {
    e.preventDefault();
    showCommunityModal();
  });

  document.getElementById("copyShaBtn").addEventListener("click", async () => {
    const text = document.getElementById("shaValue").textContent;
    try {
      await navigator.clipboard.writeText(text);
      const btn = document.getElementById("copyShaBtn");
      const old = btn.textContent;
      btn.textContent = currentLang === "en" ? "Copied!" : "已复制";
      setTimeout(() => (btn.textContent = old), 1600);
    } catch {}
  });

  document.getElementById("buyProBtn").addEventListener("click", () => {
    if (currentCurrency === "USD" && CONFIG.checkout.globalProUrl) {
      window.open(CONFIG.checkout.globalProUrl, "_blank", "noopener");
      return;
    }
    if (currentCurrency === "CNY" && CONFIG.checkout.cnProUrl) {
      window.open(CONFIG.checkout.cnProUrl, "_blank", "noopener");
      return;
    }
    const isEn = currentLang === "en";
    openModal(
      isEn ? "TableJet Pro Early-Bird ($29)" : "TableJet Pro 公测与早鸟通道（￥79）",
      isEn
        ? `<div class="opt-box"><strong>1. Public Beta &amp; 14-Day In-App Trial</strong>Download TableJet v1.0 today and start a 14-day Pro trial right inside the app — zero card required.</div>
           <div class="opt-box"><strong>2. Lock In $29 Early-Bird Price</strong>Email <a href="mailto:${CONFIG.checkout.email}?subject=TableJet%20Pro%20Early-Bird">${CONFIG.checkout.email}</a> to reserve the $29 early-bird tier — active beta bug reporters receive a free Pro key.</div>`
        : `<div class="opt-box"><strong>先下载体验：软件内一键开 14 天 Pro 免费体验</strong>无需提前付费，下载试用觉得真省时间，再锁定 ￥79 早鸟买断价。</div>
           <div class="qr-wrap">
             <img class="qr-img" src="${CONFIG.checkout.qqGroupQr}" alt="TableJet QQ 群 1136079252" />
             <div class="qr-num">扫码进 QQ 群 ${CONFIG.checkout.qqGroup}（反馈有效 Bug 免费送 Pro 早鸟码）</div>
           </div>
           <div class="opt-box" style="margin-top:12px;"><strong>邮箱预约</strong><a href="mailto:${CONFIG.checkout.email}?subject=TableJet%20Pro%20早鸟预约">${CONFIG.checkout.email}</a></div>`
    );
  });

  document.getElementById("buyTeamBtn").addEventListener("click", () => {
    const isEn = currentLang === "en";
    openModal(
      isEn ? "Team & Enterprise Licensing" : "团队采购 / ProjectFlow 内测申请",
      isEn
        ? `<p>Email <a href="mailto:${CONFIG.checkout.email}">${CONFIG.checkout.email}</a> with your seat count and whether you need hardware-bound offline keys or company invoicing. We typically respond within 24 hours.</p>`
        : `<p>如需 5 席位以上团队采购、企业机器码绑定授权、开具发票，或申请 <strong>ProjectFlow 私有化交付套件</strong>内测，请发送需求至 <a href="mailto:${CONFIG.checkout.email}">${CONFIG.checkout.email}</a>。</p>`
    );
  });

  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.querySelector(".modal-backdrop").addEventListener("click", closeModal);
});
