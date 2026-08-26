/* =========================================
   RAKSHA BANDHAN
   JAVASCRIPT
========================================= */


/* =========================================
   ELEMENTS
========================================= */

const intro = document.getElementById("intro");
const gift = document.getElementById("gift");
const openGift = document.getElementById("openGift");

const mainContent = document.getElementById("mainContent");

const startExperience =
  document.getElementById("startExperience");

const rakhi =
  document.getElementById("rakhi");

const wrist =
  document.getElementById("wrist");

const rakhiTarget =
  document.getElementById("rakhiTarget");

const instruction =
  document.getElementById("instruction");

const successMessage =
  document.getElementById("successMessage");

const personalSection =
  document.getElementById("personalSection");

const siblingName =
  document.getElementById("siblingName");

const createCard =
  document.getElementById("createCard");

const cardSection =
  document.getElementById("cardSection");

const flipCard =
  document.getElementById("flipCard");

const cardName =
  document.getElementById("cardName");

const personalMessage =
  document.getElementById("personalMessage");

const toast =
  document.getElementById("toast");

const floatingParticles =
  document.querySelector(".floating-particles");

const introParticles =
  document.querySelector(".intro-particles");


/* =========================================
   INTRO PARTICLES
========================================= */

function createParticles(container, amount = 35) {

  if (!container) return;

  for (let i = 0; i < amount; i++) {

    const particle =
      document.createElement("span");

    particle.className = "particle";

    particle.style.left =
      `${Math.random() * 100}%`;

    particle.style.animationDuration =
      `${5 + Math.random() * 8}s`;

    particle.style.animationDelay =
      `${Math.random() * 5}s`;

    particle.style.opacity =
      `${0.2 + Math.random() * 0.7}`;

    const size =
      2 + Math.random() * 4;

    particle.style.width =
      `${size}px`;

    particle.style.height =
      `${size}px`;

    container.appendChild(particle);
  }
}

createParticles(introParticles, 25);
createParticles(floatingParticles, 40);


/* =========================================
   OPEN GIFT
========================================= */

function openExperience() {

  intro.classList.add("hide");

  setTimeout(() => {

    mainContent.classList.remove("hidden");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  }, 500);
}

openGift.addEventListener(
  "click",
  openExperience
);

gift.addEventListener(
  "click",
  openExperience
);


/* =========================================
   START EXPERIENCE
========================================= */

startExperience.addEventListener(
  "click",
  () => {

    document
      .getElementById("rakhiSection")
      .scrollIntoView({
        behavior: "smooth"
      });

  }
);


/* =========================================
   RAKHI DRAG & DROP
========================================= */

let isDragging = false;

let dragOffsetX = 0;
let dragOffsetY = 0;


/* Desktop drag */

rakhi.addEventListener(
  "dragstart",
  (event) => {

    isDragging = true;

    event.dataTransfer.effectAllowed =
      "move";

    event.dataTransfer.setData(
      "text/plain",
      "rakhi"
    );

    rakhiTarget.classList.add("active");
  }
);

rakhi.addEventListener(
  "dragend",
  () => {

    isDragging = false;

    rakhiTarget.classList.remove(
      "active"
    );

  }
);


/* Wrist drop zone */

wrist.addEventListener(
  "dragover",
  (event) => {

    event.preventDefault();

    rakhiTarget.classList.add("active");

  }
);

wrist.addEventListener(
  "dragleave",
  () => {

    rakhiTarget.classList.remove(
      "active"
    );

  }
);

wrist.addEventListener(
  "drop",
  (event) => {

    event.preventDefault();

    if (!isDragging) return;

    completeRakhi();

  }
);


/* =========================================
   MOBILE TOUCH DRAG
========================================= */

rakhi.addEventListener(
  "pointerdown",
  startPointerDrag
);

function startPointerDrag(event) {

  if (event.pointerType === "mouse") {
    return;
  }

  event.preventDefault();

  isDragging = true;

  const rect =
    rakhi.getBoundingClientRect();

  dragOffsetX =
    event.clientX - rect.left - rect.width / 2;

  dragOffsetY =
    event.clientY - rect.top - rect.height / 2;

  rakhi.setPointerCapture(
    event.pointerId
  );

  rakhiTarget.classList.add("active");

  rakhi.style.position = "fixed";

  rakhi.style.zIndex = "100";

  movePointerDrag(event);
}

rakhi.addEventListener(
  "pointermove",
  movePointerDrag
);

function movePointerDrag(event) {

  if (!isDragging) return;

  if (
    event.pointerType === "mouse" &&
    !event.buttons
  ) {
    return;
  }

  rakhi.style.left =
    `${event.clientX - dragOffsetX}px`;

  rakhi.style.top =
    `${event.clientY - dragOffsetY}px`;

  const targetRect =
    rakhiTarget.getBoundingClientRect();

  const rakhiRect =
    rakhi.getBoundingClientRect();

  const overlapping =
    rakhiRect.left < targetRect.right &&
    rakhiRect.right > targetRect.left &&
    rakhiRect.top < targetRect.bottom &&
    rakhiRect.bottom > targetRect.top;

  rakhiTarget.classList.toggle(
    "active",
    overlapping
  );
}

