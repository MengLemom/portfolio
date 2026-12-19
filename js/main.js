
//DOM elements
//locking sElement
const locking = document.getElementById("locking");
const nameInput = document.getElementById("visitor_name");
//header sElement
const header = document.querySelector("header");
const homeHeader = document.querySelector(".homeHeader");
const aboutHeader = document.querySelector(".aboutHeader");
const projectsHeader = document.querySelector(".projectsHeader");
const contactHeader = document.querySelector(".contactHeader");
//hero sElement 
const heroLine3 = document.getElementById("heroLine3");
const heroLine4 = document.getElementById("heroLine4");
const heroLine5 = document.getElementById("heroLine5");
const heroLine6 = document.getElementById("heroLine6");
const heroPic = document.getElementById("heroPic");

//CMD sElement
const out = document.getElementById("out");
const cmd = document.getElementById("cmd");
const form = document.getElementById("form");

// clock
const clock = document.getElementById("clock");

//loading sElement
const loading = document.getElementById("loading");
const projectID = document.getElementById("projectID");
const mainScreen = document.getElementById("mainScreen");
const aboutID = document.getElementById("aboutID");
const contactID = document.getElementById("contactID");

locking.addEventListener("click", () =>
  nameInput.focus()
);
nameInput.focus();

//lock
//blinkText(lockText,100)

//clock function
function tick() {
  clock.textContent = new Date().toLocaleTimeString([], { hour12: false });
}
tick();
setInterval(tick, 1000);
//unlock by enter
nameInput.addEventListener("keydown", async (e) => {
  if (e.key != "Enter")
    return;

  //remember the name for next visit (only if the visitor typed one)
  if (nameInput.value.trim()) saveName(nameInput.value.trim());
  unlock();

  await bootHero();
  // document.getElementById("typed").textContent = "";
  // typeText(document.getElementById("typed"),"Hello" + name + "!",80)
});
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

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

async function boot() {
  const line1 = document.getElementById("line1");
  const line2 = document.getElementById("line2");
  const prompt = document.getElementById("prompt");
  const input = document.getElementById("visitor_name");


  await sleep(500); // short pause before starting
  await typeText(line1, "Welcome to my Portfolio, Visitor!", 60);
  await sleep(400);
  line2.classList.remove("hidden");
  line2.classList.add("flex");
  await typeText(prompt, "What can I call you?:", 60);

  input.focus();
}
async function bootHero() {
  const heroLine1 = document.getElementById("heroLine1");
  const heroLine2 = document.getElementById("heroLine2");
  let name = nameInput.value.trim() || "visitor";
  await sleep(500); // short pause before starting
  await typeText(heroLine1, `Greetings, ${name}!`, 60);
  await sleep(400);
  await typeText(heroLine2, `What would you like to know about me?`, 60);
  await sleep(400);
  await typeText(heroLine3, `Name`, 30);
  await sleep(400);
  await typeText(heroLine4, `What Can I Do?`, 30);
  await sleep(400);
  await typeText(heroLine5, `Myself`, 30);
  await sleep(400);
  await typeText(heroLine6, `Programming Languages`, 30);
}

//retype animation
const busy = new WeakSet();
async function retype(el, text) {
  if (busy.has(el)) return;
  busy.add(el);
  el.classList.add("cursor");
  await eraseText(el, 100);
  await typeText(el, text, 100);
  el.classList.remove("cursor");
  await sleep(3000);
  busy.delete(el);
}
async function retypeforHero(el, text) {
  if (busy.has(el)) return;
  busy.add(el);
  el.classList.add("cursor");
  await eraseText(el, 20);
  await typeText(el, text, 20);
  el.classList.remove("cursor");
  // busy.delete(el);
}
function injectHtml(el, input) {
  el.innerHTML = input;
}

function hoverCursorPoint(el) {
  el.addEventListener("mouseenter", () => el.classList.add("cursorPoint"));
  el.addEventListener("mouseleave", () => el.classList.remove("cursorPoint"));
}
[heroLine3, heroLine4, heroLine5, heroLine6].forEach(hoverCursorPoint);


