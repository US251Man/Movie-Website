const arrows = document.querySelectorAll(".arrow");
const movieLists = document.querySelectorAll(".movie-list");

arrows.forEach((arrow, i) => {
  const itemNumber = movieLists[i].querySelectorAll("img").length;
  let clickCounter = 0;
  arrow.addEventListener("click", () => {
    const ratio = Math.floor(window.innerWidth / 270);
    clickCounter++;
    if (itemNumber - (4 + clickCounter) + (4 - ratio) >= 0) {
      movieLists[i].style.transform = `translateX(${
        movieLists[i].computedStyleMap().get("transform")[0].x.value - 300
      }px)`;
    } else {
      movieLists[i].style.transform = "translateX(0)";
      clickCounter = 0;
    }
  });

  console.log(Math.floor(window.innerWidth / 270));
});

//TOGGLE
const ball = document.querySelector(".toggle-ball");
const items = document.querySelectorAll(
  ".container,.movie-list-title,.navbar-container,.sidebar,.left-menu-icon,.toggle",
);

ball.addEventListener("click", () => {
  items.forEach((item) => {
    item.classList.toggle("active");
  });
  ball.classList.toggle("active");
});

/* =========================
   VIDEO POPUP CORE
========================= */

const openBtns = document.querySelectorAll(".open-video-btn");

const popup = document.getElementById("videoPopup");

const closeBtn = document.getElementById("closeVideoPopup");

const video = document.getElementById("popupVideo");

/* OPEN POPUP */
openBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    popup.style.display = "flex";
    document.body.style.overflow = "hidden";
  });
});

/* CLOSE POPUP */
function closePopup() {
  popup.style.display = "none";

  video.pause();
  video.currentTime = 0;

  document.body.style.overflow = "auto";
}

closeBtn.addEventListener("click", closePopup);

/* CLICK OUTSIDE CLOSE */
window.addEventListener("click", (e) => {
  if (e.target === popup) {
    closePopup();
  }
});

const actionIcon = document.getElementById("videoActionIcon");

/* SHOW ICON FUNCTION */
function showActionIcon(type) {
  actionIcon.innerHTML =
    type === "play"
      ? '<i class="fa-solid fa-play"></i>'
      : '<i class="fa-solid fa-pause"></i>';

  actionIcon.classList.add("show");

  setTimeout(() => {
    actionIcon.classList.remove("show");
  }, 900);
}

/* WHEN VIDEO PLAYS */
video.addEventListener("play", () => {
  showActionIcon("play");
});

/* WHEN VIDEO PAUSES */
video.addEventListener("pause", () => {
  showActionIcon("pause");
});
