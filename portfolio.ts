/* ============================================================
   Mounish Senisetty — Portfolio
   Data-driven, dependency-free TypeScript app.
   ============================================================ */
import "./styles.css";

/* ----------------------------- Types ----------------------------- */
interface Kpi { value: number; suffix?: string; prefix?: string; label: string; color: string; decimals?: number; }
interface SkillGroup { title: string; items: string[]; }
interface Project { name: string; year: string; stack: string; points: string[]; tags: string[]; }
interface Entry { title: string; meta: string; }
interface SocialLink { label: string; href: string; icon: string; solid?: boolean; }

/* ----------------------------- Data ----------------------------- */
const NAME = "Mounish Senisetty";
const ROLES = [
  "Full-Stack AI Engineer",
  "Machine Learning Researcher",
  "LLM & Agent Builder",
  "Data Systems Engineer",
];

const SOCIALS: SocialLink[] = [
  { label: "Email", href: "mailto:senisettymounish@gmail.com", icon: "✉️", solid: true },
  { label: "GitHub", href: "https://github.com/MounishSenisetty", icon: "🐙" },
  { label: "LinkedIn", href: "https://linkedin.com/in/mounish-senisetty", icon: "🔗" },
  { label: "LeetCode", href: "https://leetcode.com/u/Mounish_Mou/", icon: "🏆" },
];

const KPIS: Kpi[] = [
  { value: 9.55, decimals: 2, label: "CGPA", color: "var(--cyan)" },
  { value: 1.5, prefix: "Top ", suffix: "%", decimals: 1, label: "Amazon ML Challenge", color: "var(--amber)" },
  { value: 10, suffix: "+", label: "Projects Shipped", color: "var(--success)" },
];

const EXPERTISE = ["AI Agents", "Federated Learning", "LLM Applications", "FastAPI", "PyTorch & TensorFlow", "Cloud Systems"];

const EDUCATION: Entry[] = [
  { title: "Amrita Vishwa Vidyapeetham", meta: "B.Tech Computer Science (AI & Data Science) · CGPA 9.55/10.0" },
  { title: "RGUKT Nuzvid", meta: "Pre-University Engineering · GPA 9.77/10.0" },
];

const SKILLS: SkillGroup[] = [
  { title: "Languages & Runtimes", items: ["Python", "TypeScript", "C++", "SQL", "Java"] },
  { title: "AI & Machine Learning", items: ["PyTorch", "TensorFlow", "LangChain", "OpenAI API", "Computer Vision", "NLP", "Reinforcement Learning"] },
  { title: "Backend & DevOps", items: ["FastAPI", "Node.js", "PostgreSQL", "MongoDB", "Docker", "Linux", "AWS", "Git"] },
  { title: "Frontend & Web", items: ["React", "Next.js", "Tailwind CSS", "REST APIs", "WebSockets"] },
];

