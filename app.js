const USER = "official-Arvind";
const EMAIL = "itz.arvindji@gmail.com";

const LANG_COLORS = {
  Java: "#E07A38",
  Kotlin: "#A97BFF",
  Python: "#3B82F6",
  PowerShell: "#38BDF8",
  TypeScript: "#3178C6",
  JavaScript: "#FACC15",
  HTML: "#F97316",
  "C++": "#F43F5E",
  "C#": "#22C55E",
  Shell: "#10B981"
};

const FALLBACK_REPOS = [
  { name: "UPIPaymentAlert", language: "Java", stargazers_count: 9, fork: false, homepage: "https://official-arvind.github.io/UPIPaymentAlert/", html_url: "https://github.com/official-Arvind/UPIPaymentAlert", pushed_at: "2026-12-08T00:00:00Z", description: "Offline-first Android app for automatic UPI voice announcements with dual SMS & Notification listeners." },
  { name: "instagram-mcp", language: "Python", stargazers_count: 6, fork: false, homepage: "", html_url: "https://github.com/official-Arvind/instagram-mcp", pushed_at: "2026-10-01T00:00:00Z", description: "MCP Server to control an Instagram account via AI agents with 68+ tools. Built with FastMCP + instagrapi." },
  { name: "CameraTools", language: "Java", stargazers_count: 5, fork: false, homepage: "", html_url: "https://github.com/official-Arvind/CameraTools", pushed_at: "2026-11-15T00:00:00Z", description: "Xposed module unlocking hidden Xiaomi camera modes (50MP Normal, 4K60FPS)." },
  { name: "ruby-camera-4k60", language: "Java", stargazers_count: 4, fork: false, homepage: "", html_url: "https://github.com/official-Arvind/ruby-camera-4k60", pushed_at: "2026-11-10T00:00:00Z", description: "Xposed & LSPosed module unlocking 4K 60FPS video recording on Redmi Note 12 Pro 5G (ruby)." },
  { name: "jigar-tools", language: "PowerShell", stargazers_count: 4, fork: false, homepage: "https://official-arvind.github.io/jigar-tools/", html_url: "https://github.com/official-Arvind/jigar-tools", pushed_at: "2026-10-20T00:00:00Z", description: "High-performance Android backup & restore suite in PowerShell." },
  { name: "PhoneSpeakerMic", language: "Python", stargazers_count: 2, fork: false, homepage: "https://official-arvind.github.io/PhoneSpeakerMic/", html_url: "https://github.com/official-Arvind/PhoneSpeakerMic", pushed_at: "2026-10-12T00:00:00Z", description: "Ultra-low latency (5ms) Android PC mic & speaker bridge over Wi-Fi and USB." },
  { name: "WIN-B_M", language: "PowerShell", stargazers_count: 2, fork: false, homepage: "", html_url: "https://github.com/official-Arvind/WIN-B_M", pushed_at: "2026-09-15T00:00:00Z", description: "Custom Windows UEFI boot logo & matrix logon animation engine." },
  { name: "ruby-ultra-tune", language: "Shell", stargazers_count: 1, fork: false, homepage: "", html_url: "https://github.com/official-Arvind/ruby-ultra-tune", pushed_at: "2026-12-15T00:00:00Z", description: "Kernel, scheduler, and hotspot thermal shutdown tuner for Redmi Note 12 Pro 5G (ruby / MT6877)." },
  { name: "omni-sync", language: "Kotlin", stargazers_count: 1, fork: false, homepage: "", html_url: "https://github.com/official-Arvind/omni-sync", pushed_at: "2026-11-01T00:00:00Z", description: "Cross-platform Android Sync Controller — Wails v2 Desktop UI + Python CLI + Go Module." },
  { name: "redmi-note-12-pro-5g-ruby", language: "Java", stargazers_count: 1, fork: false, homepage: "", html_url: "https://github.com/official-Arvind/redmi-note-12-pro-5g-ruby", pushed_at: "2026-11-05T00:00:00Z", description: "Reverse engineering knowledge base & developer reference for Xiaomi Redmi Note 12 Pro 5G." },
  { name: "director-ai", language: "TypeScript", stargazers_count: 1, fork: false, homepage: "https://official-Arvind.github.io/director-ai/", html_url: "https://github.com/official-Arvind/director-ai", pushed_at: "2026-09-25T00:00:00Z", description: "Zero-backend dual-AI storytelling web application powered by Gemini." },
  { name: "instagram-bot", language: "Python", stargazers_count: 1, fork: false, homepage: "", html_url: "https://github.com/official-Arvind/instagram-bot", pushed_at: "2026-09-10T00:00:00Z", description: "Autonomous Instagram growth and scheduled posting engine powered by Python & Instagrapi." }
];

