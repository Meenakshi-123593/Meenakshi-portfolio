console.log("Portfolio JavaScript is working!");
const menuBtn=document.querySelector("#menu-btn");
const navMenu=document.querySelector("#nav-menu");
const sections=document.querySelectorAll(".page-section");
const navLinks=document.querySelectorAll("#nav-menu a");
function showSection(sectionId){
sections.forEach(section=>{
section.hidden=section.id!==sectionId;
});
navLinks.forEach(link=>{
if(link.getAttribute("href")==="#"+sectionId){
link.setAttribute("aria-current","page");
}else{
link.removeAttribute("aria-current");
}
});
navMenu.classList.remove("open");
menuBtn.setAttribute("aria-expanded","false");
window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll('a[href^="#"]').forEach(link=>{
link.addEventListener("click",event=>{
const sectionId=link.getAttribute("href").substring(1);
const target=document.getElementById(sectionId);
if(target&&target.classList.contains("page-section")){
event.preventDefault();
showSection(sectionId);
history.replaceState(null,"","#"+sectionId);
}
});
});
menuBtn.addEventListener("click",()=>{
navMenu.classList.toggle("open");
menuBtn.setAttribute("aria-expanded",navMenu.classList.contains("open"));
});
const startingSection=window.location.hash.substring(1);
if(document.getElementById(startingSection)?.classList.contains("page-section")){
showSection(startingSection);
}else{
showSection("home");
}
const projects=[
{
title:"TraceGuard",
description:"A Personal Data Footprint Tracker that helps users track websites where their personal information is shared.",
tags:["JavaScript"],
link:"https://github.com/Meenakshi-123593/TraceGuard"
},
{
title:"Blood Donor Finder",
description:"A web-based project designed to help users find blood donors.",
tags:["HTML/CSS"],
link:"https://github.com/Meenakshi-123593/Blood-Donor-Finder"
},
{
title:"Hotel Management System",
description:"A project designed to manage hotel-related activities and information.",
tags:["HTML/CSS"],
link:""
}
];
function renderProjects(projectList){
const container=document.querySelector("#project-container");
container.innerHTML="";
projectList.forEach(project=>{
const card=document.createElement("div");
card.className="project-card";
const heading=document.createElement("h3");
heading.textContent=project.title;
const description=document.createElement("p");
description.textContent=project.description;
const link=document.createElement("a");
if(project.link){
link.href=project.link;
link.target="_blank";
link.rel="noopener noreferrer";
link.textContent="View Project ↗";
link.className="project-link";
}
card.appendChild(heading);
card.appendChild(description);
if(project.link){
card.appendChild(link);
}
container.appendChild(card);
});
}
renderProjects(projects);
const filterButtons=document.querySelectorAll(".filter-btn");
filterButtons.forEach(button=>{
button.addEventListener("click",()=>{
const selectedFilter=button.dataset.filter;
filterButtons.forEach(btn=>btn.classList.remove("active"));
button.classList.add("active");
if(selectedFilter==="All"){
renderProjects(projects);
}else{
renderProjects(projects.filter(project=>project.tags.includes(selectedFilter)));
}
});
});
const themeToggle=document.querySelector("#theme-toggle");
const savedTheme=localStorage.getItem("theme");
if(savedTheme==="dark"){
document.body.classList.add("dark");
themeToggle.textContent="☀️ Light Mode";
}
themeToggle.addEventListener("click",()=>{
document.body.classList.toggle("dark");
const isDark=document.body.classList.contains("dark");
localStorage.setItem("theme",isDark?"dark":"light");
themeToggle.textContent=isDark?"☀️ Light Mode":"🌙 Dark Mode";
});
const contactForm=document.querySelector("#contact-form");
const nameInput=document.querySelector("#name");
const emailInput=document.querySelector("#email");
const messageInput=document.querySelector("#message");
const formStatus=document.querySelector("#form-status");
contactForm.addEventListener("submit",event=>{
event.preventDefault();
const name=nameInput.value.trim();
const email=emailInput.value.trim();
const message=messageInput.value.trim();
let isValid=true;
document.querySelector("#name-error").textContent="";
document.querySelector("#email-error").textContent="";
document.querySelector("#message-error").textContent="";
formStatus.textContent="";
if(name===""){
document.querySelector("#name-error").textContent="Please enter your name.";
isValid=false;
}
const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if(email===""){
document.querySelector("#email-error").textContent="Please enter your email.";
isValid=false;
}else if(!emailPattern.test(email)){
document.querySelector("#email-error").textContent="Please enter a valid email address.";
isValid=false;
}
if(message===""){
document.querySelector("#message-error").textContent="Please enter your message.";
isValid=false;
}else if(message.length<20){
document.querySelector("#message-error").textContent="Message must be at least 20 characters.";
isValid=false;
}
if(isValid){
formStatus.textContent="Thank you! Your message has been submitted successfully.";
formStatus.style.color="green";
contactForm.reset();
}else{
formStatus.textContent="Please correct the errors above.";
formStatus.style.color="#b00020";
}
});