const PROJECTS: Project[] = [
  {
    name: "Learning Management System (LMS)",
    year: "2025",
    stack: "React • FastAPI • PostgreSQL • Node.js",
    points: [
      "Built complete role-based access control for Admin, Teacher, and Student roles with distinct UI flows",
      "Designed progress dashboards with real-time analytics and performance insights",
      "Created modular REST APIs with JWT authentication and comprehensive error handling",
      "Implemented a checkpoint system with automated grading and feedback",
    ],
    tags: ["Full-Stack", "Web"],
  },
  {
    name: "AI-Powered SQL Query Agent",
    year: "2025",
    stack: "LangChain • FastAPI • OpenAI • PostgreSQL",
    points: [
      "Converted natural language prompts to SQL using LLMs with few-shot learning",
      "Added multi-layer validation to reduce SQL injection and logical errors by 94%",
      "Enabled non-technical stakeholders to query complex databases conversationally",
      "Implemented caching and query optimization for 10x faster response times",
    ],
    tags: ["AI/ML", "Full-Stack"],
  },
  {
    name: "Federated Learning Framework",
    year: "2024",
    stack: "PyTorch • RL Agents • IIoT Systems",
    points: [
      "Developed an RL-guided federated learning system for microgrid optimization",
      "Achieved 15% energy efficiency improvement in distributed smart grids",
      "Published research on bio-inspired neural power flow models",
      "Implemented privacy-preserving training across heterogeneous devices",
    ],
    tags: ["AI/ML", "Research"],
  },
  {
    name: "Computer Vision Pipeline",
    year: "2024",
    stack: "PyTorch • OpenCV • Hugging Face",
    points: [
      "Built an end-to-end image pipeline with real-time object detection",
      "Integrated YOLOv8 for 95% accuracy on a custom dataset with edge deployment",
      "Optimized models using quantization and pruning for mobile devices",
      "Deployed on AWS Lambda with a 200ms latency SLA",
    ],
    tags: ["AI/ML"],
  },
  {
    name: "Real-time Chat Application",
    year: "2024",
    stack: "Next.js • WebSockets • MongoDB • Redis",
    points: [
      "Built a scalable real-time messaging platform supporting 10k+ concurrent users",
      "Implemented message encryption and OAuth 2.0 authentication",
      "Added media sharing with automatic optimization and CDN distribution",
      "Deployed with Docker and Kubernetes for high availability",
    ],
    tags: ["Full-Stack", "Web"],
  },
  {
    name: "Data Analytics Dashboard",
    year: "2023",
    stack: "React • D3.js • Python • PostgreSQL",
    points: [
      "Created interactive dashboards for real-time business intelligence",
      "Connected 5+ data sources with ETL pipelines and automated syncing",
      "Built custom visualizations for stakeholder insights",
      "Reduced report generation time from 2 hours to 30 seconds",
    ],
    tags: ["Web", "AI/ML"],
  },
];

const RESEARCH: Entry[] = [
  { title: "RL-Guided Federated Learning for IIoT Microgrids", meta: "Published · IEEE Smart Grid Conference 2025" },
  { title: "Hybrid AI Smart Grid using LLMs", meta: "Under review · ACM Transactions" },
  { title: "Bio-Inspired Neural Power Flow Model", meta: "Patent pending · industry partnership" },
];

const ACHIEVEMENTS = [
  "🥇 Amazon ML Challenge — <strong>Top 1.5%</strong> (2024)",
  "🥉 ACM EpochOn Hackathon — <strong>3rd Prize</strong> (2024)",
  "🎖️ Meta Scalar Hackathon — <strong>Finalist</strong> (2024)",
  "📊 National Coding Championship — <strong>Rank 45</strong> (2023)",
];

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "contact", label: "Contact" },
];

/* ----------------------------- Helpers ----------------------------- */
const esc = (s: string): string =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

const linkBtn = (l: SocialLink): string =>
  `<a class="btn${l.solid ? " btn--solid" : ""}" href="${l.href}"${l.href.startsWith("http") ? ' target="_blank" rel="noreferrer"' : ""}>${l.icon} ${esc(l.label)}</a>`;

const chip = (t: string): string => `<span class="chip">${esc(t)}</span>`;

