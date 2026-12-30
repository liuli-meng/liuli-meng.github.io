// ===== 个人配置（改信息主要动这一块）=====
const CONFIG = {
  githubUser: 'liuli-meng',
  roles: ['工业机器人技术在读', '补天 SRC 漏洞挖掘', '开源小工具作者', 'AI 编程实践者'],
  github: 'https://github.com/liuli-meng',
  email: 'lcyxzl@gmail.com',            // 右侧竖排邮箱和底部按钮会自动同步这个地址
  maxRepos: 6,                          // 首页展示的项目卡片数量
  hideRepos: ['liuli-meng.github.io', 'liuli-meng'],  // 不在「开源项目」里展示主页/Profile 仓库本身
  featuredRepos: [                      // 精选项目按此顺序排在最前面，未列出的按最近更新排后
    'FluidSIM-P-zh_CN',
    'rs485-modbus-collector',
    'agl-context-pro',
    'ruanzhu-code-docx',
    'kpl-manager',
    'FileOrganizer'
  ]
};

// 中文一句话简介：优先用它替代 GitHub 上的英文/过长 description，展示更统一
const DESC_MAP = {
  'FluidSIM-P-zh_CN': 'Festo FluidSIM-P 气动仿真软件汉化与增强工具：雅黑字体优化、元件库实时搜索、字节级校验',
  'rs485-modbus-collector': 'RS485 Modbus-RTU 多传感器采集上位机：动态仪表盘、SQLite、CSV 导出与无硬件模拟演示，附免安装 exe',
  'agl-context-pro': 'Antigravity IDE 上下文监控扩展：预算 / 对话 token / 官方额度三路同盯，零依赖，热查询约 20ms',
  'ruanzhu-code-docx': '软著源代码文档一键生成与合规检查：自动页眉、每页 50 行、前 30+ 后 30 页、敏感信息清理',
  'kpl-manager': 'KPL 俱乐部经营同人小游戏：转会谈判、青训、官方两段式 BP，单文件 HTML 双击即玩',
  'FileOrganizer': 'Windows 文件自动整理工具（PowerShell）：支持 Dry Run 预览，确认无误再动手',
  'doudizhu-ai': '基于快手 DouZero 的斗地主 AI 练手项目：环境部署、出牌编码解析与对局接入',
  'github-apk-to-phone': '从 GitHub Releases 下载 APK 并通过 ADB 推送到手机安装的自动化 Skill'
};

// 各语言对应的圆点颜色（PowerShell 官方深蓝在深色底上看不清，换亮蓝）
const LANG_COLORS = {
  Python: '#3572A5', Java: '#b07219', JavaScript: '#f1e05a',
  TypeScript: '#3178c6', 'C++': '#f34b7d', C: '#555555', 'C#': '#178600',
  HTML: '#e34c26', CSS: '#563d7c', Vue: '#41b883', Go: '#00ADD8',
  Rust: '#dea584', PHP: '#4F5D95', Kotlin: '#A97BFF', Swift: '#F05138',
  Dart: '#00B4AB', Shell: '#89e051', PowerShell: '#5391FE',
  'Jupyter Notebook': '#DA5B0B'
};