rakhi.addEventListener(
  "pointerup",
  finishPointerDrag
);

rakhi.addEventListener(
  "pointercancel",
  finishPointerDrag
);

function finishPointerDrag(event) {

  if (!isDragging) return;

  const targetRect =
    rakhiTarget.getBoundingClientRect();

  const rakhiRect =
    rakhi.getBoundingClientRect();

  const overlapping =
    rakhiRect.left < targetRect.right &&
    rakhiRect.right > targetRect.left &&
    rakhiRect.top < targetRect.bottom &&
    rakhiRect.bottom > targetRect.top;

  isDragging = false;

  rakhiTarget.classList.remove(
    "active"
  );

  if (overlapping) {

    completeRakhi();

  } else {

    resetRakhi();

  }
}


/* =========================================
   COMPLETE RAKHI
========================================= */

let rakhiCompleted = false;

function completeRakhi() {

  if (rakhiCompleted) return;

  rakhiCompleted = true;

  rakhi.classList.add("tied");

  /*
    Put the Rakhi visually over
    the wrist.
  */

  rakhi.style.position = "absolute";

  rakhi.style.left = "50%";
  rakhi.style.top = "50%";

  rakhi.style.transform =
    "translate(-50%, -50%) scale(.9)";

  rakhiTarget.style.opacity = "0";

  instruction.style.opacity = "0";

  successMessage.classList.add("show");

  showToast(
    "✨ Rakhi tied with love!"
  );

  /*
    Enable personalization after
    a short celebration.
  */

  setTimeout(() => {

    personalSection.scrollIntoView({
      behavior: "smooth"
    });

  }, 1300);
}


/* =========================================
   RESET RAKHI
========================================= */

function resetRakhi() {

  rakhi.style.position = "absolute";

  rakhi.style.left = "";
  rakhi.style.top = "";

  rakhi.style.transform = "";

}


/* =========================================
   PERSONAL CARD
========================================= */

const defaultMessage =
  "No matter how many arguments we have, no matter how far life takes us, I'll always have your back. This little thread is a reminder that our bond will always be special.";


createCard.addEventListener(
  "click",
  createPersonalCard
);

siblingName.addEventListener(
  "keydown",
  (event) => {

    if (event.key === "Enter") {

      createPersonalCard();

    }

  }
);


function createPersonalCard() {

  let name =
    siblingName.value.trim();

  if (!name) {

    siblingName.focus();

    showToast(
      "Please enter your sibling's name ❤️"
    );

    return;

  }

  /*
    Prevent extremely long display
    names even though the input is
    already limited.
  */

  name =
    name.substring(0, 30);

  cardName.textContent =
    name;

  personalMessage.textContent =
    defaultMessage;

  cardSection.scrollIntoView({
    behavior: "smooth"
  });

  showToast(
    `💌 A card for ${name}`
  );
}


/* =========================================
   FLIP CARD
========================================= */

function flipGreetingCard() {

  flipCard.classList.toggle(
    "flipped"
  );

}

flipCard.addEventListener(
  "click",
  flipGreetingCard
);

flipCard.addEventListener(
  "keydown",
  (event) => {

    if (
      event.key === "Enter" ||
      event.key === " "
    ) {

      event.preventDefault();

      flipGreetingCard();

    }

  }
);


/* =========================================
   TOAST
========================================= */

let toastTimeout;

function showToast(message) {

  clearTimeout(toastTimeout);

  toast.textContent = message;

  toast.classList.add("show");

  toastTimeout =
    setTimeout(() => {

      toast.classList.remove(
        "show"
      );

    }, 2600);
}


/* =========================================
   TOUCH DEVICE IMPROVEMENTS
========================================= */

if (
  "ontouchstart" in window ||
  navigator.maxTouchPoints > 0
) {

  document.body.classList.add(
    "touch-device"
  );

}


/* =========================================
   REDUCED MOTION
========================================= */

const reducedMotion =
  window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

if (reducedMotion.matches) {

  document.documentElement.style
    .scrollBehavior = "auto";

}


/* =========================================
   PREVENT EMPTY FORM SUBMISSION
========================================= */

siblingName.addEventListener(
  "input",
  () => {

    if (
      siblingName.value.length > 30
    ) {

      siblingName.value =
        siblingName.value.substring(
          0,
          30
        );

    }

  }
);


/* =========================================
   CONSOLE MESSAGE
========================================= */

console.log(
  "%c❤️ Happy Raksha Bandhan!",
  "font-size:20px;font-weight:bold;"
);

console.log(
  "Interactive Raksha Bandhan experience loaded."
);