/* ----------------------------- Render ----------------------------- */
function template(): string {
  const projectTags = ["All", ...Array.from(new Set(PROJECTS.flatMap((p) => p.tags)))];

  return `
  <a class="btn" href="#about" style="position:absolute;left:-999px;top:0">Skip to content</a>
  <div id="progress" role="progressbar" aria-label="Page scroll progress"></div>
  <canvas id="bg-canvas" aria-hidden="true"></canvas>

  <nav class="nav" aria-label="Primary">
    <span class="nav__brand">MS<span style="color:var(--accent)">.</span></span>
    <div class="nav__links">
      ${SECTIONS.map((s) => `<a href="#${s.id}" data-spy="${s.id}">${s.label}</a>`).join("")}
    </div>
    <div class="nav__actions">
      <button class="kbd" id="open-cmdk" aria-label="Open command palette"><kbd>⌘</kbd><kbd>K</kbd> Search</button>
      <button class="icon-btn" id="theme-toggle" aria-label="Toggle color theme" title="Toggle theme">🌙</button>
    </div>
  </nav>

  <main class="container">
    <header class="glass hero" id="top">
      <span class="tag"><span class="status-dot"></span>Open to opportunities · 2026</span>
      <h1>${esc(NAME)}</h1>
      <p class="role" aria-live="polite">I'm a <span class="typed"></span><span class="caret"></span></p>
      <p class="intro">
        Building intelligent AI systems and production-grade full-stack applications.
        Specialized in federated learning, AI agents, and high-performance data systems —
        passionate about turning research into real-world impact.
      </p>

      <div class="hero-grid">
        ${KPIS.map((k) => `
          <div class="kpi">
            <strong style="color:${k.color}" data-count="${k.value}" data-decimals="${k.decimals ?? 0}" data-prefix="${k.prefix ?? ""}" data-suffix="${k.suffix ?? ""}">${k.prefix ?? ""}0${k.suffix ?? ""}</strong>
            <span>${esc(k.label)}</span>
          </div>`).join("")}
      </div>

      <div class="links">${SOCIALS.map(linkBtn).join("")}</div>
    </header>

    <section class="cols two" id="about">
      <article class="glass section reveal">
        <h2>📚 Education</h2>
        <ul class="list-card">
          ${EDUCATION.map((e) => `<li><strong>${esc(e.title)}</strong><br/>${esc(e.meta)}</li>`).join("")}
        </ul>
      </article>
      <article class="glass section reveal">
        <h2>🎯 Core Expertise</h2>
        <div class="chips">${EXPERTISE.map(chip).join("")}</div>
      </article>
    </section>

    <section class="glass section reveal" id="skills">
      <h2>🛠️ Technical Skills</h2>
      <div class="skill-grid">
        ${SKILLS.map((g) => `
          <article class="skill-card">
            <h3>${esc(g.title)}</h3>
            <div class="chips">${g.items.map(chip).join("")}</div>
          </article>`).join("")}
      </div>
    </section>

    <section class="glass section reveal" id="projects">
      <h2>💼 Featured Projects</h2>
      <div class="filters" role="tablist" aria-label="Filter projects by category">
        ${projectTags.map((t, i) => `<button class="filter${i === 0 ? " is-active" : ""}" data-filter="${esc(t)}">${esc(t)}</button>`).join("")}
      </div>
      <div class="projects">
        ${PROJECTS.map((p) => `
          <article class="project" data-tags="${esc(p.tags.join(","))}">
            <div class="project__head">
              <h3>${esc(p.name)}</h3>
              <span class="project__year">${esc(p.year)}</span>
            </div>
            <p class="project__stack">${esc(p.stack)}</p>
            <ul>${p.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>
            <div class="project__tags">${p.tags.map(chip).join("")}</div>
          </article>`).join("")}
      </div>
    </section>

    <section class="cols two" id="research">
      <article class="glass section reveal">
        <h2>🔬 Research & Publications</h2>
        <ul class="list-card">
          ${RESEARCH.map((r) => `<li><strong>${esc(r.title)}</strong><br/>${esc(r.meta)}</li>`).join("")}
        </ul>
      </article>
      <article class="glass section reveal">
        <h2>🏅 Achievements & Awards</h2>
        <ul class="list-card ach">${ACHIEVEMENTS.map((a) => `<li>${a}</li>`).join("")}</ul>
      </article>
    </section>

    <section class="glass section reveal contact" id="contact">
      <h2>🤝 Let's Build Something</h2>
      <p>Open to AI/ML engineering roles, research collaborations, and ambitious product work. The fastest way to reach me is email.</p>
      <div class="links">${SOCIALS.map(linkBtn).join("")}</div>
    </section>

    <footer>&copy; ${new Date().getFullYear()} ${esc(NAME)} · Built with TypeScript, modern CSS & zero frameworks · Press <kbd>⌘K</kbd> to explore</footer>
  </main>

  <button class="icon-btn" id="to-top" aria-label="Back to top" title="Back to top">↑</button>

  <div class="cmdk" id="cmdk" role="dialog" aria-modal="true" aria-label="Command palette">
    <div class="cmdk__panel">
      <input class="cmdk__input" id="cmdk-input" type="text" placeholder="Search sections, links, actions…" autocomplete="off" aria-label="Search" />
      <div class="cmdk__list" id="cmdk-list"></div>
    </div>
  </div>

  <div id="toast" role="status" aria-live="polite"></div>
  `;
}

/* ----------------------------- Features ----------------------------- */

/** No-flash theme: read stored / system preference, allow toggle with View Transitions. */
function initTheme(): void {
  const root = document.documentElement;
  const btn = document.getElementById("theme-toggle");
  const apply = (theme: "light" | "dark") => {
    root.setAttribute("data-theme", theme);
    if (btn) btn.textContent = theme === "dark" ? "🌙" : "☀️";
    localStorage.setItem("theme", theme);
  };
  const stored = localStorage.getItem("theme") as "light" | "dark" | null;
  const system = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  apply(stored ?? system);

  btn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    const swap = () => apply(next);
    const doc = document as Document & { startViewTransition?: (cb: () => void) => void };
    if (typeof doc.startViewTransition === "function") doc.startViewTransition(swap);
    else swap();
  });
}

