//DOM Element
    //header sElement
const header = document.querySelector("header");
const homeHeader = document.querySelector(".homeHeader");
const aboutHeader = document.querySelector(".aboutHeader");
const projectsHeader = document.querySelector(".projectsHeader");
const contactHeader = document.querySelector(".contactHeader");
    //container
const container = document.getElementById("container");
const pic1 = document.getElementById("picture1");
const pic2 = document.getElementById("picture2");
const pic3 = document.getElementById("picture3");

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
function addHtml(el,scr){
    el.innerHTML = scr;
}

//return to static gif
function returnStatic(el){
    sleep(50);
    el.addEventListener("mouseleave",()=>{ el.innerHTML = `<img class="w-full h-full object-cover block" src="/public/img/static.gif" alt="">`});
}
[pic1,pic2,pic3].forEach(returnStatic);


//scr
staticpic1 = `<img class="w-full h-full object-cover block" src="/public/img/cambodia-culture-and-heritage-static.png" alt="">`;
staticpic2 = `<img class="w-full h-full object-cover block" src="/public/img/rincoffee-static.png" alt="">`;
staticpic3 = `<img class="w-full h-full object-cover block" src="/public/img/portfolio.png" alt="">`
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

    //project picture
pic1.addEventListener("mouseover",()=>{
    addHtml(pic1,staticpic1);
});
pic2.addEventListener("mouseover",()=>{
    addHtml(pic2,staticpic2);
})
pic3.addEventListener("mousemove",()=>{
    addHtml(pic3,staticpic3);
})
