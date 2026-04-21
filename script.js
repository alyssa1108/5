const song = document.getElementById("song");

/* ---------- AUTO PLAY WHEN PAGE OPENS ---------- */
window.addEventListener("load", () => {
  song.volume = 0.45;

  song.play().catch(() => {
    /* if browser blocks autoplay, play on first click */
    document.addEventListener("click", firstPlay, { once: true });
  });
});

function firstPlay() {
  song.play();
}

/* ---------- LOGIN ---------- */
function login() {
  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value.trim();
  const error = document.getElementById("error");

  if (user === "JoashManicum" && pass === "07/10/02") {
    document.getElementById("cover").style.display = "none";
    document.getElementById("page").style.display = "flex";
    error.textContent = "";
  } else {
    error.textContent = "Incorrect details. Try again.";
  }
}

/* ---------- MUSIC BUTTON ---------- */
function toggleMusic() {
  if (song.paused) {
    song.play();
  } else {
    song.pause();
  }
}