//////////////////////////////////////////////////
// NEXORA OS JAVASCRIPT
//////////////////////////////////////////////////

/* ================= PAGES ================= */

function showPage(pageId){

let pages =
document.querySelectorAll(".page");

pages.forEach(page => {

page.classList.remove("active-page");

});

document
.getElementById(pageId)
.classList.add("active-page");

let buttons =
document.querySelectorAll(".menu-btn");

buttons.forEach(btn => {

btn.classList.remove("active");

});

event.target.classList.add("active");

/* page animation */

document
.getElementById(pageId)
.animate(

[
{
opacity:0,
transform:"translateY(25px)"
},

{
opacity:1,
transform:"translateY(0)"
}

],

{
duration:450,
easing:"ease"
}

);

}

/* ================= MODE SYSTEM ================= */

let modeText =
document.querySelector(".stat");

/* launch mode */

function launchMode(modeName){

modeText.innerHTML =
"⚡ MODE : " + modeName;

/* glow effect */

document.body.style.transition =
".35s";

document.body.style.filter =
"brightness(1.08)";

setTimeout(()=>{

document.body.style.filter =
"brightness(1)";

},300);

/* fake loading */

showNotification(
modeName + " MODE ACTIVATED"
);

}

/* reset */

function resetDefault(){

modeText.innerHTML =
"⚡ MODE : DEFAULT";

showNotification(
"DEFAULT MODE ENABLED"
);

}

/* ================= CUSTOM MODES ================= */

function createMode(){

let input =
document.getElementById(
"customModeInput"
);

let modeName =
input.value.trim();

if(modeName === "") return;

let container =
document.getElementById(
"customModesContainer"
);

let mode =
document.createElement("div");

mode.classList.add("custom-mode");

mode.innerHTML = `

<h3>
${modeName}
</h3>

<div class="buttons">

<button onclick="launchMode('${modeName}')">
LAUNCH
</button>

<button class="reset-btn"
onclick="deleteMode(this)">
DELETE
</button>

</div>

`;

container.appendChild(mode);

showNotification(
modeName + " CREATED"
);

input.value = "";

}

/* delete mode */

function deleteMode(btn){

btn.parentElement.parentElement.remove();

showNotification(
"MODE DELETED"
);

}

/* ================= CLOCK ================= */

function updateClock(){

let now =
new Date();

let hours =
String(now.getHours())
.padStart(2,'0');

let minutes =
String(now.getMinutes())
.padStart(2,'0');

document
.getElementById("clock")
.innerHTML =

"🕒 " +
hours +
":" +
minutes;

}

setInterval(updateClock,1000);

updateClock();

/* ================= FAKE STATS ================= */

let cpuStat =
document.querySelectorAll(".stat")[1];

let ramStat =
document.querySelectorAll(".stat")[2];

let fpsStat =
document.querySelectorAll(".stat")[3];

function updateStats(){

let cpu =
Math.floor(
Math.random() * 40 + 20
);

let ram =
Math.floor(
Math.random() * 30 + 45
);

let fps =
Math.floor(
Math.random() * 60 + 90
);

cpuStat.innerHTML =
"🧠 CPU : " + cpu + "%";

ramStat.innerHTML =
"🚀 RAM : " + ram + "%";

fpsStat.innerHTML =
"🎮 FPS : " + fps;

}

setInterval(updateStats,2000);

/* ================= NOTIFICATION SYSTEM ================= */

