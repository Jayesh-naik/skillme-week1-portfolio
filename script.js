console.log("Week 2 portfolio script initialized");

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

// Initial render on page load
renderProjects("All");