// 离线/接口失败兜底数据（2026-12-30 与 GitHub API 对齐：10 个公开仓库，非 fork 总 star 4，年度贡献 265）
// 页面打开会先用它秒开渲染，在线拉取成功后再自动替换为最新数据
const REPO_FALLBACK = [
  { name: 'FluidSIM-P-zh_CN', lang: 'Python', desc: DESC_MAP['FluidSIM-P-zh_CN'], stars: 0, forks: 0, pushedAt: '2026-12-30T02:44:00Z', demo: '', url: 'https://github.com/liuli-meng/FluidSIM-P-zh_CN' },
  { name: 'rs485-modbus-collector', lang: 'Python', desc: DESC_MAP['rs485-modbus-collector'], stars: 0, forks: 0, pushedAt: '2026-12-30T02:50:00Z', demo: '', url: 'https://github.com/liuli-meng/rs485-modbus-collector' },
  { name: 'agl-context-pro', lang: 'JavaScript', desc: DESC_MAP['agl-context-pro'], stars: 0, forks: 0, pushedAt: '2026-12-17T02:44:47Z', demo: '', url: 'https://github.com/liuli-meng/agl-context-pro' },
  { name: 'ruanzhu-code-docx', lang: 'Python', desc: DESC_MAP['ruanzhu-code-docx'], stars: 0, forks: 0, pushedAt: '2026-10-20T14:17:54Z', demo: '', url: 'https://github.com/liuli-meng/ruanzhu-code-docx' },
  { name: 'kpl-manager', lang: 'JavaScript', desc: DESC_MAP['kpl-manager'], stars: 0, forks: 0, pushedAt: '2026-10-03T06:54:51Z', demo: 'https://liuli-meng.github.io/kpl-manager/', url: 'https://github.com/liuli-meng/kpl-manager' },
  { name: 'FileOrganizer', lang: 'PowerShell', desc: DESC_MAP['FileOrganizer'], stars: 2, forks: 0, pushedAt: '2026-08-12T13:40:16Z', demo: '', url: 'https://github.com/liuli-meng/FileOrganizer' },
  { name: 'doudizhu-ai', lang: 'Python', desc: DESC_MAP['doudizhu-ai'], stars: 1, forks: 0, pushedAt: '2026-08-13T11:09:08Z', demo: '', url: 'https://github.com/liuli-meng/doudizhu-ai' },
  { name: 'github-apk-to-phone', lang: '', desc: DESC_MAP['github-apk-to-phone'], stars: 1, forks: 0, pushedAt: '2026-08-02T07:09:49Z', demo: '', url: 'https://github.com/liuli-meng/github-apk-to-phone' }
];
const STATS_FALLBACK = { repos: 10, followers: 0, stars: 4, contrib: 265 };

// 2026-01-01 起连续 365 天的真实贡献缓存（levels 为热力等级，counts 为当日次数），
// 第三方贡献接口不通时用它画热力图；接口通了自动替换为最新数据
const HEATMAP_FALLBACK = { start: "2026-01-01",
  levels: '00000000000000000000000000000000000000000000000000000000000000000000000000001000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000010000000001100000000000000021111002100010210122140122121110224100000000000010101000000000000000000000000000000000000010000000000000000000100000100000000',
  counts: '0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,5,0,0,0,0,0,0,0,0,0,3,5,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,11,3,6,2,2,0,0,9,1,0,0,0,6,0,13,2,0,4,15,13,3,27,0,5,11,9,3,15,4,2,2,0,17,14,34,6,0,0,0,0,0,0,0,0,0,0,0,0,4,0,3,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,2,0,0,0,0,0,0,0,0' };

// ===== 以下不用改 =====
const STAR_ICON = '<svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25z"/></svg>';
const FORK_ICON = '<svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z"/></svg>';

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
}

// 带超时的 fetch，避免第三方接口挂起时一直卡着不返回
function fetchTimeout(url, ms) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms || 8000);
  return fetch(url, { signal: controller.signal }).finally(() => clearTimeout(timer));
}

function timeAgo(iso) {
  if (!iso) return '';
  const diff = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diff / 86400000);
  if (days <= 0) return '今天更新';
  if (days < 30) return days + ' 天前更新';
  const months = Math.floor(days / 30);
  if (months < 12) return months + ' 个月前更新';
  return new Date(iso).getFullYear() + ' 年更新';
}

// 精选优先排序，过滤隐藏仓库与 fork
function pickRepos(list) {
  const filtered = list.filter((r) => !r.fork && CONFIG.hideRepos.indexOf(r.name) === -1);
  const order = CONFIG.featuredRepos;
  return filtered
    .map((r) => ({
      name: r.name,
      lang: r.language !== undefined ? (r.language || '') : (r.lang || ''),
      desc: DESC_MAP[r.name] || r.description || r.desc || '（这个仓库还没有写简介）',
      stars: r.stargazers_count !== undefined ? r.stargazers_count : (r.stars || 0),
      forks: r.forks_count !== undefined ? r.forks_count : (r.forks || 0),
      pushedAt: r.pushed_at || r.pushedAt || '',
      demo: r.homepage || r.demo || '',
      url: r.html_url || r.url
    }))
    .sort((a, b) => {
      const ia = order.indexOf(a.name), ib = order.indexOf(b.name);
      const ra = ia === -1 ? 999 : ia, rb = ib === -1 ? 999 : ib;
      if (ra !== rb) return ra - rb;
      return (b.pushedAt || '').localeCompare(a.pushedAt || '');
    })
    .slice(0, CONFIG.maxRepos);
}