let csharp = `<svg xmlns="http://www.w3.org/2000/svg" width="36px" height="36px" viewBox="0 0 32 32" fill="currentColor">
<defs>
  <mask id="csharp-knockout" maskUnits="userSpaceOnUse" x="0" y="0" width="32" height="32">
    <rect width="32" height="32" fill="white"/>
    <g transform="translate(14.8 16) scale(0.78) translate(-16 -16)" fill="black">
      <path d="M16.0385 24C11.6061 24 8 20.4112 8 16C8 11.5888 11.6061 8 16.0385 8C18.8458 8 21.4674 9.47569 22.919 11.8618L19.4765 13.9265C18.7492 12.736 17.4399 12 16.0385 12C13.8222 12 12.0193 13.7944 12.0193 16C12.0193 18.2056 13.8222 20 16.0385 20C17.4362 20 18.7421 19.2681 19.4707 18.0832L22.9205 20.1359C21.4692 22.5234 18.8467 24 16.0385 24Z"/>
      <path fill-rule="evenodd" clip-rule="evenodd" d="M25.0001 13V13.9974H22.9999V13H22.0001V13.9974H21V15H22.0001V16.9948H21V18H22.0001V19H22.9999L23 18H25.0001V19H25.9999V18H27V17H25.9999V15H27V13.9974H25.9999V13H25.0001ZM25.0001 17V15H22.9999V16.9948L25.0001 17Z"/>
    </g>
  </mask>
</defs>
<polygon points="16,2.5 27.5,9.2 27.5,22.8 16,29.5 4.5,22.8 4.5,9.2"
  mask="url(#csharp-knockout)" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
</svg>`;

let html = `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="currentColor" class="bi bi-filetype-html" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M14 4.5V11h-1V4.5h-2A1.5 1.5 0 0 1 9.5 3V1H4a1 1 0 0 0-1 1v9H2V2a2 2 0 0 1 2-2h5.5zm-9.736 7.35v3.999h-.791v-1.714H1.79v1.714H1V11.85h.791v1.626h1.682V11.85h.79Zm2.251.662v3.337h-.794v-3.337H4.588v-.662h3.064v.662zm2.176 3.337v-2.66h.038l.952 2.159h.516l.946-2.16h.038v2.661h.715V11.85h-.8l-1.14 2.596H9.93L8.79 11.85h-.805v3.999zm4.71-.674h1.696v.674H12.61V11.85h.79v3.325Z"/>
</svg>`;
let css = `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="currentColor" class="bi bi-css" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M14 0a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V0zM4.59 7.498q-.908 0-1.455.508-.547.507-.547 1.484v3.106q0 .986.527 1.484t1.406.498q.576 0 1.016-.224.45-.225.703-.674.255-.45.254-1.114v-.185h-1.22v.176q0 .449-.186.683t-.527.235q-.372-.01-.557-.264-.186-.255-.186-.752V9.686q0-.547.166-.811.177-.264.577-.264.321 0 .517.225.195.224.195.693v.205h1.23V9.52q0-.674-.243-1.124a1.55 1.55 0 0 0-.664-.673q-.42-.225-1.006-.225m4.214-.01q-.586 0-1.006.244a1.67 1.67 0 0 0-.635.674 2.1 2.1 0 0 0-.225.996q0 .753.293 1.182.304.42.967.732l.469.215q.44.186.625.43.186.244.186.635 0 .478-.166.703-.157.224-.528.224-.36 0-.547-.244-.185-.243-.205-.752H6.87q.02.996.498 1.524.479.527 1.387.527t1.416-.518.508-1.484q0-.81-.332-1.289-.333-.479-1.045-.79l-.45-.196q-.39-.166-.556-.381-.165-.214-.166-.576 0-.4.166-.596.175-.195.508-.195.36 0 .508.234.156.234.175.703h1.123q-.03-.976-.498-1.484-.468-.518-1.308-.518m4.057 0q-.585 0-1.006.244a1.67 1.67 0 0 0-.634.674 2.1 2.1 0 0 0-.225.996q0 .753.293 1.182.303.42.967.732l.469.215q.438.186.625.43.185.244.185.635 0 .478-.166.703-.156.224-.527.224-.361.001-.547-.244-.186-.243-.205-.752h-1.162q.02.996.498 1.524.479.527 1.386.527.909 0 1.417-.518.507-.517.507-1.484 0-.81-.332-1.289t-1.045-.79l-.449-.196q-.39-.166-.556-.381-.166-.214-.166-.576 0-.4.165-.596.177-.195.508-.195.361 0 .508.234.156.234.176.703h1.123q-.03-.976-.498-1.484-.47-.518-1.309-.518"/>
</svg>`;
let javascript = `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="currentColor" class="bi bi-javascript" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M14 0a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2zM9.053 7.596v3.127l-.007 1.752q0 .498-.186.752t-.556.263q-.342 0-.528-.234-.185-.234-.185-.684v-.175H6.37v.185q0 .665.253 1.113.255.45.703.674.44.225 1.016.225.88 0 1.406-.498.527-.498.527-1.485l.007-1.752V7.596zm3.808-.108q-.585 0-1.006.244a1.67 1.67 0 0 0-.634.674 2.1 2.1 0 0 0-.225.996q0 .753.293 1.182.303.42.967.732l.469.215q.438.186.625.43.185.244.185.635 0 .478-.166.703-.156.224-.527.224-.361.001-.547-.244-.186-.243-.205-.752h-1.162q.02.996.498 1.524.479.527 1.386.527.909 0 1.417-.518.507-.517.507-1.484 0-.81-.332-1.289t-1.045-.79l-.449-.196q-.39-.166-.556-.381-.166-.214-.166-.576 0-.4.165-.596.177-.195.508-.195.361 0 .508.234.156.234.176.703h1.123q-.03-.976-.498-1.484-.47-.518-1.309-.518"/>
</svg>`;
//show pic
const showpic = `${html} ${css} ${javascript} ${csharp}`;

