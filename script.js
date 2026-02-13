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
const confettiCanvas = document.getElementById("confettiCanvas");
const confettiCtx = confettiCanvas.getContext("2d");
const fireworksCanvas = document.getElementById("fireworksCanvas");
const fireworksCtx = fireworksCanvas.getContext("2d");
const volumeBtn = document.getElementById("volumeBtn");
const volumeSlider = document.getElementById("volumeSlider");
const loader = document.getElementById("loader");

const yesMessage =
  "From now on i want you to be my valentine for the rest of my life,you make my life so special and i have rally enjoyed every jokes and fights that we had,i want this for the rest of my life,i want to spend it with you angel,\"I LOVE YOU SOOO MUCH\".";

const noMessages = [
  "what if i say angel pleaseeee",
  "yes click akadaa jandhuuu",
];

// Typewriter effect
function typeWriter(text, element, speed = 50) {
  let i = 0;
  element.textContent = "";
  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  type();
}

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function showMessage(message, useTypewriter = false) {
  if (useTypewriter) {
    typeWriter(message, answer, 30);
  } else {
    answer.textContent = message;
  }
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
        startFireworks();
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
  showMessage(yesMessage, true);
  makeHearts(24);
  createConfetti();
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

// No button dodge
noBtn.addEventListener("mouseenter", () => {
  const card = noBtn.closest(".card");
  const cardRect = card.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();
  
  const maxX = cardRect.width - btnRect.width - 60;
  const maxY = cardRect.height - btnRect.height - 60;
  
  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;
  
  noBtn.style.position = "absolute";
  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";
});

makeHearts(18);

// Canvas setup
function resizeCanvas() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
  fireworksCanvas.width = window.innerWidth;
  fireworksCanvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// Confetti animation
const confettiPieces = [];

function createConfetti() {
  const colors = ["#ff5da2", "#ff2d84", "#ffb3d9", "#ff69b4", "#ffc0cb"];
  for (let i = 0; i < 150; i++) {
    confettiPieces.push({
      x: Math.random() * confettiCanvas.width,
      y: -10,
      w: Math.random() * 10 + 5,
      h: Math.random() * 15 + 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: Math.random() * 3 + 2,
      speedX: Math.random() * 2 - 1,
      rotation: Math.random() * 360,
      rotationSpeed: Math.random() * 10 - 5,
    });
  }
  animateConfetti();
}

function animateConfetti() {
  if (confettiPieces.length === 0) return;
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiPieces.forEach((p, index) => {
    confettiCtx.save();
    confettiCtx.translate(p.x + p.w / 2, p.y + p.h / 2);
    confettiCtx.rotate((p.rotation * Math.PI) / 180);
    confettiCtx.fillStyle = p.color;
    confettiCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    confettiCtx.restore();
    p.y += p.speedY;
    p.x += p.speedX;
    p.rotation += p.rotationSpeed;
    if (p.y > confettiCanvas.height) {
      confettiPieces.splice(index, 1);
    }
  });
  if (confettiPieces.length > 0) {
    requestAnimationFrame(animateConfetti);
  }
}

// Fireworks animation
const fireworks = [];
const particles = [];
let fireworksActive = false;

function startFireworks() {
  fireworksActive = true;
  createFirework();
  animateFireworks();
  setTimeout(() => {
    fireworksActive = false;
  }, 8000);
}

function createFirework() {
  if (!fireworksActive) return;
  fireworks.push({
    x: Math.random() * fireworksCanvas.width,
    y: fireworksCanvas.height,
    targetY: Math.random() * fireworksCanvas.height * 0.4 + 50,
    speed: 5,
    exploded: false,
  });
  setTimeout(createFirework, Math.random() * 600 + 400);
}

function explode(x, y) {
  const colors = ["#ff5da2", "#ff2d84", "#ffb3d9", "#ffd700", "#fff"];
  for (let i = 0; i < 50; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 5 + 2;
    particles.push({
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  }
}

function animateFireworks() {
  if (!fireworksActive && fireworks.length === 0 && particles.length === 0) {
    fireworksCtx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);
    return;
  }
  fireworksCtx.fillStyle = "rgba(0, 0, 0, 0.1)";
  fireworksCtx.fillRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);
  
  fireworks.forEach((fw, index) => {
    if (!fw.exploded) {
      fw.y -= fw.speed;
      fireworksCtx.fillStyle = "#fff";
      fireworksCtx.fillRect(fw.x - 2, fw.y - 2, 4, 4);
      if (fw.y <= fw.targetY) {
        fw.exploded = true;
        explode(fw.x, fw.y);
        fireworks.splice(index, 1);
      }
    }
  });
  
  particles.forEach((p, index) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.1;
    p.life -= 0.01;
    if (p.life <= 0) {
      particles.splice(index, 1);
    } else {
      fireworksCtx.fillStyle = p.color;
      fireworksCtx.globalAlpha = p.life;
      fireworksCtx.fillRect(p.x - 2, p.y - 2, 4, 4);
      fireworksCtx.globalAlpha = 1;
    }
  });
  
  requestAnimationFrame(animateFireworks);
}

// Volume controls
bgMusic.volume = 0.7;
volumeSlider.value = 70;

volumeSlider.addEventListener("input", (e) => {
  const value = e.target.value;
  bgMusic.volume = value / 100;
  updateVolumeIcon(value);
});

volumeBtn.addEventListener("click", () => {
  if (bgMusic.muted) {
    bgMusic.muted = false;
    volumeSlider.value = bgMusic.volume * 100;
    updateVolumeIcon(volumeSlider.value);
  } else {
    bgMusic.muted = true;
    volumeBtn.textContent = "🔇";
  }
});

function updateVolumeIcon(value) {
  if (value == 0) {
    volumeBtn.textContent = "🔇";
  } else if (value < 50) {
    volumeBtn.textContent = "🔉";
  } else {
    volumeBtn.textContent = "🔊";
  }
}

// Play background music from the beginning
bgMusic.play().catch(err => console.log("Audio autoplay blocked:", err));

// Loading animation
window.addEventListener("load", () => {
  setTimeout(() => {
    loader.classList.add("fade-out");
    setTimeout(() => {
      loader.style.display = "none";
    }, 500);
  }, 1500);
});