function renderRepos(list) {
  const grid = document.getElementById('repoGrid');
  if (!grid) return;
  const featured = new Set(CONFIG.featuredRepos.slice(0, CONFIG.maxRepos));
  grid.innerHTML = '';
  list.forEach((r) => {
    const color = LANG_COLORS[r.lang] || '#8b949e';
    const langBadge = r.lang
      ? '<span class="card-lang"><span class="lang-dot" style="background:' + color + '"></span>' + esc(r.lang) + '</span>'
      : '';
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML =
      '<div class="card-head">' +
        '<span class="card-tags">' + langBadge +
          (featured.has(r.name) ? '<span class="featured-pill mono">精选</span>' : '') +
        '</span>' +
        '<span class="card-meta">' +
          '<span>' + STAR_ICON + esc(r.stars) + '</span>' +
          '<span>' + FORK_ICON + esc(r.forks) + '</span>' +
        '</span>' +
      '</div>' +
      '<h3 class="card-title"><a class="card-main-link" href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.name) + '</a></h3>' +
      '<p class="card-text">' + esc(r.desc) + '</p>' +
      '<div class="card-foot">' +
        '<span class="card-updated">' + esc(timeAgo(r.pushedAt)) + '</span>' +
        '<span class="card-links">' +
          (r.demo ? '<a class="card-demo" href="' + esc(r.demo) + '" target="_blank" rel="noopener">演示 ↗</a>' : '') +
          '<span class="card-src mono">源码 ↗</span>' +
        '</span>' +
      '</div>';
    grid.appendChild(card);
  });
}

