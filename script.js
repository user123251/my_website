// ===============================
// Smooth Scroll
// ===============================

document.querySelectorAll('nav a').forEach(link => {

    link.addEventListener('click', function(e){

        e.preventDefault();

        const id = this.getAttribute('href');

        document.querySelector(id).scrollIntoView({

            behavior:'smooth'

        });

    });

});


// ===============================
// Navbar Background on Scroll
// ===============================

const navbar = document.querySelector("nav");

window.addEventListener("scroll",()=>{

    if(window.scrollY>50){

        navbar.style.background="rgba(5,8,22,.95)";
        navbar.style.boxShadow="0 5px 20px rgba(0,0,0,.4)";

    }

    else{

        navbar.style.background="rgba(255,255,255,.05)";
        navbar.style.boxShadow="none";

    }

});


// ===============================
// Active Navigation
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop-120;

        if(window.scrollY>=sectionTop){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});


// ===============================
// Typing Animation
// ===============================

// Add this element in HTML:
//
// <span id="typing"></span>

const words = [

    "AI & ML Student",
    "Flutter Developer",
    "Python Programmer",
    "Future Software Engineer"

];

let wordIndex = 0;
let letterIndex = 0;
let currentWord = "";
let isDeleting = false;

const typing = document.getElementById("typing");

function type(){

    if(!typing) return;

    currentWord = words[wordIndex];

    if(isDeleting){

        typing.textContent=currentWord.substring(0,letterIndex--);

    }

    else{

        typing.textContent=currentWord.substring(0,letterIndex++);

    }

    let speed=120;

    if(isDeleting){

        speed=70;

    }

    if(!isDeleting && letterIndex===currentWord.length+1){

        isDeleting=true;

        speed=1500;

    }

    if(isDeleting && letterIndex===0){

        isDeleting=false;

        wordIndex++;

        if(wordIndex===words.length){

            wordIndex=0;

        }

    }

    setTimeout(type,speed);

}

type();


// ===============================
// Scroll Reveal Animation
// ===============================

const reveals = document.querySelectorAll(".card,.skill,.project");

function reveal(){

    reveals.forEach(item=>{

        const windowHeight = window.innerHeight;

        const top = item.getBoundingClientRect().top;

        if(top < windowHeight-120){

            item.style.opacity="1";
            item.style.transform="translateY(0)";

        }

    });

}

reveals.forEach(item=>{

    item.style.opacity="0";
    item.style.transform="translateY(40px)";
    item.style.transition=".8s";

});

window.addEventListener("scroll",reveal);

reveal();


// ===============================
// Back To Top Button
// ===============================

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.style.position="fixed";
topBtn.style.right="20px";
topBtn.style.bottom="20px";
topBtn.style.width="50px";
topBtn.style.height="50px";
topBtn.style.border="none";
topBtn.style.borderRadius="50%";
topBtn.style.background="#00d9ff";
topBtn.style.color="black";
topBtn.style.fontSize="22px";
topBtn.style.cursor="pointer";
topBtn.style.display="none";
topBtn.style.zIndex="1000";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};


// ===============================
// Skill Bar Animation
// ===============================

// HTML Example:
//
// <div class="progress">
//      <div class="progress-bar" data-width="90%"></div>
// </div>

const bars=document.querySelectorAll(".progress-bar");

function animateBars(){

    bars.forEach(bar=>{

        const width=bar.getAttribute("data-width");

        const top=bar.getBoundingClientRect().top;

        if(top<window.innerHeight-100){

            bar.style.width=width;

        }

    });

}

window.addEventListener("scroll",animateBars);

animateBars();


// ===============================
// Console Message
// ===============================

console.log("%cWelcome to Devi Priya's Portfolio 🚀",
"color:#00d9ff;font-size:20px;font-weight:bold;");