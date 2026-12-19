//DOM Element
//header sElement
const header = document.querySelector("header");
const homeHeader = document.querySelector(".homeHeader");
const aboutHeader = document.querySelector(".aboutHeader");
const projectsHeader = document.querySelector(".projectsHeader");
const contactHeader = document.querySelector(".contactHeader");
// form
const form = document.getElementById("contactForm");
const status = document.getElementById("status");
const sendBtn = document.getElementById("sendBtn");
const subject = document.getElementById("subject");
const category = document.getElementById("category");
// clock
const clock = document.getElementById("clock");
//loading sElement
const loading = document.getElementById("loading");
const projectID = document.getElementById("projectID");
const mainScreen = document.getElementById("mainScreen");
const aboutID = document.getElementById("aboutID");
const contactID = document.getElementById("contactID");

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

//clock function
function tick() {
    clock.textContent = new Date().toLocaleTimeString([], { hour12: false });
}
tick();
setInterval(tick, 1000);

// 3-dot loading text
function loadingAnimation(el, label = "LOADING") {
    let n = 0;
    el.textContent = label;
    const timer = setInterval(() => {
        n = (n + 1) % 4;
        el.textContent = label + ".".repeat(n);
    }, 350);
    return () => clearInterval(timer);
}



form.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (form.action.includes("YOUR_FORM_ID")) {
        status.textContent = "> ERROR: FORM ID NOT SET.";
        return;
    }

    subject.value = "[Portfolio] " + category.value;
    sendBtn.disabled = true;
    const stop = loadingAnimation(status, "> TRANSMITTING");

    try {
        const res = await fetch(form.action, {
            method: "POST",
            body: new FormData(form),
            headers: { Accept: "application/json" },
        });
        stop();
        if (res.ok) {
            status.textContent = "> TRANSMISSION COMPLETE. THANK YOU.";
            form.reset();
        } else {
            const data = await res.json().catch(() => ({}));
            const msg = data.errors ? data.errors.map((x) => x.message).join(", ") : "SEND FAILED";
            status.textContent = "> ERROR: " + msg;
        }
    } catch (err) {
        stop();
        status.textContent = "> ERROR: NETWORK FAILURE. TRY AGAIN.";
    }
    sendBtn.disabled = false;
});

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