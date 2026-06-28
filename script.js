document.addEventListener("DOMContentLoaded", () => {
    console.log("Portfolio Loaded");
});

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector("#navbar");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("active");

});

const container = document.querySelector(".projects-container");

const next = document.querySelector(".next");

const prev = document.querySelector(".prev");

next.addEventListener("click",()=>{

    container.scrollBy({

        left:460,

        behavior:"smooth"

    });

});

prev.addEventListener("click",()=>{

    container.scrollBy({

        left:-460,

        behavior:"smooth"

    });

});


// ===========================
// MOBILE MENU
// ===========================

// const menuBtn = document.querySelector(".menu-btn");
// const navLinks = document.querySelector(".nav-links");

// if(menuBtn){

//     menuBtn.addEventListener("click",()=>{

//         navLinks.classList.toggle("active");

//     });

// }

// ===========================
// EMAIL JS
// ===========================

emailjs.init("q7D_k8e3MCepBKXRI");

const form = document.getElementById("contact-form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    emailjs.sendForm(

        "service_xxf4i0w",
        "template_ekl7i9q",
        this

    ).then(function(){

        alert("✅ Message sent successfully!");

        form.reset();

    }).catch(function(error){

        console.log(error);

        alert("❌ Failed to send message.");

    });

});