//long text
const heroline5Text = `As You Know My Name, I Am Also A Student Of Royal University \n 
Of Phnom Penh(RUPP) As Of Now I Am Currently Studying Information Technology At 3rd Year. \n
 I Am Also A Self-Taught Programmer, I Can Help You With Web Development, To Know What Kind Of Language I Can Use,\n
  You Can Go To Languages Section`;


//event listeners
//hover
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


//clicked
heroLine3.addEventListener("click", () => {
  retypeforHero(heroLine3, "My Name is Phan Pengmeng, You can also call me Lemom(nickname)", 10);
});
heroLine4.addEventListener("click", () => {
  retypeforHero(heroLine4, "I can help you with web development, programming, and to know more go to my projects!", 10);
});
heroLine5.addEventListener("click", () => {
  retypeforHero(heroLine5, heroline5Text, 10);
});
heroLine6.addEventListener("click", () => {
  retypeforHero(heroLine6, "I am can using several programming languages. such as HTML, CSS, JavaScript and C#", 10);
  injectHtml(heroPic, showpic);
});

//loading 
//loading animation (3 dots)
function loadingAnimation(el, label = "LOADING") {
  let n = 0;
  el.textContent = label;
  const timer = setInterval(() => {
    n = (n + 1) % 4;
    el.textContent = label + ".".repeat(n);
  }, 350);
  return () => clearInterval(timer);
}

let stopLoading = null;

//cover the screen with a loader (mainScreen is not touched, so nothing gets deleted)
function goTo(label, url) {
  if (document.getElementById("pageLoader")) return; //ignore double tap
  const loader = document.createElement("div");
  loader.id = "pageLoader";
  loader.className = "fixed inset-0 z-40 bg-black text-green-400 font-lcd text-2xl flex items-center justify-center gap-3";
  loader.innerHTML = `<span id="loadingText"></span><img class="h-[35px] w-[35px]" src="./public/img/loadinggif.gif" alt="">`;
  document.body.appendChild(loader);
  stopLoading = loadingAnimation(document.getElementById("loadingText"), `LOADING ${label}`);
  setTimeout(() => {
    window.location.href = url;
  }, 1200);
}

