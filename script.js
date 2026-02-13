const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const answer = document.getElementById("answer");
const heartsContainer = document.querySelector(".hearts");
const gallery = document.querySelector(".gallery");
const galleryImages = Array.from(document.querySelectorAll(".gallery img"));
const gift = document.getElementById("gift");
const balloon = document.getElementById("balloon");
const giftText = document.getElementById("giftText");
const page = document.querySelector(".page");
const card = document.querySelector(".card");
const bgMusic = document.getElementById("bgMusic");

const yesMessage =
  "From now on i want you to be my valentine for the rest of my life,you make my life so special and i have rally enjoyed every jokes and fights that we had,i want this for the rest of my life,i want to spend it with you angel,\"I LOVE YOU SOOO MUCH\".";

const noMessages = [
  "what if i say angel pleaseeee",
  "yes click akadaa jandhuuu",
];

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function showMessage(message) {
  answer.textContent = message;
}

function makeHearts(count = 20) {
  heartsContainer.innerHTML = "";
  for (let i = 0; i < count; i += 1) {
    const heart = document.createElement("span");
    heart.classList.add("heart");
    const size = Math.random() * 12 + 10;
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.bottom = `${Math.random() * -20}px`;
    heart.style.animationDuration = `${Math.random() * 3 + 4}s`;
    heart.style.opacity = `${Math.random() * 0.5 + 0.4}`;
    heartsContainer.appendChild(heart);
  }
}

let slideshowTimer = null;
let slideshowIndex = 0;
let hasStartedSlideshow = false;

function showSlide(index) {
  galleryImages.forEach((img, i) => {
    img.classList.toggle("is-active", i === index);
  });
}

function startSlideshow() {
  if (hasStartedSlideshow || galleryImages.length === 0) {
    return;
  }
  hasStartedSlideshow = true;
  gallery.classList.remove("is-hidden");
  gallery.classList.add("is-slideshow");
  showSlide(slideshowIndex);
  slideshowTimer = setInterval(() => {
    slideshowIndex = (slideshowIndex + 1) % galleryImages.length;
    showSlide(slideshowIndex);
    if (slideshowIndex === galleryImages.length - 1) {
      clearInterval(slideshowTimer);
      setTimeout(() => {
        gallery.classList.add("is-hidden");
        card.classList.add("is-hidden");
        answer.textContent = "";
        page.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => {
          gift.classList.remove("is-hidden");
          setTimeout(() => {
            balloon.classList.add("is-pop");
            giftText.classList.remove("is-hidden");
          }, 1000);
        }, 200);
      }, 2000);
    }
  }, 2000);
}

yesBtn.addEventListener("click", () => {
  bgMusic.play().catch(err => console.log("Audio play failed:", err));
  showMessage(yesMessage);
  makeHearts(24);
  yesBtn.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.08)" },
      { transform: "scale(1)" },
    ],
    { duration: 300, easing: "ease-out" }
  );

  setTimeout(() => {
    answer.textContent = "";
    startSlideshow();
  }, 5000);
});

let noClickCount = 0;

noBtn.addEventListener("click", () => {
  noBtn.textContent = noMessages[noClickCount % noMessages.length];
  noClickCount += 1;
  noBtn.animate(
    [
      { transform: "translateX(0)" },
      { transform: "translateX(-4px)" },
      { transform: "translateX(4px)" },
      { transform: "translateX(0)" },
    ],
    { duration: 260, easing: "ease-out" }
  );
});

makeHearts(18);

// Play background music from the beginning
bgMusic.play().catch(err => console.log("Audio autoplay blocked:", err));
