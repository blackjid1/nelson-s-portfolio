// ===============================
// LOADER
// ===============================

window.addEventListener("load", () => {

const loader = document.getElementById("loader");

loader.style.opacity = "0";

loader.style.visibility = "hidden";

});


// ===============================
// MOBILE MENU
// ===============================

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click",()=>{

navLinks.classList.toggle("active");

});


// ===============================
// SCROLL REVEAL
// ===============================

const revealItems = document.querySelectorAll(

".card,.skill,.project-card,.timeline-item,.contact-info p"

);

function reveal(){

const trigger = window.innerHeight - 100;

revealItems.forEach(item=>{

const top = item.getBoundingClientRect().top;

if(top < trigger){

item.classList.add("show");

}

});

}

window.addEventListener("scroll",reveal);

reveal();


// ===============================
// ACTIVE NAVBAR
// ===============================

const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current = "";

sections.forEach(section=>{

const sectionTop = section.offsetTop - 150;

if(pageYOffset >= sectionTop){

current = section.getAttribute("id");

}

});

navItems.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")=="#"+current){

link.classList.add("active");

}

});

});


// ===============================
// BACK TO TOP
// ===============================

const topBtn = document.createElement("button");

topBtn.id = "backToTop";

topBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY > 500){

topBtn.classList.add("show");

}else{

topBtn.classList.remove("show");

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});


// ===============================
// PROGRESS BAR
// ===============================

const progress = document.createElement("div");

progress.id = "progressBar";

document.body.appendChild(progress);

window.addEventListener("scroll",()=>{

const totalHeight =

document.documentElement.scrollHeight -

window.innerHeight;

const progressHeight =

(window.pageYOffset / totalHeight) * 100;

progress.style.width = progressHeight + "%";

});


// ===============================
// HERO PARALLAX
// ===============================

window.addEventListener("scroll",()=>{

const hero = document.querySelector(".hero");

hero.style.backgroundPositionY =

window.scrollY * 0.5 + "px";

});


// ===============================
// CARD HOVER EFFECT
// ===============================

const cards = document.querySelectorAll(".project-card");

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect = card.getBoundingClientRect();

const x = e.clientX - rect.left;

const y = e.clientY - rect.top;

card.style.setProperty("--x",x+"px");

card.style.setProperty("--y",y+"px");

});

});


// ===============================
// SMOOTH SCROLL
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href"))

.scrollIntoView({

behavior:"smooth"

});

});

});


// ===============================
// NAVBAR SHADOW
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY > 50){

header.style.boxShadow="0 10px 30px rgba(0,0,0,.12)";

}else{

header.style.boxShadow="none";

}

});


// ===============================
// RANDOM FLOATING ANIMATION
// ===============================

setInterval(()=>{

document.querySelectorAll(".skill").forEach(skill=>{

skill.style.transform="translateY("+

(Math.random()*6-3)

+"px)";

});

},2500);