let repos = FALLBACK_REPOS.slice();
let activeLang = "All";
let cmdIndex = 0;

const esc = s => String(s || "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// SPOTLIGHT CURSOR TRACKING
document.querySelectorAll(".spotlight").forEach(el => {
  el.addEventListener("pointermove", e => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
});

// TOAST & COPY EMAIL
let toastTimer;
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2000);
}

document.getElementById("copy-email").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    showToast("Email copied to clipboard");
  } catch {
    window.location.href = `mailto:${EMAIL}`;
  }
});

// LANGUAGE DISTRIBUTION BAR
function renderLanguageBar(list) {
  const counts = {};
  list.forEach(r => { if (r.language) counts[r.language] = (counts[r.language] || 0) + 1; });
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const total = sorted.reduce((s, [, c]) => s + c, 0) || 1;

  document.getElementById("m-primary").textContent = sorted.slice(0, 3).map(([l]) => l).join(" · ");
  document.getElementById("lang-bar").innerHTML = sorted.map(([l, c]) =>
    `<div class="lang-seg" style="width:${(c / total) * 100}%;background:${LANG_COLORS[l] || '#F97316'}" title="${esc(l)}"></div>`
  ).join("");
  document.getElementById("lang-legend").innerHTML = sorted.map(([l, c]) =>
    `<span class="lang-item"><span class="lang-dot" style="background:${LANG_COLORS[l] || '#F97316'}"></span>${esc(l)} ${Math.round((c / total) * 100)}%</span>`
  ).join("");
}

// REPOSITORY EXPLORER
function renderLangFilters() {
  const counts = {};
  repos.forEach(r => {
    if (r.name === USER || r.name === `${USER}.github.io`) return;
    if (r.language) counts[r.language] = (counts[r.language] || 0) + 1;
  });
  const top = ["All", ...Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([l]) => l)];
  const wrap = document.getElementById("lang-filters");
  wrap.innerHTML = top.map(l =>
    `<button class="lf-btn ${l === activeLang ? 'active' : ''}" data-lang="${esc(l)}">${esc(l)}</button>`
  ).join("");
  wrap.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
      activeLang = btn.dataset.lang;
      renderLangFilters();
      renderRepoList();
    });
  });
}

function renderRepoList() {
  const q = document.getElementById("repo-search").value.trim().toLowerCase();
  const list = repos
    .filter(r => r.name !== USER && r.name !== `${USER}.github.io`)
    .filter(r => activeLang === "All" || r.language === activeLang)
    .filter(r => !q || r.name.toLowerCase().includes(q) || (r.description || "").toLowerCase().includes(q) || (r.language || "").toLowerCase().includes(q))
    .sort((a, b) => (b.stargazers_count - a.stargazers_count) || (a.fork - b.fork));

  const el = document.getElementById("repo-list");
  if (!list.length) {
    el.innerHTML = `<div class="repo-empty">No repositories match "${esc(q)}".</div>`;
    return;
  }
  el.innerHTML = list.map(r => {
    const live = r.homepage && /^https?:\/\//.test(r.homepage) && !r.homepage.includes("docpurge-ai");
    return `
      <div class="repo-row">
        <div class="rr-name">
          <a href="${esc(r.html_url)}" target="_blank" rel="noopener">${esc(r.name)}</a>
          ${r.fork ? '<span class="fork-pill">fork</span>' : ''}
        </div>
        <div class="rr-desc">${esc(r.description || "—")}</div>
        <div class="rr-meta">
          <span class="lang-item"><span class="lang-dot" style="background:${LANG_COLORS[r.language] || '#71717A'}"></span>${esc(r.language || "—")}</span>
          <span class="muted">★ ${r.stargazers_count}</span>
          ${live ? `<a href="${esc(r.homepage)}" target="_blank" rel="noopener">Live ↗</a>` : ''}
          <a href="${esc(r.html_url)}" target="_blank" rel="noopener">Code ↗</a>
        </div>
      </div>
    `;
  }).join("");
}

document.getElementById("repo-search").addEventListener("input", renderRepoList);

// COMMAND PALETTE (⌘K)
const backdrop = document.getElementById("cmd-backdrop");
const cmdInput = document.getElementById("cmd-input");
const cmdResults = document.getElementById("cmd-results");

