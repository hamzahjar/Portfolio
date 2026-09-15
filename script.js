/* =========================================================
   For every new project, add one of these only:

   title    : project name
   year     : date range shown on the right of the card
   badges   : [{ text, kind }] — kind is "", "award", or "wip". Leave as [] if no badge
   summary  : the one-liner on the card
   about    : the paragraph at the top of the popup
   built    : bullet list of what you actually did, "x", "y", "z", ...
   stack    : { "Row label": ["Thing", "Thing", ...] } — the full breakdown inside the popup
   chips    : short tech list shown on the card itself (most important and used stuff)
   links    : [{ label, url }]
   ========================================================= */

const projects = [
  {
    title: "Replay",
    year: "Jul 2026 — Aug 2026",
    badges: [],
    summary:
      "A local-first manager for AI conversations. A web app, an API, a Postgres database, and a Chrome extension that saves, organizes, and searches everything you've talked to an AI about.",
    about:
      "Conversations with AI tools live inside whichever site you had them on, and they're painful to search or keep. Replay pulls them into one place you control. The Chrome extension detects a conversation while you're in it, the backend stores it, and the web app lets you search, favourite, and browse everything you've saved. Your data stays local to your own instance rather than going to a third party.",
    built: [
      "Architected the whole system as three connected parts: a React and TypeScript web app, a FastAPI backend, and a Manifest V3 Chrome extension",
      "Designed the relational data layer with SQLAlchemy models and Alembic schema migrations",
      "Implemented account creation and authentication with JWT tokens and Argon2 password hashing, in a local-only data model",
      "Built asynchronous background importing that returns immediately and reports progress through status polling, so large exports don't block the UI",
      "Wrote a resilient export parser that handles tree traversal, Unicode cleanup, multimodal placeholders, and malformed export files",
      "Integrated the OpenAI API to auto-generate conversation titles, behind an extensible provider layer so other models can be swapped in",
      "Built a publish-subscribe store on the frontend so favourites stay in sync across views without prop drilling",
    ],
    stack: {
      Frontend: ["React 19", "TypeScript", "Vite", "CSS"],
      Backend: ["Python", "FastAPI", "Pydantic", "REST API design"],
      Database: ["PostgreSQL", "SQLAlchemy", "Alembic"],
      Extension: ["Chrome Manifest V3", "Service worker", "Content scripts", "esbuild"],
      Auth: ["JWT", "Argon2 hashing"],
      Integrations: ["OpenAI API"],
      Tooling: ["Git", "GitHub", "VS Code"],
    },
    chips: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Chrome Extension"],
    links: [{ label: "GitHub", url: "https://github.com/hamzahjar/Replay" }],
  },

  {
    title: "Flowestra",
    year: "May 2026",
    badges: [{ text: "4th of 49 teams · GDG 24-Hour Hackathon", kind: "award" }],
    summary:
      "A gamified academic planner built in 24 hours with a team of three. It reads your course deadlines out of Brightspace and turns the semester into XP quests.",
    about:
      "Built at the Google Developer Groups 24-hour hackathon with a three-person team, where it placed 4th out of 49. The idea was to make keeping up with a semester feel less like a wall of due dates. Flowestra syncs course deadlines from Brightspace and converts them into prioritized quests worth XP, so finishing your work moves a progression bar instead of just clearing a list. I worked on the backend and the data model connecting the game layer to the dashboard.",
    built: [
      "Built the FastAPI backend: SQLAlchemy models, the CRUD layer, and the dashboard API",
      "Extended the data model and API so the game layer and the quest dashboard share state correctly",
      "Implemented Brightspace syncing that turns raw course deadlines into prioritized XP quests",
      "Implemented token-based authentication and protected routes across the dashboard API",
      "Worked inside a three-person team on a 24-hour deadline, splitting the stack and integrating under time pressure",
    ],
    stack: {
      Frontend: ["React", "TypeScript", "Vite", "CSS"],
      Backend: ["Python", "FastAPI", "REST API design"],
      Database: ["SQLAlchemy", "CRUD layer"],
      Extension: ["Chrome Manifest V3"],
      Auth: ["Token-based authentication", "Protected routes"],
      Integrations: ["Brightspace course data"],
      Tooling: ["Git", "GitHub", "VS Code"],
    },
    chips: ["React", "TypeScript", "FastAPI", "SQLAlchemy"],
    links: [
      { label: "GitHub", url: "https://github.com/SkyRED119/gdghacks3" },
      { label: "Demo video", url: "https://www.youtube.com/watch?v=MNFMywtRoWg" },
    ],
  },

  {
    title: "Portfolio Website",
    year: "Aug 2026",
    badges: [],
    summary:
      "The site you're reading. A single-page portfolio written in plain HTML, CSS, and JavaScript with no frameworks and no build step.",
    about:
      "I wanted the site to be something I actually built rather than something I configured. Everything here is hand-written: no React, no bundler, no dependencies beyond a web font. Projects and skills render from one data file, so adding a project means editing an array rather than touching markup. It's hosted on GitHub Pages with a domain through Cloudflare.",
    built: [
      "Designed and built a responsive single-page portfolio in HTML, CSS, and vanilla JavaScript with no frameworks",
      "Built a data-driven rendering system where every project and skill comes from one array and expands into a full detail popup",
      "Implemented a light and dark theme driven entirely by CSS custom properties, so the whole palette changes from one block",
      "Built the resume viewer, the mobile drawer, and scrollspy navigation from scratch",
      "Kept motion deliberately minimal and respected the reduced-motion preference",
    ],
    stack: {
      Frontend: ["HTML", "CSS", "JavaScript", "Responsive design", "Vanilla JS/DOM"],
      Accessibility: ["Keyboard focus states", "ARIA dialogs", "Reduced-motion support"],
      Hosting: ["GitHub Pages", "Cloudflare DNS", "Custom domain"],
      Tooling: ["Git", "GitHub", "VS Code"],
    },
    chips: ["HTML", "CSS", "JavaScript"],
    links: [
      { label: "GitHub", url: "https://github.com/hamzahjar/Portfolio" },
      { label: "Live site", url: "https://hamzahjarrar.com" },
    ],
  },

  {
    title: "Minesweeper",
    year: "May 2025 — Jun 2025",
    badges: [],
    summary:
      "A full graphical Minesweeper in Java, with the game logic kept completely separate from the interface.",
    about:
      "A complete Minesweeper build in Java with a graphical interface. The interesting part wasn't the game, it was the structure: the board state, the mine placement, and the reveal logic live entirely apart from the UI, so the rules of the game don't know anything about how they get drawn. That separation is what made adding difficulty settings and flagging straightforward instead of messy.",
    built: [
      "Developed a graphical Minesweeper game in Java, separating game logic from the interface with an object-oriented design",
      "Built a recursive flood-fill algorithm that reveals connected empty cells in one click",
      "Implemented the mine-adjacency counting system that generates the number shown on each cell",
      "Implemented flagging, easy and hard difficulty settings, and new-game support",
    ],
    stack: {
      Language: ["Java"],
      Interface: ["Java GUI"],
      Concepts: [
        "Object-oriented programming",
        "Class design",
        "Recursion",
        "Flood-fill algorithm",
        "Separation of logic and UI",
        "State management",
      ],
      Tooling: ["Eclipse", "Git", "GitHub"],
    },
    chips: ["Java", "OOP", "Eclipse"],
    links: [{ label: "GitHub", url: "https://github.com/hamzahjar/MineSweeper" }],
  },

  {
    title: "C Systems Programming",
    year: "2025 — Present",
    badges: [
      { text: "Academic", kind: "" },
      { text: "In progress", kind: "wip" },
    ],
    summary:
      "Low-level C work: a CSV-to-binary archive system with restore, a hand-built linked list, and benchmarked sorting and searching algorithms.",
    about:
      "This is the ongoing systems side of my degree, and it's where I actually learned what memory is. No garbage collector, no safety net, and every allocation is mine to free. The work covers converting CSV records into a validated binary archive that can be restored, building a singly linked list from scratch with full teardown, and implementing sorting and searching algorithms then timing them to see how the theory holds up in practice.",
    built: [
      "Built a C system that converts CSV records into a validated binary archive, with a restore path back to the original data",
      "Implemented a singly linked list from scratch with node removal, recursive traversal, and full teardown with no leaks",
      "Implemented and benchmarked sorting and searching algorithms, timing them with clock() to compare real performance",
      "Wrote defensive error handling throughout, with a focus on memory safety and validating input before trusting it",
    ],
    stack: {
      Language: ["C"],
      Concepts: [
        "Manual memory management",
        "Pointers",
        "Structs",
        "Dynamic allocation",
        "Recursion",
        "File I/O",
        "Binary serialization",
        "Data validation",
        "Algorithm benchmarking",
      ],
      Tooling: ["clock() timing", "Git", "GitLab", "VS Code"],
    },
    chips: ["C", "Data structures", "Algorithms"],
    links: [],
  },

  {
    title: "Turn-Based Battle Game",
    year: "Jun 2024",
    badges: [{ text: "Academic", kind: "" }],
    summary:
      "A turn-based battle game in Java built around class hierarchies, character stats, and combat that resolves across turns.",
    about:
      "An early Java project and the one where object-oriented design finally clicked. Characters are classes with their own stats and behaviour, combat resolves turn by turn, and the game state has to survive across those turns intact. Building the class hierarchy properly was the whole exercise: get the inheritance right and adding a new character type costs almost nothing.",
    built: [
      "Built a turn-based Java battle game with class-based character stats and combat logic",
      "Designed the class hierarchies so shared behaviour lives in the base class and character types extend it",
      "Managed game state across turns so the battle stays consistent from start to finish",
    ],
    stack: {
      Language: ["Java"],
      Concepts: [
        "Object-oriented programming",
        "Inheritance",
        "Class hierarchies",
        "Encapsulation",
        "Game state management",
        "Turn-based logic",
      ],
      Tooling: ["Eclipse", "Git", "GitHub"],
    },
    chips: ["Java", "OOP"],
    links: [{ label: "GitHub", url: "https://github.com/hamzahjar/TurnBasedBattle" }],
  },
];

