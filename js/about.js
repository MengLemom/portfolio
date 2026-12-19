//DOM Element
    //header sElement
const header = document.querySelector("header");
const homeHeader = document.querySelector(".homeHeader");
const aboutHeader = document.querySelector(".aboutHeader");
const projectsHeader = document.querySelector(".projectsHeader");
const contactHeader = document.querySelector(".contactHeader");

    //document sElement
const docName = document.getElementById("docName");
const docStatus = document.getElementById("docStatus");
const docProject = document.getElementById("docProject");
const docGithub = document.getElementById("docGithub");
const docCareer = document.getElementById("docCareer");
// clock
const clock = document.getElementById("clock");
//loading sElement
const loading = document.getElementById("loading");
const projectID = document.getElementById("projectID");
const mainScreen = document.getElementById("mainScreen");
const aboutID = document.getElementById("aboutID");
const contactID = document.getElementById("contactID");

//clock function
function tick() {
    clock.textContent = new Date().toLocaleTimeString([], { hour12: false });
}
tick();
setInterval(tick, 1000);
//sleep function
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

//util function
async function typeText(el, text, speed = 60) {
  el.classList.add("cursor");
  for (const char of text) {
    el.textContent += char;
    await sleep(speed);
  }
  el.classList.remove("cursor");
}
async function eraseText(el, speed = 30) {
  while (el.textContent.length > 0) {
    el.textContent = el.textContent.slice(0, -1);
    await sleep(speed);
  }
}
const busy = new WeakSet();
async function retype(el, text) {
  if(busy.has(el)) return;
  busy.add(el);
  el.classList.add("cursor");
  await eraseText(el, 100);
  await typeText(el, text, 100);
  el.classList.remove("cursor");
  await sleep(3000);
  busy.delete(el);
}
async function retypeDoc(el, text) {
  if(busy.has(el)) return;
  busy.add(el);
  el.classList.add("cursor");
  await typeText(el, text, 100);
  el.classList.remove("cursor");
  await sleep(3000);
  busy.delete(el);
}
function addHtml(el,scr){
    el.innerHTML = scr;
}

async function boot(){
    retypeDoc(docName,"Phan Pengmeng");
    await sleep(2000);
    retypeDoc(docStatus,"Aspiring web developer");
    await sleep(2000);
    retypeDoc(docProject,"3");
    await sleep(1000);
    retypeDoc(docGithub,"MengLemom ( <= click me)");
    await sleep(2500);
    retypeDoc(docCareer,"Still a Third Year student of Information technology");
}


//hover
    //header
homeHeader.addEventListener("mouseover", () => {
  retype(homeHeader, "Home");
});
aboutHeader.addEventListener("mouseover", () => {
  retype(aboutHeader, "About");
});
projectsHeader.addEventListener("mouseover", () => {
  retype(projectsHeader, "Projects");
});
contactHeader.addEventListener("mouseover", () => {
  retype(contactHeader, "Contact");
});

boot();
//loading 
  //home > project
projectID.addEventListener("click", () => {
  mainScreen.innerHTML = `<div id="loading">LOADING PROJECTS<img class="h-[35px] w-[35px]" src="/public/img/loadinggif.gif"></div> `; 
 // loadingAnimation(loading);
  //clearInterval(timer);
  setTimeout(()=>{
    window.location.href = "/public/project.html"
  },1200);
  
});
  //home > about
aboutID.addEventListener("click", () => {
  mainScreen.innerHTML = `<div id="loading">LOADING ABOUT<img class="h-[35px] w-[35px]" src="/public/img/loadinggif.gif"></div> `; 
  setTimeout(()=>{
    window.location.href = "/public/about.html"
  },1200);
  
});
  //home > contact
contactID.addEventListener("click", () => {
  mainScreen.innerHTML = `<div id="loading">LOADING ABOUT<img class="h-[35px] w-[35px]" src="/public/img/loadinggif.gif"></div> `; 
  setTimeout(()=>{
    window.location.href = "/public/contact.html"
  },1200);
  
});
