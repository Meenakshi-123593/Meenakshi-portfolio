console.log("Portfolio JavaScript is working!");

// Mobile menu
const menuBtn = document.querySelector("#menu-btn");
const navMenu = document.querySelector("#nav-menu");

menuBtn.addEventListener("click", function () {
    navMenu.classList.toggle("open");

    const isOpen = navMenu.classList.contains("open");
    menuBtn.setAttribute("aria-expanded", isOpen);
});

// Close menu after clicking navigation links
const navLinks = document.querySelectorAll("#nav-menu a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
    });
});

// Project details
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

// Display project cards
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

// Filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {

        const selectedFilter = button.getAttribute("data-filter");

        // Highlight selected button
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Show selected projects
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