//when the visitor comes back with the Back button
window.addEventListener("pageshow", (e) => {
  if (!e.persisted) return;
  if (stopLoading) stopLoading();
  document.getElementById("pageLoader")?.remove();
});

//home > project
projectID.addEventListener("click", (e) => {
  e.preventDefault();
  goTo("PROJECTS", "./public/project.html");
});
//home > about
aboutID.addEventListener("click", (e) => {
  e.preventDefault();
  goTo("ABOUT", "./public/about.html");
});
//home > contact
contactID.addEventListener("click", (e) => {
  e.preventDefault();
  goTo("CONTACT", "./public/contact.html");
});

//remember visitor
function getSavedName() {
  try { return localStorage.getItem("visitor_name"); }
  catch { return null; }
}

function saveName(name) {
  try { localStorage.setItem("visitor_name", name); }
  catch {}
}

function unlock() {
  nameInput.blur(); //so the phone keyboard does not pop up
  locking.classList.add("-translate-y-full", "opacity-0", "pointer-events-none");
  setTimeout(() => locking.remove(), 700); // matches duration-700
}

const saved = getSavedName();

if (saved) {
  nameInput.value = saved; //bootHero reads the name from here
  unlock();                //returning visitor, skip the lock screen
  bootHero();              //and show the hero content
}

//CMD
//cmd storage
const showPage = ["project","about","contact"];
const projects = ["Cambodia culture & heritage", "RinCoffee", "Portfolio"];
const history = [];
let hIndex = 0;

//cmd command
const commands = {
  help: () => "Commands: help, ls, open <project name>, clear, lsproject",
  ls: () => showPage.join("\n"),
  lsproject: () => projects.join("\n"),
  open: (arg) => {
    if (!arg) return "Usage: open <project-name>";
    arg = arg.toLowerCase();
    if (!showPage.includes(arg)) return `Error: '${arg}' not found`;

    goTo(arg.toUpperCase(), `./public/${arg}.html`);

    return `Opening ${arg}...`;
  },
  clear: () => { out.innerHTML = ""; return null; },
};

//clearing command handling
// const result =commands[commands]?.(arg);
// if(commands === "clear"){
//   out.innerHTML = "";
// }else{
//   out.innerHTML += `<div class="text-red-900">${result}</div>`;
// }

function print(text) {
  const div = document.createElement("div");
  div.textContent = text;
  div.style.whiteSpace = "pre-wrap";
  out.appendChild(div);
  out.scrollTop = out.scrollHeight;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const raw = cmd.value.trim();
  print(">" + raw);
  if (raw) {
    history.push(raw);
    const [name, ...rest] = raw.split(/\s+/);
    const fn = commands[name.toLowerCase()];
    const result = fn ? fn(rest.join(" ")) : `Unknown command: ${name}`;
    if (result) print(result);
  }
  hIndex = history.length;
  cmd.value = "";
  cmd.focus();
})
// history and tab on a physical keyboard
cmd.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") { e.preventDefault(); nav(-1); }
  if (e.key === "ArrowDown") { e.preventDefault(); nav(1); }
  if (e.key === "Tab") { e.preventDefault(); complete(); }
});

function nav(d) {
  hIndex = Math.min(Math.max(hIndex + d, 0), history.length);
  cmd.value = history[hIndex] || "";
}

function complete() {
  const [name, arg = ""] = cmd.value.split(/\s+/);
  if (cmd.value.includes(" ")) {
    const m = showPage.filter(p => p.startsWith(arg));
    if (m.length === 1) cmd.value = `${name} ${m[0]}`;
  } else {
    const m = Object.keys(commands).filter(c => c.startsWith(name));
    if (m.length === 1) cmd.value = m[0] + " ";
  }
}

// phone buttons
document.getElementById("keys").addEventListener("click", (e) => {
  const k = e.target.dataset.k;
  if (k === "up") nav(-1);
  if (k === "down") nav(1);
  if (k === "tab") complete();
  cmd.focus();
});

// tapping anywhere focuses the input
document.getElementById("term").addEventListener("click", () => cmd.focus());

// main function
if (!saved) boot();
