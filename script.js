/*==========================================
  MOBILE MENU
==========================================*/

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
});

/*==========================================
  CLOSE MENU WHEN LINK IS CLICKED
==========================================*/

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuBtn.innerHTML =
        '<i class="fa-solid fa-bars"></i>';

    });

});

/*==========================================
  SMOOTH SCROLL
==========================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
        .scrollIntoView({

            behavior:"smooth"

        });

    });

});

/*==========================================
  ACTIVE NAVIGATION
==========================================*/

const sections = document.querySelectorAll("section");
const navigationLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if(window.pageYOffset >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navigationLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")=="#"+current){

            link.classList.add("active");

        }

    });

});

/*==========================================
  SCROLL REVEAL
==========================================*/

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{threshold:0.15});

document.querySelectorAll("section").forEach(section=>{

    section.classList.add("hidden");

    observer.observe(section);

});

/*==========================================
  BACK TO TOP BUTTON
==========================================*/

const topButton = document.createElement("button");

topButton.id="topButton";

topButton.innerHTML='<i class="fa-solid fa-arrow-up"></i>';

document.body.appendChild(topButton);

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        topButton.style.display="block";

    }

    else{

        topButton.style.display="none";

    }

});

topButton.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

/*==========================================
  GALLERY LIGHTBOX
==========================================*/

const galleryImages = document.querySelectorAll(".gallery-grid img");

const lightbox = document.querySelector(".lightbox");

const lightboxImg = document.querySelector(".lightbox-img");

const closeBtn = document.querySelector(".close");

galleryImages.forEach(image=>{

    image.addEventListener("click",()=>{

        lightbox.style.display="flex";

        lightboxImg.src=image.src;

    });

});

closeBtn.addEventListener("click",()=>{

    lightbox.style.display="none";

});

lightbox.addEventListener("click",(e)=>{

    if(e.target===lightbox){

        lightbox.style.display="none";

    }

});

/*==========================================
  HERO IMAGE ANIMATION
==========================================*/

const heroImage = document.querySelector(".image-box");

window.addEventListener("scroll",()=>{

    const scroll = window.scrollY;

    heroImage.style.transform =
    `translateY(${scroll*0.08}px)`;

});



/*==========================================
  TYPEWRITER EFFECT
==========================================*/

const typing =
document.querySelector(".typing");

const text =
"Bachelor of Science in Information Technology Student";

let index = 0;

typing.innerHTML = "";

function typeText(){

    if(index < text.length){

        typing.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeText,40);

    }

}

window.addEventListener("load",typeText);

/*==========================================
  NAVBAR SHADOW
==========================================*/

const header =
document.querySelector(".header");

window.addEventListener("scroll",()=>{

    if(window.scrollY>50){

        header.style.boxShadow =
        "0 10px 30px rgba(0,0,0,.12)";

    }

    else{

        header.style.boxShadow =
        "0 5px 15px rgba(0,0,0,.06)";

    }

});

/*==========================================
  FADE PROJECT CARDS
==========================================*/

const cards =
document.querySelectorAll(".project-card, .certificate-card, .info-card");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform =
        "translateY(-12px) scale(1.02)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform =
        "translateY(0) scale(1)";

    });

});