function buildCmdItems(q) {
  const actions = [
    { title: "Jump to Selected Work", sub: "Section", run: () => { location.hash = "#work"; } },
    { title: "Jump to Upstream PR #50", sub: "hxreborn/biometric-app-lock", run: () => window.open("https://github.com/hxreborn/biometric-app-lock/pull/50", "_blank", "noopener") },
    { title: "Open GitHub Profile", sub: "github.com/official-Arvind", run: () => window.open(`https://github.com/${USER}`, "_blank", "noopener") },
    { title: "Copy Email Address", sub: EMAIL, run: async () => { try { await navigator.clipboard.writeText(EMAIL); showToast("Email copied"); } catch {} } }
  ];
  const repoItems = repos
    .filter(r => r.name !== USER && r.name !== `${USER}.github.io`)
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .map(r => ({
      title: r.name,
      sub: `${r.language || "Repo"} · ★ ${r.stargazers_count}`,
      run: () => window.open(r.html_url, "_blank", "noopener")
    }));

  const all = [...actions, ...repoItems];
  if (!q) return all.slice(0, 10);
  const ql = q.toLowerCase();
  return all.filter(i => i.title.toLowerCase().includes(ql) || i.sub.toLowerCase().includes(ql)).slice(0, 10);
}

let currentCmdList = [];
function renderCmd() {
  currentCmdList = buildCmdItems(cmdInput.value.trim());
  if (cmdIndex >= currentCmdList.length) cmdIndex = 0;
  cmdResults.innerHTML = currentCmdList.map((item, i) => `
    <div class="cmd-item ${i === cmdIndex ? 'selected' : ''}" data-idx="${i}" role="option">
      <span>${esc(item.title)}</span>
      <span class="cmd-item-sub">${esc(item.sub)}</span>
    </div>
  `).join("") || `<div class="repo-empty">No matches</div>`;

  cmdResults.querySelectorAll(".cmd-item").forEach(el => {
    el.addEventListener("click", () => {
      const idx = Number(el.dataset.idx);
      closeCmd();
      currentCmdList[idx]?.run();
    });
  });
}

function openCmd() {
  backdrop.hidden = false;
  cmdInput.value = "";
  cmdIndex = 0;
  renderCmd();
  setTimeout(() => cmdInput.focus(), 10);
}
function closeCmd() { backdrop.hidden = true; }

document.getElementById("cmd-trigger").addEventListener("click", openCmd);
document.getElementById("foot-cmd").addEventListener("click", openCmd);
backdrop.addEventListener("click", e => { if (e.target === backdrop) closeCmd(); });
cmdInput.addEventListener("input", () => { cmdIndex = 0; renderCmd(); });
document.addEventListener("keydown", e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    backdrop.hidden ? openCmd() : closeCmd();
    return;
  }
  if (backdrop.hidden) return;
  if (e.key === "Escape") closeCmd();
  else if (e.key === "ArrowDown") { e.preventDefault(); cmdIndex = (cmdIndex + 1) % Math.max(1, currentCmdList.length); renderCmd(); }
  else if (e.key === "ArrowUp") { e.preventDefault(); cmdIndex = (cmdIndex - 1 + Math.max(1, currentCmdList.length)) % Math.max(1, currentCmdList.length); renderCmd(); }
  else if (e.key === "Enter" && currentCmdList[cmdIndex]) { e.preventDefault(); const fn = currentCmdList[cmdIndex].run; closeCmd(); fn(); }
});

// LIVE GITHUB API HYDRATION
async function hydrate() {
  try {
    const [uRes, rRes] = await Promise.all([
      fetch(`https://api.github.com/users/${USER}`),
      fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`)
    ]);
    if (uRes.ok) {
      const u = await uRes.json();
      if (typeof u.public_repos === "number") document.getElementById("m-repos").textContent = u.public_repos;
      if (typeof u.followers === "number") document.getElementById("m-followers").textContent = u.followers;
    }
    if (rRes.ok) {
      const data = await rRes.json();
      if (Array.isArray(data) && data.length) {
        repos = data;
        const stars = repos.reduce((s, r) => s + (r.stargazers_count || 0), 0);
        document.getElementById("m-stars").textContent = stars;

        const byName = new Map(repos.map(r => [r.name.toLowerCase(), r]));
        document.querySelectorAll("[data-star]").forEach(el => {
          const hit = byName.get(el.dataset.star.toLowerCase());
          if (hit) el.textContent = `★ ${hit.stargazers_count}`;
        });

        const latest = repos.filter(r => r.pushed_at).sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))[0];
        if (latest) {
          const d = new Date(latest.pushed_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
          document.getElementById("m-latest").textContent = `${latest.name} · ${d}`;
        }
      }
    }
  } catch (_) {
    document.getElementById("m-latest").textContent = "ruby-ultra-tune · recent";
  }
  renderLanguageBar(repos);
  renderLangFilters();
  renderRepoList();
}

renderLanguageBar(repos);
renderLangFilters();
renderRepoList();
hydrate();
