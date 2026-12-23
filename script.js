console.log("Portfolio JavaScript is working!");
const menuBtn = document.querySelector("#menu-btn");
const navMenu = document.querySelector("#nav-menu");
const sections = document.querySelectorAll(".page-section");
const navLinks = document.querySelectorAll("#nav-menu a");
function showSection(sectionId) {
    sections.forEach(function (section) {
        section.hidden = section.id !== sectionId;
    });
    navLinks.forEach(function (link) {
        if (link.getAttribute("href") === "#" + sectionId) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
    navMenu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    window.scrollTo(0, 0);
}
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
        const sectionId = link.getAttribute("href").substring(1);
        if (document.getElementById(sectionId) && document.getElementById(sectionId).classList.contains("page-section")) {
            event.preventDefault();
            showSection(sectionId);
            history.replaceState(null, "", "#" + sectionId);
        }
    });
});
menuBtn.addEventListener("click", function () {
    navMenu.classList.toggle("open");
    const isOpen = navMenu.classList.contains("open");
    menuBtn.setAttribute("aria-expanded", isOpen);
});
const startingSection = window.location.hash.substring(1);
if (document.getElementById(startingSection)?.classList.contains("page-section")) {
    showSection(startingSection);
} else {
    showSection("home");
}
// Projects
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
renderProjects(projects);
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
        const response = await fetch("https://api.github.com/users/Meenakshi-123593/repos");
        if (!response.ok) {
            throw new Error("Unable to load repositories.");
        }
        const repos = await response.json();
        repos.sort((a, b) => b.stargazers_count - a.stargazers_count);
        container.innerHTML = "";
        repos.slice(0, 10).forEach(function (repo) {
            const card = document.createElement("div");
            card.className = "repo-card";
            card.innerHTML = `
                <h3>${repo.name}</h3>
                <p>${repo.description || "No description yet"}</p>
                <p>Language: ${repo.language || "Not specified"}</p>
                <p>⭐ Stars: ${repo.stargazers_count}</p>
                <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">View Repository</a>
            `;
            container.appendChild(card);
        });
        if (repos.length === 0) {
            container.innerHTML = "<p>No public repositories found.</p>";
        }
    } catch (error) {
        container.innerHTML = "<p>Unable to load repositories. Please try again later.</p>";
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
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const formStatus = document.querySelector("#form-status");
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    let isValid = true;
    document.querySelector("#name-error").textContent = "";
    document.querySelector("#email-error").textContent = "";
    document.querySelector("#message-error").textContent = "";
    formStatus.textContent = "";
    if (name === "") {
        document.querySelector("#name-error").textContent = "Please enter your name.";
        isValid = false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        document.querySelector("#email-error").textContent = "Please enter your email.";
        isValid = false;
    } else if (!emailPattern.test(email)) {
        document.querySelector("#email-error").textContent = "Please enter a valid email address.";
        isValid = false;
    }
    if (message === "") {
        document.querySelector("#message-error").textContent = "Please enter your message.";
        isValid = false;
    } else if (message.length < 20) {
        document.querySelector("#message-error").textContent = "Message must be at least 20 characters.";
        isValid = false;
    }
    if (isValid) {
        formStatus.textContent = "Thank you! Your message has been submitted successfully.";
        formStatus.style.color = "green";
        contactForm.reset();
    } else {
        formStatus.textContent = "Please correct the errors above.";
        formStatus.style.color = "#b00020";
    }
});
