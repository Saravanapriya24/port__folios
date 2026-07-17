// ==============================
// DARK / LIGHT MODE
// ==============================

const themeBtn = document.getElementById("theme-btn");

if (themeBtn) {

    // Load saved theme
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {

            localStorage.setItem("theme", "dark");

            themeBtn.innerHTML =
                '<i class="fa-solid fa-sun"></i>';

        } else {

            localStorage.setItem("theme", "light");

            themeBtn.innerHTML =
                '<i class="fa-solid fa-moon"></i>';
        }

    });

}



// ==============================
// MOBILE MENU
// ==============================

const menuToggle = document.getElementById("menu-toggle");
const mobileNav = document.getElementById("nav-links");

if(menuToggle && mobileNav){

    menuToggle.addEventListener("click",()=>{

        mobileNav.classList.toggle("active");

    });

}



// ==============================
// TYPING EFFECT
// ==============================

const role = document.querySelector(".hero h2");

if(role){

const words=[
"Software Test Engineer",
"Manual Tester",
"Automation Tester",
"Selenium Tester",
"Java Developer"
];

let wordIndex=0;
let charIndex=0;
let deleting=false;

function typeEffect(){

const currentWord=words[wordIndex];

if(!deleting){

role.textContent=currentWord.substring(0,charIndex);

charIndex++;

if(charIndex>currentWord.length){

deleting=true;

setTimeout(typeEffect,1500);

return;

}

}else{

role.textContent=currentWord.substring(0,charIndex);

charIndex--;

if(charIndex<0){

deleting=false;

wordIndex++;

if(wordIndex>=words.length){

wordIndex=0;

}

}

}

setTimeout(typeEffect,deleting?60:120);

}

typeEffect();

}



// ==============================
// SCROLL TO TOP
// ==============================

const topBtn=document.createElement("button");

topBtn.id="topBtn";

topBtn.innerHTML='<i class="fa-solid fa-arrow-up"></i>';

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

topBtn.style.display=window.scrollY>300?"block":"none";

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};



// ==============================
// ACTIVE NAVBAR
// ==============================

const sections=document.querySelectorAll("section");

const navItems=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-120;

if(window.scrollY>=top){

current=section.id;

}

});

navItems.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});



// ==============================
// FADE ANIMATION
// ==============================

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll(".card,.project,.timeline-item,.contact").forEach(el=>{

el.classList.add("hidden-item");

observer.observe(el);

});



// ==============================
// HEADER SHADOW
// ==============================

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>50){

header.style.boxShadow="0 8px 25px rgba(0,0,0,.15)";

}else{

header.style.boxShadow="0 5px 20px rgba(0,0,0,.08)";

}

});



// ==============================
// SMOOTH SCROLL
// ==============================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({

behavior:"smooth"

});

});

});



// ==============================
// EMAILJS
// ==============================

emailjs.init({
publicKey:"234k8GVQAHqnBe2cP"
});

const contactForm=document.getElementById("contact-form");
const status=document.getElementById("status");

if(contactForm){

contactForm.addEventListener("submit",function(e){

e.preventDefault();

emailjs.sendForm(
"service_wn83cat",
"template_tzq5noq",
this
)

.then(()=>{

status.textContent="✅ Message Sent Successfully";
status.style.color="green";

contactForm.reset();

})

.catch(()=>{

status.textContent="❌ Failed to send message";
status.style.color="red";

});

});

}

console.log("Portfolio Loaded");