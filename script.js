const loading = document.getElementById("loading");
const main = document.getElementById("main");

const typing = document.getElementById("typing");
const startBtn = document.getElementById("startBtn");

const pages = document.querySelectorAll(".page");
const nextBtns = document.querySelectorAll(".next");

const music = document.getElementById("bgMusic");

const loveBtn = document.getElementById("loveBtn");
const heartContainer = document.getElementById("heart-container");

const text =
"Đừng vội lướt nhé...\nChỉ mất khoảng 2 phút thôi.\nNhưng Kit đã dành nhiều giờ để làm nó.";

let index = 0;
let currentPage = -1;

window.onload = () => {

    setTimeout(() => {

        loading.style.opacity = "0";

        setTimeout(() => {

            loading.style.display = "none";
            main.style.display = "block";

            typeWriter();

        },800);

    },2200);

};

function typeWriter(){

    if(index < text.length){

        if(text[index] == "\n"){

            typing.innerHTML += "<br>";

        }else{

            typing.innerHTML += text[index];

        }

        index++;

        setTimeout(typeWriter,45);

    }

}

startBtn.onclick = () => {

    music.play().catch(()=>{});

    document.querySelector(".hero").style.display = "none";

    currentPage = 0;

    showPage(currentPage);

}

function showPage(i){

    pages.forEach(page=>{

        page.classList.add("hidden");

    });

    pages[i].classList.remove("hidden");
    pages[i].classList.add("fade");

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

    if(i==2){

        animatePromise();

    }

}

nextBtns.forEach(btn=>{

    btn.onclick = ()=>{

        currentPage++;

        if(currentPage<pages.length){

            showPage(currentPage);

        }

    }

});

function animatePromise(){

    const items=document.querySelectorAll(".promise p");

    items.forEach((item,i)=>{

        setTimeout(()=>{

            item.style.opacity="1";

            item.style.transform="translateY(0)";

            item.style.transition=".7s";

        },i*700);

    });

}

loveBtn.onclick=()=>{

    for(let i=0;i<120;i++){

        setTimeout(createHeart,i*80);

    }

    loveBtn.innerHTML="Kit sẽ cố gắng mỗi ngày ❤️";

}

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="❤";

    heart.style.left=Math.random()*100+"vw";

    heart.style.top="100vh";

    heart.style.fontSize=(15+Math.random()*30)+"px";

    heart.style.animationDuration=(3+Math.random()*3)+"s";

    heartContainer.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },6000);

}