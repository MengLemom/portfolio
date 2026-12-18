//DOM Element
    //header sElement
const header = document.querySelector("header");
const homeHeader = document.querySelector(".homeHeader");
const aboutHeader = document.querySelector(".aboutHeader");
const projectsHeader = document.querySelector(".projectsHeader");
const contactHeader = document.querySelector(".contactHeader");
    //container
const container = document.getElementById("container");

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

//horizontal scroll function
container.addEventListener("wheel", (e) => {
  if (e.deltaY === 0) return; // already a horizontal scroll (trackpad), leave it alone

  const atStart = container.scrollLeft <= 0 && e.deltaY < 0;
  const atEnd =
    container.scrollLeft + container.clientWidth >= container.scrollWidth - 1 &&
    e.deltaY > 0;

  if (atStart || atEnd) return; // let the page scroll normally at the edges

  e.preventDefault();
  container.scrollLeft += e.deltaY;
}, { passive: false });