function showNotification(text){

let notify =
document.createElement("div");

notify.classList.add(
"nexora-notify"
);

notify.innerHTML = `

<div class="notify-glow"></div>

<h3>
NEXORA SYSTEM
</h3>

<p>
${text}
</p>

`;

document.body.appendChild(notify);

/* styles */

notify.style.position =
"fixed";

notify.style.top =
"25px";

notify.style.right =
"25px";

notify.style.width =
"320px";

notify.style.padding =
"22px";

notify.style.borderRadius =
"24px";

notify.style.background =
"rgba(15,15,30,.88)";

notify.style.border =
"1px solid rgba(255,255,255,.08)";

notify.style.backdropFilter =
"blur(18px)";

notify.style.color =
"white";

notify.style.zIndex =
"99999";

notify.style.overflow =
"hidden";

notify.style.boxShadow =
"0 0 40px rgba(123,97,255,.25)";

notify.style.animation =
"notifyShow .4s ease";

/* title */

notify.querySelector("h3")
.style.marginBottom =
"8px";

notify.querySelector("h3")
.style.fontFamily =
"Orbitron";

/* text */

notify.querySelector("p")
.style.color =
"#b5b5c7";

notify.querySelector("p")
.style.lineHeight =
"1.8";

/* glow */

notify.querySelector(".notify-glow")
.style.position =
"absolute";

notify.querySelector(".notify-glow")
.style.width =
"220px";

notify.querySelector(".notify-glow")
.style.height =
"220px";

notify.querySelector(".notify-glow")
.style.background =
"linear-gradient(#7b61ff,#00e5ff)";

notify.querySelector(".notify-glow")
.style.filter =
"blur(90px)";

notify.querySelector(".notify-glow")
.style.opacity =
".18";

notify.querySelector(".notify-glow")
.style.top =
"-100px";

notify.querySelector(".notify-glow")
.style.right =
"-70px";

/* remove */

setTimeout(()=>{

notify.style.opacity = "0";

notify.style.transform =
"translateY(-20px)";

notify.style.transition =
".4s";

setTimeout(()=>{

notify.remove();

},400);

},2500);

}

/* ================= MOUSE GLOW ================= */

let glow =
document.createElement("div");

document.body.appendChild(glow);

glow.style.position =
"fixed";

glow.style.width =
"280px";

glow.style.height =
"280px";

glow.style.borderRadius =
"50%";

glow.style.pointerEvents =
"none";

glow.style.background =
"radial-gradient(circle, rgba(0,229,255,.14), transparent 70%)";

glow.style.zIndex =
"-1";

glow.style.transform =
"translate(-50%,-50%)";

document.addEventListener("mousemove",(e)=>{

glow.style.left =
e.clientX + "px";

glow.style.top =
e.clientY + "px";

});

/* ================= CARD HOVER EFFECT ================= */

let cards =
document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

let rect =
card.getBoundingClientRect();

let x =
e.clientX - rect.left;

let y =
e.clientY - rect.top;

card.style.background =

`radial-gradient(
circle at ${x}px ${y}px,
rgba(255,255,255,.10),
rgba(255,255,255,.04)
)`;

});

card.addEventListener("mouseleave",()=>{

card.style.background =
"rgba(255,255,255,.04)";

});

});

/* ================= STARTUP ANIMATION ================= */

window.addEventListener("load",()=>{

showNotification(
"NEXORA OS INITIALIZED"
);

document.body.animate(

[
{
opacity:0
},

{
opacity:1
}

],

{
duration:700
}

);

});

/* ================= KEYBOARD SHORTCUTS ================= */

document.addEventListener("keydown",(e)=>{

/* gaming */

if(e.key === "1"){

showPage("gamingPage");

document
.querySelectorAll(".menu-btn")
.forEach(btn=>btn.classList.remove("active"));

document
.querySelectorAll(".menu-btn")[0]
.classList.add("active");

}

/* tasks */

if(e.key === "2"){

showPage("taskPage");

document
.querySelectorAll(".menu-btn")
.forEach(btn=>btn.classList.remove("active"));

document
.querySelectorAll(".menu-btn")[1]
.classList.add("active");

}

/* performance */

if(e.key === "3"){

showPage("performancePage");

document
.querySelectorAll(".menu-btn")
.forEach(btn=>btn.classList.remove("active"));

document
.querySelectorAll(".menu-btn")[2]
.classList.add("active");

}

});

/* ================= CONSOLE MESSAGE ================= */

console.log(`

███╗   ██╗███████╗██╗  ██╗ ██████╗ ██████╗  █████╗ 
████╗  ██║██╔════╝╚██╗██╔╝██╔═══██╗██╔══██╗██╔══██╗
██╔██╗ ██║█████╗   ╚███╔╝ ██║   ██║██████╔╝███████║
██║╚██╗██║██╔══╝   ██╔██╗ ██║   ██║██╔══██╗██╔══██║
██║ ╚████║███████╗██╔╝ ██╗╚██████╔╝██║  ██║██║  ██║
╚═╝  ╚═══╝╚══════╝╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝

NEXORA OS INITIALIZED

`);

console.log(
"Welcome to NEXORA SYSTEM"
);