/** Typewriter effect cycling through roles. */
function initTyped(): void {
  const el = document.querySelector<HTMLElement>(".role .typed");
  if (!el) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.textContent = ROLES[0];
    return;
  }
  let role = 0, char = 0, deleting = false;
  const tick = () => {
    const current = ROLES[role];
    el.textContent = current.slice(0, char);
    if (!deleting && char < current.length) char++;
    else if (deleting && char > 0) char--;
    else if (!deleting) { deleting = true; setTimeout(tick, 1600); return; }
    else { deleting = false; role = (role + 1) % ROLES.length; }
    setTimeout(tick, deleting ? 45 : 85);
  };
  tick();
}

/** Animated count-up for KPIs when they scroll into view. */
function initCounters(): void {
  const els = document.querySelectorAll<HTMLElement>("[data-count]");
  const run = (el: HTMLElement) => {
    const target = parseFloat(el.dataset.count || "0");
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const prefix = el.dataset.prefix || "", suffix = el.dataset.suffix || "";
    const dur = 1400, start = performance.now();
    const step = (now: number) => {
      const t = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = prefix + (target * eased).toFixed(decimals) + suffix;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach((e) => { if (e.isIntersecting) { run(e.target as HTMLElement); obs.unobserve(e.target); } });
  }, { threshold: 0.5 });
  els.forEach((el) => io.observe(el));
}

/** Reveal-on-scroll for .reveal elements. */
function initReveal(): void {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}

/** Scroll progress bar + back-to-top visibility. */
function initScrollUI(): void {
  const bar = document.getElementById("progress");
  const top = document.getElementById("to-top");
  const onScroll = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
    if (bar) bar.style.width = pct + "%";
    top?.classList.toggle("is-shown", h.scrollTop > 600);
  };
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  top?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/** Scrollspy: highlight the nav link for the section in view. */
function initSpy(): void {
  const links = new Map<string, Element>();
  document.querySelectorAll("[data-spy]").forEach((l) => links.set(l.getAttribute("data-spy")!, l));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((l) => l.classList.remove("is-active"));
        links.get(e.target.id)?.classList.add("is-active");
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  SECTIONS.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
}

/** Project filtering by tag. */
function initFilters(): void {
  const filters = document.querySelectorAll<HTMLButtonElement>(".filter");
  const projects = document.querySelectorAll<HTMLElement>(".project");
  filters.forEach((btn) => btn.addEventListener("click", () => {
    filters.forEach((f) => f.classList.remove("is-active"));
    btn.classList.add("is-active");
    const f = btn.dataset.filter;
    projects.forEach((p) => {
      const tags = (p.dataset.tags || "").split(",");
      p.classList.toggle("is-hidden", f !== "All" && !tags.includes(f!));
    });
  }));
}

/** Pointer-following spotlight + subtle 3D tilt on project cards. */
function initTilt(): void {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  document.querySelectorAll<HTMLElement>(".project").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      const rx = ((y / r.height) - 0.5) * -5;
      const ry = ((x / r.width) - 0.5) * 5;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
}

