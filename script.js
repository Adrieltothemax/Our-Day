// ==============================
// PAGES
// ==============================

const pages = document.querySelectorAll(".page");

function showPage(pageNumber){

    pages.forEach(page=>page.classList.remove("active"));

    pages[pageNumber].classList.add("active");

}



// ==============================
// PAGE 1
// ==============================

const yesBtn=document.getElementById("yesBtn");
const noBtn=document.getElementById("noBtn");

yesBtn.onclick=()=>{

    showPage(1);

};



// ==============================
// NO BUTTON
// ==============================

const buttons=document.querySelector("#page1 .buttons");

let moved=false;

function moveNo(){

    if(!moved){

        noBtn.style.position="absolute";

        moved=true;

    }

    const maxX=buttons.offsetWidth-noBtn.offsetWidth;
    const maxY=160;

    const x=Math.random()*maxX;
    const y=Math.random()*maxY;

    noBtn.style.left=x+"px";
    noBtn.style.top=y+"px";

}

noBtn.addEventListener("mouseenter",moveNo);
noBtn.addEventListener("touchstart",moveNo);
noBtn.addEventListener("click",moveNo);




// ==============================
// PAGE 2
// ==============================

document.getElementById("next1").onclick=()=>{

    resetPage3();

    showPage(2);

};




// ==============================
// PAGE 3
// ==============================

const deriBtn=document.getElementById("deriBtn");
const superBtn=document.getElementById("superBtn");

const words=[
    "Deri Na",
    "Sure Ka?",
    "Aray Ko",
    "Ayaw Gad",
    "Love Liwat"
];

let index=1;
let scale=1;

function resetPage3(){

    index=1;
    scale=1;

    deriBtn.textContent="Deri Na";
    deriBtn.style.display="inline-block";
    deriBtn.style.opacity="1";
    deriBtn.style.pointerEvents="auto";
    deriBtn.style.transform="scale(1)";
    deriBtn.classList.remove("fadeOut");
    deriBtn.style.marginRight = "0";

    superBtn.style.transform="scale(1)";
    superBtn.style.width = "";
}

deriBtn.onclick = () => {

    if(index < words.length){

        deriBtn.textContent = words[index];

        // Lumalaki ang Super
        scale += 0.18;
        superBtn.style.transform = `scale(${scale})`;

        // Lumiit ang Deri
        const deriScale = 1 - (index * 0.10);
        deriBtn.style.transform = `scale(${deriScale})`;

        // Unti-unting umatras pakaliwa
        deriBtn.style.marginRight = `${index * -18}px`;

        index++;

    }else{

        deriBtn.classList.add("fadeOut");

        setTimeout(()=>{

            deriBtn.style.display = "none";

            // Sakupin ng Super ang halos buong lapad
            superBtn.style.transform = "scale(1)";
            superBtn.style.width = "100%";

        },500);

    }

};

superBtn.onclick=()=>{

    showPage(3);

};




// ==============================
// PAGE 4
// ==============================

document.getElementById("finishBtn").onclick=()=>{

    // Reset Page 3
    resetPage3();

    // Reset NO Button
    moved=false;

    noBtn.style.position="relative";
    noBtn.style.left="0";
    noBtn.style.top="0";

    // Balik sa Page 1
    showPage(0);

};