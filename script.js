/*MOBILE MENU*/

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click",()=>{
menuToggle.classList.toggle("active");
navLinks.classList.toggle("active");
});
/* Close after clicking */
document.querySelectorAll(".nav-links a").forEach(link=>{
link.addEventListener("click",()=>{
menuToggle.classList.remove("active");
navLinks.classList.remove("active");
});
});


new Typed("#typing",{
strings:[
"Full Stack Developer",
"MERN Developer",
"AI Enthusiast",
"Cyber Security Learner"
],
typeSpeed:80,
backSpeed:40,
loop:true
});

window.addEventListener("scroll",()=>{
const nav=document.querySelector("nav");
nav.classList.toggle("scrolled",window.scrollY>50);
});

/* EDUCATION SECTION */
const educationItems = document.querySelectorAll(".education-item");
const timeline = document.querySelector(".timeline");

// Scroll Reveal Animation
const educationObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show-education");
        }
    });
}, {
    threshold: 0.2
});
educationItems.forEach((item) => {
    educationObserver.observe(item);
});

// Timeline Animation
window.addEventListener("scroll", () => {
    const educationSection = document.querySelector(".education");
    if (!educationSection) return;
    const rect = educationSection.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const progress = Math.min(
        Math.max((windowHeight - rect.top) / (rect.height), 0),1
    );
    timeline.style.height = progress * 100 + "%";
});

// 3D Card Hover
educationItems.forEach((item) => {
    const card = item.querySelector(".education-card");
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateX = ((rect.height / 2 - y) / rect.height) * 8;
        const rotateY = ((x - rect.width / 2) / rect.width) * 8;
        card.style.transform = `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-8px)
        `;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    });
});
// Logo Hover Animation
const logos = document.querySelectorAll(".edu-logo");
logos.forEach((logo) => {
    logo.addEventListener("mouseenter", () => {
        logo.style.transform = "scale(1.12) rotate(8deg)";
    });
    logo.addEventListener("mouseleave", () => {
        logo.style.transform = "scale(1) rotate(0deg)";
    });
});

/* SKILLS SECTION */

const skillCards = document.querySelectorAll(".skill-card");
// Scroll Reveal Animation
const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show-skill");
        }
    });
}, {
    threshold: 0.2
});
skillCards.forEach((card) => {
    skillsObserver.observe(card);
});

// 3D Tilt Effect
skillCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateX = ((rect.height / 2 - y) / rect.height) * 8;
        const rotateY = ((x - rect.width / 2) / rect.width) * 8;
        card.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-10px) `;
    });
    card.addEventListener("mouseleave", () => {
        card.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    });
});

// Ripple Effect

skillCards.forEach((card) => {
    card.addEventListener("click", function(e){
        const ripple = document.createElement("span");
        ripple.classList.add("ripple");
        const rect = card.getBoundingClientRect();
        ripple.style.left = (e.clientX - rect.left) + "px";
        ripple.style.top = (e.clientY - rect.top) + "px";
        this.appendChild(ripple);
        setTimeout(() => {
            ripple.remove();
        },600);
    });
});
// Floating Icon Animation

skillCards.forEach((card,index)=>{
    const icon = card.querySelector("img");
    icon.style.animation =
    `floatIcon 3s ease-in-out ${index*0.15}s infinite`;
});

/*PROJECT SECTION*/

const projectCards = document.querySelectorAll(".project-card");
/* Scroll Reveal*/
const projectObserver = new IntersectionObserver((entries)=>{
    entries.forEach((entry,index)=>{
        if(entry.isIntersecting){
            setTimeout(()=>{
                entry.target.classList.add("show-project");
            },index*180);
        }
    });
},{
    threshold:0.25
});
projectCards.forEach(card=>{
    projectObserver.observe(card);
});

/*3D Tilt Effect*/
projectCards.forEach(card=>{
    card.addEventListener("mousemove",(e)=>{
        const rect=card.getBoundingClientRect();
        const x=e.clientX-rect.left;
        const y=e.clientY-rect.top;
        const rotateX=((rect.height/2-y)/rect.height)*10;
        const rotateY=((x-rect.width/2)/rect.width)*10;
        card.style.transform=`
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-12px)
        `;
    });

    card.addEventListener("mouseleave",()=>{
        card.style.transform=
        "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    });
});

/*Image Parallax*/

projectCards.forEach(card=>{
    const image=card.querySelector(".project-image img");
    card.addEventListener("mousemove",(e)=>{
        const rect=card.getBoundingClientRect();
        const x=(e.clientX-rect.left)/rect.width-0.5;
        const y=(e.clientY-rect.top)/rect.height-0.5;
        image.style.transform=
        `scale(1.08) translate(${x*15}px,${y*15}px)`;
    });
    card.addEventListener("mouseleave",()=>{
        image.style.transform="scale(1)";
    });
});
/*Mouse Glow Effect*/

projectCards.forEach(card=>{
    card.addEventListener("mousemove",(e)=>{
        const rect=card.getBoundingClientRect();
        const x=e.clientX-rect.left;
        const y=e.clientY-rect.top;
        card.style.setProperty("--x",x+"px");
        card.style.setProperty("--y",y+"px");
    });
});

/* Tech Badge Animation*/
const techBadges=document.querySelectorAll(".tech-stack span");
techBadges.forEach((badge,index)=>{
    badge.style.animation=
    `floatBadge 3s ease-in-out ${index*0.12}s infinite`;
});

// Replace with your EmailJS credentials
const PUBLIC_KEY = "YOUR_PUBLIC_KEY";
const SERVICE_ID = "YOUR_SERVICE_ID";
const TEMPLATE_ID = "YOUR_TEMPLATE_ID";
emailjs.init(PUBLIC_KEY);
const form = document.getElementById("contact-form");
const button = document.querySelector(".send-btn");
form.addEventListener("submit", function(e){
e.preventDefault();
button.innerHTML = "Sending...";
button.disabled = true;
emailjs.sendForm(
SERVICE_ID,
TEMPLATE_ID,
this
)
.then(function(){
button.innerHTML="Message Sent ✅";
button.style.background="#22c55e";
form.reset();
setTimeout(()=>{
button.innerHTML="Send Message";
button.disabled=false;
button.style.background="#00E5FF";
},2500);
})
.catch(function(error){
console.log(error);
button.innerHTML="Failed ❌";
button.style.background="#ef4444";
setTimeout(()=>{
button.innerHTML="Send Message";
button.disabled=false;
button.style.background="#00E5FF";
},2500);
});
});