/** Command palette (⌘K / Ctrl+K) with fuzzy search + keyboard nav. */
function initCommandPalette(): void {
  interface Cmd { icon: string; label: string; hint: string; run: () => void; }
  const cmds: Cmd[] = [
    ...SECTIONS.map((s) => ({
      icon: "🧭", label: `Go to ${s.label}`, hint: "Section",
      run: () => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" }),
    })),
    ...SOCIALS.map((l) => ({
      icon: l.icon, label: l.label, hint: "Link",
      run: () => window.open(l.href, l.href.startsWith("http") ? "_blank" : "_self"),
    })),
    { icon: "🎨", label: "Toggle theme", hint: "Action", run: () => document.getElementById("theme-toggle")?.click() },
    { icon: "🔗", label: "Copy page link", hint: "Action", run: () => { navigator.clipboard?.writeText(location.href); toast("Link copied to clipboard"); } },
    { icon: "⬆️", label: "Back to top", hint: "Action", run: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
  ];

  const modal = document.getElementById("cmdk")!;
  const input = document.getElementById("cmdk-input") as HTMLInputElement;
  const list = document.getElementById("cmdk-list")!;
  let active = 0, filtered: Cmd[] = cmds;

  const score = (label: string, q: string): boolean => {
    let i = 0; const l = label.toLowerCase();
    for (const c of q.toLowerCase()) { i = l.indexOf(c, i); if (i === -1) return false; i++; }
    return true;
  };

  const draw = () => {
    list.innerHTML = filtered.length
      ? filtered.map((c, i) => `<div class="cmdk__item${i === active ? " is-active" : ""}" data-i="${i}"><span class="ico">${c.icon}</span>${esc(c.label)}<small>${c.hint}</small></div>`).join("")
      : `<div class="cmdk__empty">No results</div>`;
    list.querySelectorAll<HTMLElement>(".cmdk__item").forEach((el) => {
      el.addEventListener("click", () => { filtered[parseInt(el.dataset.i!, 10)].run(); close(); });
    });
  };

  const open = () => { modal.classList.add("is-open"); input.value = ""; filtered = cmds; active = 0; draw(); setTimeout(() => input.focus(), 30); };
  const close = () => modal.classList.remove("is-open");
  const isOpen = () => modal.classList.contains("is-open");

  input.addEventListener("input", () => {
    const q = input.value.trim();
    filtered = q ? cmds.filter((c) => score(c.label, q)) : cmds;
    active = 0; draw();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); isOpen() ? close() : open(); return; }
    if (!isOpen()) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowDown") { e.preventDefault(); active = Math.min(active + 1, filtered.length - 1); draw(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); active = Math.max(active - 1, 0); draw(); }
    else if (e.key === "Enter") { e.preventDefault(); filtered[active]?.run(); close(); }
  });

  document.getElementById("open-cmdk")?.addEventListener("click", open);
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
}

let toastTimer: number | undefined;
function toast(msg: string): void {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-shown");
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove("is-shown"), 2200);
}

/** Lightweight animated constellation canvas. */
function initCanvas(): void {
  const canvas = document.getElementById("bg-canvas") as HTMLCanvasElement | null;
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  interface P { x: number; y: number; vx: number; vy: number; }
  let pts: P[] = [];

  const resize = () => {
    w = canvas.width = innerWidth * dpr;
    h = canvas.height = innerHeight * dpr;
    canvas.style.width = innerWidth + "px";
    canvas.style.height = innerHeight + "px";
    const count = Math.min(90, Math.floor((innerWidth * innerHeight) / 16000));
    pts = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25 * dpr, vy: (Math.random() - 0.5) * 0.25 * dpr,
    }));
  };

  const color = () => (document.documentElement.getAttribute("data-theme") === "light" ? "120, 100, 255" : "139, 180, 255");

  const frame = () => {
    ctx.clearRect(0, 0, w, h);
    const c = color();
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.4 * dpr, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${c}, 0.6)`;
      ctx.fill();
    }
    const maxD = 130 * dpr;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
        const d = Math.hypot(dx, dy);
        if (d < maxD) {
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.strokeStyle = `rgba(${c}, ${0.18 * (1 - d / maxD)})`;
          ctx.lineWidth = dpr;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(frame);
  };

  resize();
  addEventListener("resize", resize, { passive: true });
  requestAnimationFrame(frame);
}

/** Register a service worker for offline / installable PWA. */
function initPWA(): void {
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
  }
}

/* ----------------------------- Mount ----------------------------- */
export function mountPortfolio(target?: HTMLElement | null): void {
  if (typeof document === "undefined") return;
  const root = target ?? document.getElementById("root") ?? document.body;
  if (!root) return;

  root.innerHTML = template();

  initTheme();
  initTyped();
  initCounters();
  initReveal();
  initScrollUI();
  initSpy();
  initFilters();
  initTilt();
  initCommandPalette();
  initCanvas();
  initPWA();
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => mountPortfolio());
  } else {
    mountPortfolio();
  }
}
