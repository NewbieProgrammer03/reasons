const reasons = [
  "Because you make me smile every day 😊",
  "Because your laugh is contagious 😂",
  "Because you're my favorite adventure partner 🌍",
  "Because you make even the ordinary feel magical ✨",
  "Because I love how caring you are 💕",
  "Because you make my heart skip a beat 💓",
  "Because you inspire me to be a better person 🌟",
  "Because every moment with you is special 🥰"
];

const reasonText = document.getElementById('reason');
const heartBtn = document.getElementById('heartBtn');

// Show a new reason every day based on the date
function getDailyReason() {
  const dayIndex = new Date().getDate() % reasons.length;
  reasonText.textContent = reasons[dayIndex];
}

getDailyReason();

// Simple confetti effect
function createConfetti() {
  const canvas = document.getElementById('confetti');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const confettiCount = 150;
  const confetti = [];

  for (let i = 0; i < confettiCount; i++) {
    confetti.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * confettiCount,
      color: `hsl(${Math.random() * 360}, 100%, 50%)`,
      tilt: Math.random() * 10 - 10,
      tiltAngleIncremental: Math.random() * 0.07 + 0.05,
      tiltAngle: 0
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confetti.forEach((c) => {
      ctx.beginPath();
      ctx.lineWidth = c.r / 2;
      ctx.strokeStyle = c.color;
      ctx.moveTo(c.x + c.tilt + c.r / 4, c.y);
      ctx.lineTo(c.x + c.tilt, c.y + c.tilt + c.r / 4);
      ctx.stroke();
    });
    update();
  }

  function update() {
    confetti.forEach((c, i) => {
      c.tiltAngle += c.tiltAngleIncremental;
      c.y += (Math.cos(c.d) + 3 + c.r / 2) / 2;
      c.tilt = Math.sin(c.tiltAngle) * 15;

      if (c.y > canvas.height) {
        confetti[i] = {
          x: Math.random() * canvas.width,
          y: -10,
          r: c.r,
          d: c.d,
          color: c.color,
          tilt: c.tilt,
          tiltAngleIncremental: c.tiltAngleIncremental,
          tiltAngle: c.tiltAngle
        };
      }
    });
  }

  const interval = setInterval(draw, 20);
  setTimeout(() => clearInterval(interval), 3000); // Stop after 3 seconds
}

// Trigger confetti on click
heartBtn.addEventListener('click', () => {
  getDailyReason();
  createConfetti();
});