/* =========================================================
   For every new skill, add a label, icon is a devicon slug, or just 
   dont add it for what doesnt have an icon, and use invert: true for 
   whatever is black and must be inverted when swapping to dark mode.
   ========================================================= */

const skillGroups = [
  {
    title: "Programming Languages",
    items: [
      { label: "Python", icon: "python/python-original" },
      { label: "TypeScript", icon: "typescript/typescript-original" },
      { label: "JavaScript", icon: "javascript/javascript-original" },
      { label: "Java", icon: "java/java-original" },
      { label: "C", icon: "c/c-original" },
      { label: "C#", icon: "csharp/csharp-original" },
      { label: "SQL" },
      { label: "HTML", icon: "html5/html5-original" },
      { label: "CSS", icon: "css3/css3-original" },
      { label: "R", icon: "r/r-original" },
    ],
  },
  {
    title: "Frontend",
    items: [
      { label: "React 19", icon: "react/react-original" },
      { label: "Vite", icon: "vitejs/vitejs-original" },
      { label: "Responsive design" },
      { label: "Vanilla JS/DOM" },
    ],
  },
  {
    title: "Backend & Databases",
    items: [
      { label: "FastAPI", icon: "fastapi/fastapi-original" },
      { label: "PostgreSQL", icon: "postgresql/postgresql-original" },
      { label: "SQLAlchemy", icon: "sqlalchemy/sqlalchemy-original" },
      { label: "Alembic" },
      { label: "REST APIs" },
      { label: "JWT authentication" },
    ],
  },
  {
    title: "Tools & Platforms",
    items: [
      { label: "Git", icon: "git/git-original" },
      { label: "GitHub", icon: "github/github-original", invert: true },
      { label: "GitLab", icon: "gitlab/gitlab-original" },
      { label: "Node.js", icon: "nodejs/nodejs-original" },
      { label: ".NET (Windows Forms)", icon: "dot-net/dot-net-original" },
      { label: "Chrome Extensions (Manifest V3)", icon: "chrome/chrome-original" },
      { label: "VS Code", icon: "vscode/vscode-original" },
      { label: "Visual Studio", icon: "visualstudio/visualstudio-plain" },
      { label: "Eclipse", icon: "eclipse/eclipse-original" },
    ],
  },
  {
    title: "Concepts",
    items: [
      { label: "Full-Stack Development" },
      { label: "Object-Oriented Programming" },
      { label: "REST API Design" },
      { label: "Database Design" },
      { label: "Manual Memory Management" },
    ],
  },
];

