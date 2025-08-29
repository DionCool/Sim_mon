// ตั้งค่าเสียงเพลงให้เบาลง
window.onload = function () {
  let music = document.getElementById("bg-music");
  if (music) {
    music.volume = 0.3; // 30%
  }
};

function startSurprise() {
  document.getElementById("welcome").classList.add("hidden");
  document.getElementById("main").classList.remove("hidden");

  releaseBalloons();

  // ให้เพลงเล่นจริง ๆ หลังจากผู้ใช้กดปุ่ม
  let music = document.getElementById("bg-music");
  if (music) {
    music.muted = false; // เอา mute ออก
    music.play().catch(err => {
      console.log("Autoplay ถูกบล็อก:", err);
    });
  }
}

// ฟังก์ชันปล่อยลูกโป่ง
function releaseBalloons() {
  const balloons = document.getElementById("balloons");
  for (let i = 0; i < 15; i++) {
    let balloon = document.createElement("div");
    balloon.classList.add("balloon");
    balloon.style.left = Math.random() * 100 + "vw";
    balloon.style.background = `hsl(${Math.random() * 360}, 70%, 60%)`;
    balloon.style.animationDuration = (5 + Math.random() * 5) + "s";
    balloons.appendChild(balloon);

    // ลบลูกโป่งเมื่อออกนอกจอ
    setTimeout(() => {
      balloon.remove();
    }, 10000);
  }
  setTimeout(releaseBalloons, 3000);
}

// ฟังก์ชันแสดงกล่องของขวัญ
function showGift() {
  const giftBox = document.getElementById("gift-box");
  const secretMsg = document.getElementById("secret-message");

  if (giftBox && secretMsg) {
    giftBox.classList.add("open");
    secretMsg.classList.remove("hidden");
    secretMsg.classList.add("fade-in");
  }
}
