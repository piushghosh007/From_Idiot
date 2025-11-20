function handleResponse(response) {
  const responseDiv = document.getElementById("response");
  const buttons = document.querySelectorAll(".btn");

  buttons.forEach((btn) => (btn.style.display = "none"));
  responseDiv.style.display = "block";

  if (response === "yes") {
    responseDiv.innerHTML =
      "🎉 That's amazing! I'm so happy! 💕";
  } else {
    responseDiv.innerHTML =
      "😊 I knew you'd pick this one... Let again spark the life 💖";
  }

  // Create celebration hearts
  for (let i = 0; i < 20; i++) {
    createFloatingHeart();
  }
}

function createFloatingHeart() {
  const heart = document.createElement("div");
  heart.innerHTML = "💖";
  heart.style.position = "fixed";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.bottom = "-50px";
  heart.style.fontSize = Math.random() * 20 + 20 + "px";
  heart.style.zIndex = "9999";
  heart.style.transition = "all 3s ease-out";
  heart.style.pointerEvents = "none";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.style.bottom = "120vh";
    heart.style.opacity = "0";
    heart.style.transform = "rotate(360deg)";
  }, 100);

  setTimeout(() => {
    heart.remove();
  }, 3100);
}

let musicPlaying = false;
function toggleMusic() {
  const music = document.getElementById("bgMusic");
  const icon = document.getElementById("musicIcon");

  if (musicPlaying) {
    music.pause();
    icon.innerHTML = "🎵";
    musicPlaying = false;
  } else {
    // Note: You'll need to add a music file for this to work
    // music.play().catch(e => console.log('Add a music file to enable audio'));
    icon.innerHTML = "🔇";
    musicPlaying = true;
    alert(
      "To add background music, replace the audio source in the HTML with your romantic music file! 🎵"
    );
  }
}

// Scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = "fadeInUp 1s ease forwards";
    }
  });
}, observerOptions);

document.querySelectorAll(".reason-card, .memory-card").forEach((card) => {
  observer.observe(card);
});