/* =========================================================
   Everything below renders the two lists above.
   ========================================================= */

const ICON_BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );

const badgeHTML = (b) =>
  `<span class="badge${b.kind ? " badge-" + b.kind : ""}">${esc(b.text)}</span>`;

const linkHTML = (l) =>
  `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`;

/* ---------- projects ---------- */

function renderProjects() {
  const list = $("#project-list");
  if (!list) return;

  list.innerHTML = projects
    .map((p, i) => {
      const num = String(i + 1).padStart(2, "0");
      return `
        <li class="project">
          <button class="p-hit" type="button" data-project="${i}"
                  aria-label="Open details for ${esc(p.title)}"></button>
          <div class="p-num" aria-hidden="true">${num}</div>
          <div>
            ${p.badges.length ? `<div class="p-badges">${p.badges.map(badgeHTML).join("")}</div>` : ""}
            <div class="p-head">
              <h3 class="p-title">${esc(p.title)}</h3>
              <span class="p-year">${esc(p.year)}</span>
            </div>
            <p class="p-desc">${esc(p.summary)}</p>
            <div class="p-foot">
              <div class="chips">${p.chips.map((c) => `<span class="chip">${esc(c)}</span>`).join("")}</div>
              <div class="p-links">
                <button class="p-more" type="button" data-project="${i}">Details</button>
                ${p.links.map(linkHTML).join("")}
              </div>
            </div>
          </div>
        </li>`;
    })
    .join("");
}

