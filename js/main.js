
//DOM elements
const locking = document.getElementById("locking");
const nameInput = document.getElementById("visitor_name");
const header = document.querySelector("header");
const homeHeader = document.querySelector(".homeHeader");
const aboutHeader = document.querySelector(".aboutHeader");
const projectsHeader = document.querySelector(".projectsHeader");
const contactHeader = document.querySelector(".contactHeader");
const heroLine3 = document.getElementById("heroLine3");
const heroLine4 = document.getElementById("heroLine4");
locking.addEventListener("click", () =>
  nameInput.focus()
);
nameInput.focus();

//lock
//blinkText(lockText,100)

//unlock by enter
nameInput.addEventListener("keydown", async (e) => {
  if (e.key != "Enter")
    return;
  
  locking.classList.add("-translate-y-full", "opacity-0");
  setTimeout(() => locking.remove(), 700);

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
async function retypeforHero(el, text) {
  if(busy.has(el)) return;
  busy.add(el);


  el.classList.add("cursor");
  await eraseText(el, 100);
  await typeText(el, text, 30);
  el.classList.remove("cursor");

  // busy.delete(el);
}

// function headerAnimation() {




//   homeHeader.addEventListener("mouseover", () => {
//     homeHeader.classList.add("cursor");
//     eraseText(homeHeader, 30).then(() => typeText(homeHeader, "Home", 30));
//   });
//   aboutHeader.addEventListener("mouseover", () => {

//     eraseText(aboutHeader, 30).then(() => typeText(aboutHeader, "About", 30));
//   });
//   projectsHeader.addEventListener("mouseover", () => {
//     eraseText(projectsHeader, 30).then(() => typeText(projectsHeader, "Projects", 30));
//   });
//   contactHeader.addEventListener("mouseover", () => {
//     eraseText(contactHeader, 30).then(() => typeText(contactHeader, "Contact", 30));
//   });

// }





//execute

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
heroLine3.addEventListener("click", () => {
  retypeforHero(heroLine3, "My Name is Phan Pengmeng, You can also call me Lemom(nickname)", 10);
});
heroLine4.addEventListener("click", () => {
  retypeforHero(heroLine4, "I can help you with web development, programming, and more!", 10);
});

// main function
boot();
