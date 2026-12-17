console.log("Week 3 portfolio script initialized");

// ===== EXISTING WEEK 2: PROJECTS DATA & FILTERING =====
const PROJECTS = [
  {
    title: "Orbit",
    description:
      "An anti-feed social web concept built around a rotatable orbital map, time-fading sparks, and quiet spaces.",
    tags: ["Frontend & UI"],
    link: "#projects",
    linkLabel: "Explore concept"
  },
  {
    title: "PoseGuard AI",
    description:
      "Real-time exam monitoring prototype combining pose estimation, object tracking, and a live risk summary view.",
    tags: ["Computer Vision"],
    link: "#projects",
    linkLabel: "View project"
  },
  {
    title: "SnapCut AI",
    description:
      "Background removal web app connecting a React interface with automated workflows and cloud media storage.",
    tags: ["Automation & Web", "Frontend & UI"],
    link: "#projects",
    linkLabel: "See workflow"
  }
];

const projectsContainer = document.querySelector("#projects-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const menuToggle = document.querySelector("#menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const navLinks = document.querySelectorAll(".nav-list a");

function renderProjects(selectedTag = "All") {
  if (!projectsContainer) return;

  const filteredProjects =
    selectedTag === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.tags.includes(selectedTag));

  if (filteredProjects.length === 0) {
    projectsContainer.innerHTML = `<p class="bio">No projects match "${selectedTag}" yet.</p>`;
    return;
  }

  projectsContainer.innerHTML = filteredProjects
    .map((project) => {
      const tagsMarkup = project.tags
        .map((tag) => `<span class="card-tag">${tag}</span>`)
        .join("");

      return `
        <article class="project-card">
          <div>
            <div class="card-tags">${tagsMarkup}</div>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
          </div>
          <a href="${project.link}" class="card-link">${project.linkLabel} &rarr;</a>
        </article>
      `;
    })
    .join("");
}

function setActiveFilter(clickedButton) {
  filterButtons.forEach((button) => {
    button.classList.toggle("is-active", button === clickedButton);
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedTag = button.dataset.filter || "All";
    setActiveFilter(button);
    renderProjects(selectedTag);
  });
});

function closeMobileMenu() {
  if (!menuToggle || !primaryNav) return;
  primaryNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
}

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// Stretch goal: auto-close mobile nav when a section link is clicked
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    closeMobileMenu();
  });
});

// ===== WEEK 3: THEME TOGGLE (localStorage) =====
const themeToggle = document.querySelector("#theme-toggle");

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  if (themeToggle) {
    themeToggle.textContent = isDark ? "☀️ Light" : "🌙 Dark";
  }
}

const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const newTheme = document.body.classList.contains("dark") ? "light" : "dark";
    localStorage.setItem("theme", newTheme);
    applyTheme(newTheme);
  });
}

// ===== WEEK 3: GITHUB API REPOS & LANGUAGE FILTER =====
const GITHUB_USERNAME = "Jayesh-naik";
const reposContainer = document.querySelector("#repos-container");
const reposStatus = document.querySelector("#repos-status");
const languageFilter = document.querySelector("#language-filter");

let allRepos = [];

function renderRepos(repos) {
  if (!reposContainer) return;

  if (repos.length === 0) {
    reposContainer.innerHTML = `<p class="repos-status">No repositories match this language filter.</p>`;
    return;
  }

  reposContainer.innerHTML = repos
    .map(
      (repo) => `
      <article class="repo-card">
        <div>
          <h3>${repo.name}</h3>
          <p>${repo.description || "No description yet."}</p>
        </div>
        <div>
          <div class="repo-meta">
            <span class="repo-lang">${repo.language || "Other"}</span>
            <span>&#9733; ${repo.stargazers_count}</span>
          </div>
          <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="card-link">
            View on GitHub &rarr;
          </a>
        </div>
      </article>
    `
    )
    .join("");
}

function populateLanguageFilter(repos) {
  if (!languageFilter) return;

  const languages = [
    ...new Set(repos.map((repo) => repo.language).filter(Boolean))
  ].sort();

  languages.forEach((lang) => {
    const option = document.createElement("option");
    option.value = lang;
    option.textContent = lang;
    languageFilter.appendChild(option);
  });

  if (languages.length > 0) {
    languageFilter.hidden = false;
  }
}

async function loadRepos() {
  if (!reposContainer || !reposStatus) return;

  reposStatus.textContent = "Loading repositories...";
  reposStatus.classList.remove("is-error");
  reposStatus.hidden = false;

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`
    );

    if (!response.ok) {
      throw new Error(`GitHub API returned status ${response.status}`);
    }

    const data = await response.json();

    // Sort by stars descending, then most recently updated
    allRepos = data
      .filter((repo) => !repo.fork)
      .sort(
        (a, b) =>
          b.stargazers_count - a.stargazers_count ||
          new Date(b.updated_at) - new Date(a.updated_at)
      );

    reposStatus.hidden = true;
    populateLanguageFilter(allRepos);
    renderRepos(allRepos);
  } catch (error) {
    console.error("Error loading GitHub repos:", error);
    reposStatus.textContent =
      "Couldn't load GitHub repositories right now. Please try again later.";
    reposStatus.classList.add("is-error");
  }
}

if (languageFilter) {
  languageFilter.addEventListener("change", (event) => {
    const selected = event.target.value;
    if (selected === "all") {
      renderRepos(allRepos);
    } else {
      renderRepos(allRepos.filter((repo) => repo.language === selected));
    }
  });
}

// Initial renders on page load
renderProjects("All");
loadRepos();