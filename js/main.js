const locking = document.getElementById("locking");
let nameInput = document.getElementById("visitor_name");
const lockText = document.getElementById("lock-text");
locking.addEventListener("click", () =>
    nameInput.focus()
);
nameInput.focus();

//lock
//blinkText(lockText,100)

//unlock by enter
nameInput.addEventListener("keydown", (e) => {
    if (e.key != "Enter")
        return;
    const name = nameInput.value.trim() || "visitor";
    locking.classList.add("-translate-y-full", "opacity-0");
    getTimeout(() => locking.remove(), 700);

    // document.getElementById("typed").textContent = "";
    // typeText(document.getElementById("typed"),"Hello" + name + "!",80)
});


  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  async function typeText(el, text, speed = 60) {
    for (const char of text) {
      el.textContent += char;
      await sleep(speed);
    }
  }

  async function intro() {
    const elements = document.querySelectorAll("#locking [data-type]");
    const input = document.getElementById("visitor_name");

    // 1. save each text, then empty the elements
    const texts = [...elements].map((el) => el.textContent);
    elements.forEach((el) => (el.textContent = ""));

    // 2. type them one by one
    for (let i = 0; i < elements.length; i++) {
      elements[i].classList.add("cursor");      // blinking line while typing
      await typeText(elements[i], texts[i]);
      elements[i].classList.remove("cursor");   // remove it when done
      await sleep(400);                         // pause before next line
    }

    // 3. show the input and let the visitor type
    input.classList.remove("opacity-0", "pointer-events-none");
    input.focus();
  }

  intro();