function projectModalHTML(p) {
  const stackRows = Object.entries(p.stack)
    .map(
      ([label, items]) => `
      <div class="m-stack-row">
        <dt>${esc(label)}</dt>
        <dd>${items.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</dd>
      </div>`
    )
    .join("");

  return `
    ${p.badges.length ? `<div class="m-badges">${p.badges.map(badgeHTML).join("")}</div>` : ""}
    <h3 class="m-title" id="pm-title">${esc(p.title)}</h3>
    <p class="m-year">${esc(p.year)}</p>
    <p class="m-desc">${esc(p.about)}</p>

    <p class="m-h">What I built</p>
    <ul class="m-list">${p.built.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>

    <p class="m-h">Everything it uses</p>
    <dl class="m-stack">${stackRows}</dl>

    ${p.links.length ? `<div class="m-links">${p.links
      .map((l) => `<a class="btn btn-line btn-sm" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`)
      .join("")}</div>` : ""}
  `;
}

/* ---------- skills ---------- */

function renderSkills() {
  const box = $("#skill-list");
  if (!box) return;

  box.innerHTML = skillGroups
    .map(
      (g) => `
      <div class="skill-group">
        <h3>${esc(g.title)}</h3>
        <div class="skill-items">
          ${g.items
            .map(
              (s) => `<span class="skill">${
                s.icon
                  ? `<img src="${ICON_BASE}${s.icon}.svg" alt=""${s.invert ? ' class="invert-dark"' : ""} loading="lazy" onerror="this.remove()" />`
                  : ""
              }${esc(s.label)}</span>`
            )
            .join("")}
        </div>
      </div>`
    )
    .join("");
}