// 数字递增动画；非数字（如 '—'）直接显示
function animateNum(id, target) {
  const el = document.getElementById(id);
  if (!el) return;
  if (typeof target !== 'number' || !isFinite(target) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = target;
    return;
  }
  const duration = 650, start = performance.now();
  function step(now) {
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased);
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function setStats(repos, followers, stars, contrib, animate) {
  if (animate) {
    animateNum('statRepos', repos);
    animateNum('statFollowers', followers);
    animateNum('statStars', stars);
    if (typeof contrib === 'number') animateNum('statContrib', contrib);
    else document.getElementById('statContrib').textContent = contrib;
  } else {
    document.getElementById('statRepos').textContent = repos;
    document.getElementById('statFollowers').textContent = followers;
    document.getElementById('statStars').textContent = stars;
    document.getElementById('statContrib').textContent = contrib;
  }
}

async function fetchGitHub() {
  const user = CONFIG.githubUser;
  // 用户信息与仓库列表互不依赖，并行请求；仓库数据先回来先画，不等第三方贡献接口
  const [uRes, rRes] = await Promise.all([
    fetchTimeout('https://api.github.com/users/' + user, 8000),
    fetchTimeout('https://api.github.com/users/' + user + '/repos?per_page=100&type=owner&sort=pushed', 8000)
  ]);
  if (!uRes.ok) throw new Error('user fetch failed');
  const u = await uRes.json();
  const repos = rRes.ok ? await rRes.json() : null;
  if (!Array.isArray(repos)) throw new Error('repos fetch failed');

  const own = repos.filter((r) => !r.fork);
  const totalStars = own.reduce((s, r) => s + r.stargazers_count, 0);
  setStats(u.public_repos, u.followers, totalStars, STATS_FALLBACK.contrib, true);
  renderRepos(pickRepos(repos));
  document.getElementById('githubLink').href = CONFIG.github;
}

// 热力图兜底数组展开成 [{date, count, level}]（按本地时区逐日推算日期）
function fallbackHeatmapDays() {
  const counts = HEATMAP_FALLBACK.counts.split(',');
  const levels = HEATMAP_FALLBACK.levels.split('');
  const base = new Date(HEATMAP_FALLBACK.start + 'T00:00:00');
  const out = [];
  for (let i = 0; i < counts.length; i++) {
    const d = new Date(base.getTime() + i * 86400000);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    out.push({ date: y + '-' + m + '-' + day, count: Number(counts[i]) || 0, level: Number(levels[i]) || 0 });
  }
  return out;
}

// 贡献热力图与 GitHub 仓库接口彻底独立：api.github.com 被限流 403 也不影响这里
async function fetchContributions() {
  try {
    const cRes = await fetchTimeout('https://github-contributions-api.jogruber.de/v4/' + CONFIG.githubUser, 8000);
    if (!cRes.ok) throw new Error('contrib failed');
    const c = await cRes.json();
    const t = c && c.total;
    const y = String(new Date().getFullYear());
    const n = typeof t === 'number' ? t : (t && typeof t[y] === 'number' ? t[y] : undefined);
    if (typeof n === 'number') document.getElementById('statContrib').textContent = n;
    if (c && Array.isArray(c.contributions) && c.contributions.length) {
      renderHeatmap(c.contributions);
      const note = document.getElementById('hmNote');
      if (note) note.hidden = true;
    }
  } catch (e) { /* 拉不到实时数据就保留本地缓存热力图和提示 */ }
}

// GitHub 贡献热力图：按周分列（第一列按星期对齐留空），带月份标签
function renderHeatmap(days) {
  const wrap = document.getElementById('heatmap');
  const monthsEl = document.getElementById('heatmapMonths');
  const box = document.getElementById('heatmapBox');
  if (!wrap || !box || !days.length) return;
  const pad = new Date(days[0].date + 'T00:00:00').getDay();
  const totalCols = Math.ceil((pad + days.length) / 7);
  let html = '', monthsHtml = '';
  const monthNames = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
  let lastMonth = -1;

  for (let col = 0; col < totalCols; col++) {
    const firstIdx = col * 7 - pad;
    const firstDate = days[Math.max(0, firstIdx)];
    const m = firstDate ? new Date(firstDate.date + 'T00:00:00').getMonth() : -1;
    // 月份变化且当月第一周不紧贴上一标签（至少隔 2 列）时放标签
    if (m !== lastMonth) {
      monthsHtml += '<span class="hm-month-label">' + monthNames[m] + '</span>';
      lastMonth = m;
    } else {
      monthsHtml += '<span class="hm-month-spacer"></span>';
    }
    for (let row = 0; row < 7; row++) {
      const idx = col * 7 + row - pad;
      const d = days[idx];
      if (!d) {
        html += '<span class="hm-cell hm-empty"></span>';
        continue;
      }
      const lv = Math.min(4, Math.max(0, d.level | 0));
      html += '<span class="hm-cell l' + lv + '" title="' + esc(d.date) + ' · ' + esc(d.count) + ' 次贡献"></span>';
    }
  }
  wrap.innerHTML = html;
  if (monthsEl) {
    monthsEl.style.gridTemplateColumns = 'repeat(' + totalCols + ', 11px)';
    monthsEl.innerHTML = monthsHtml;
  }
  box.hidden = false;
}

// 邮箱链接与显示文字统一按 CONFIG.email 同步
document.querySelectorAll('a[data-email], a[href^="mailto:"]').forEach((a) => {
  a.href = 'mailto:' + CONFIG.email;
  if (a.hasAttribute('data-email-text')) a.textContent = CONFIG.email;
});
document.getElementById('githubLink').href = CONFIG.github;

// 先用本地兜底数据秒开渲染（含热力图），联网成功后再刷新
setStats(STATS_FALLBACK.repos, STATS_FALLBACK.followers, STATS_FALLBACK.stars, STATS_FALLBACK.contrib, false);
renderRepos(pickRepos(REPO_FALLBACK));
renderHeatmap(fallbackHeatmapDays());
if (CONFIG.githubUser) {
  fetchGitHub().catch(() => { /* 已用兜底数据渲染 */ });
  fetchContributions();
}

// ===== 打字机效果 =====
function typewriter() {
  const el = document.getElementById('typewriter');
  if (!el || !CONFIG.roles.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = CONFIG.roles[0];
    return;
  }
  let roleIdx = 0, charIdx = 0, deleting = false;

  function tick() {
    const word = CONFIG.roles[roleIdx];
    if (!deleting) {
      charIdx++;
      el.textContent = word.slice(0, charIdx);
      if (charIdx === word.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 110);
    } else {
      charIdx--;
      el.textContent = word.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % CONFIG.roles.length;
        setTimeout(tick, 450);
        return;
      }
      setTimeout(tick, 50);
    }
  }
  tick();
}
typewriter();

// ===== 滚动入场与导航高亮 =====
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.06 }
);

document.querySelectorAll('.section').forEach((el) => {
  el.classList.add('reveal');
  observer.observe(el);
});
// 点击页内导航立即显示目标区块，避免平滑滚动途中动画未触发
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', () => {
    const target = document.getElementById(a.getAttribute('href').slice(1));
    if (target && target.classList.contains('section')) target.classList.add('visible');
  });
});

const navAnchors = [...document.querySelectorAll('.nav-links a[href^="#"]')];
if (navAnchors.length) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navAnchors.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );
  ['projects', 'about', 'blog', 'contact'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) spy.observe(el);
  });
  const heroEl = document.querySelector('.hero');
  if (heroEl) {
    const heroSpy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) navAnchors.forEach((a) => a.classList.remove('active'));
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    heroSpy.observe(heroEl);
  }
}
