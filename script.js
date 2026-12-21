console.log("Portfolio JavaScript is working!");
const menuBtn = document.querySelector("#menu-btn");
const navMenu = document.querySelector("#nav-menu");
menuBtn.addEventListener("click", function () {
    navMenu.classList.toggle("open");

    const isOpen = navMenu.classList.contains("open");
    menuBtn.setAttribute("aria-expanded", isOpen);
});
const navLinks = document.querySelectorAll("#nav-menu a");
navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
    });
});
const projects = [
    {
        title: "TraceGuard",
        description: "Personal Data Footprint Tracker.",
        tags: ["JavaScript"]
    },
    {
        title: "Blood Donor Finder",
        description: "A website to find blood donors.",
        tags: ["HTML/CSS"]
    },
    {
        title: "Hotel Management System",
        description: "A system to manage hotel activities.",
        tags: ["HTML/CSS"]
    }
];
function renderProjects(projectList) {
    const container = document.querySelector("#project-container");
    container.innerHTML = "";
    projectList.forEach(function (project) {
        const card = document.createElement("div");
        card.className = "project-card";
        card.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
        `;
        container.appendChild(card);
    });
}
const filterButtons = document.querySelectorAll(".filter-btn");
filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const selectedFilter = button.getAttribute("data-filter");
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });
        button.classList.add("active");
        if (selectedFilter === "All") {
            renderProjects(projects);
        } else {
            const filteredProjects = projects.filter(function (project) {
                return project.tags.includes(selectedFilter);
            });
            renderProjects(filteredProjects);
        }
    });
});
async function loadRepos() {
    const container = document.querySelector("#repo-container");
    try {
        const response = await fetch(
            "https://api.github.com/users/Meenakshi-123593/repos"
        );
        if (!response.ok) {
            throw new Error("Unable to load repositories.");
        }
        const repos = await response.json();
        repos.sort(
            (a, b) => b.stargazers_count - a.stargazers_count
        );
        container.innerHTML = "";
        repos.slice(0, 10).forEach(function (repo) {
            const card = document.createElement("div");
            card.className = "repo-card";
            card.innerHTML = `
                <h3>${repo.name}</h3>
                <p>${repo.description || "No description yet"}</p>
                <p>Language: ${repo.language || "Not specified"}</p>
                <p>⭐ Stars: ${repo.stargazers_count}</p>
                <a href="${repo.html_url}" target="_blank"
                   rel="noopener noreferrer">
                    View Repository
                </a>
            `;
            container.appendChild(card);
        });

    } catch (error) {
        container.innerHTML =
            "<p>Unable to load repositories. Please try again later.</p>";
    }
}
loadRepos();
const themeToggle = document.querySelector("#theme-toggle");
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️ Light Mode";
}
themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙 Dark Mode";
    }
});