/* ---------- modals ---------- */

let lastFocus = null;

const FOCUSABLE = "button, a[href], iframe, input, [tabindex]:not([tabindex='-1'])";

function openModal(el) {
  lastFocus = document.activeElement;
  el.hidden = false;
  document.body.style.overflow = "hidden";
  // the scrim is a div and can't take focus — go for a real control inside the box
  const target = el.querySelector(".modal-box button, .modal-box a");
  if (target) target.focus();
}

function trapTab(e) {
  if (e.key !== "Tab") return;
  const open = $$(".modal").find((m) => !m.hidden);
  if (!open) return;

  const items = $$(FOCUSABLE, open.querySelector(".modal-box")).filter(
    (n) => n.offsetParent !== null || n.tagName === "IFRAME"
  );
  if (!items.length) return;

  const first = items[0];
  const last = items[items.length - 1];

  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

function closeModal(el) {
  el.hidden = true;
  document.body.style.overflow = "";
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

function closeAnyModal() {
  $$(".modal").forEach((m) => {
    if (!m.hidden) closeModal(m);
  });
}

function wireModals() {
  const pm = $("#project-modal");
  const rm = $("#resume-modal");

  document.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-project]");
    if (opener) {
      $("#pm-body").innerHTML = projectModalHTML(projects[+opener.dataset.project]);
      $(".modal-box", pm).scrollTop = 0;
      openModal(pm);
      return;
    }

    if (e.target.closest("[data-open-resume]")) {
      openModal(rm);
      return;
    }

    if (e.target.closest("[data-close]")) closeAnyModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAnyModal();
    trapTab(e);
  });
}

/* ---------- theme ---------- */

function wireTheme() {
  const btn = $("#theme-btn");
  const root = document.documentElement;
  const meta = $('meta[name="theme-color"]');

  const apply = (mode) => {
    root.setAttribute("data-theme", mode);
    btn.setAttribute("aria-label", mode === "dark" ? "Switch to light mode" : "Switch to dark mode");
    if (meta) meta.setAttribute("content", mode === "dark" ? "#071627" : "#ffffff");
  };

  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (_) {}
  apply(saved === "dark" ? "dark" : "light");

  btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    apply(next);
    try { localStorage.setItem("theme", next); } catch (_) {}
  });
}

/* ---------- mobile drawer ---------- */

function wireDrawer() {
  const drawer = $("#drawer");
  const scrim = $("#scrim");
  const btn = $("#menu-btn");

  const setOpen = (open) => {
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    scrim.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  btn.addEventListener("click", () => setOpen(!drawer.classList.contains("open")));
  scrim.addEventListener("click", () => setOpen(false));
  $("#drawer-x").addEventListener("click", () => setOpen(false));
  $$(".drawer-nav a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
}

/* ---------- scrollspy ---------- */

function wireScrollspy() {
  const links = $$(".nav a");
  if (!("IntersectionObserver" in window) || !links.length) return;

  const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  const seen = new Set();

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) seen.add(en.target.id);
        else seen.delete(en.target.id);
      });
      links.forEach((a) => a.classList.remove("current"));
      for (const id of byId.keys()) {
        if (seen.has(id)) { byId.get(id).classList.add("current"); break; }
      }
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );

  byId.forEach((_, id) => {
    const sec = document.getElementById(id);
    if (sec) io.observe(sec);
  });
}

/* ---------- back to top ---------- */

function wireToTop() {
  const link = document.querySelector(".to-top");
  if (!link) return;
  link.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------- go ---------- */

renderProjects();
renderSkills();
wireModals();
wireTheme();
wireDrawer();
wireScrollspy();
wireToTop();
