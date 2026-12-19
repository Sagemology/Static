const welcomeScene = document.querySelector("#welcome-scene");
const welcomeContent = document.querySelector("#welcome-content");
const sunflowerButton = document.querySelector("#sunflower-button");
const bloomHint = document.querySelector("#bloom-hint");
const affectionLine = document.querySelector("#affection-line");
const continueButton = document.querySelector("#continue-button");
const photoPage = document.querySelector("#photo-page");
const photoTitle = document.querySelector("#photo-title");
const backButton = document.querySelector("#back-button");
const memoryNextButton = document.querySelector("#memory-next-button");
const memoriesPage = document.querySelector("#memories-page");
const memoriesTitle = document.querySelector("#memories-title");
const memoryBackButton = document.querySelector("#memory-back-button");
const letterNextButton = document.querySelector("#letter-next-button");
const letterPage = document.querySelector("#letter-page");
const letterTitle = document.querySelector("#letter-title");
const letterBackButton = document.querySelector("#letter-back-button");
const lilyTransition = document.querySelector("#lily-transition");
const petalFlightLayer = document.querySelector("#petal-flight-layer");
const backgroundMusic = document.querySelector("#background-music");
const musicToggleButtons = [...document.querySelectorAll(".music-toggle")];
const memoryVideos = [...document.querySelectorAll(".memory-video")];

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const transitionDuration = prefersReducedMotion ? 40 : 650;

document.querySelectorAll(".thought-card").forEach((card) => {
  const flowerButton = card.querySelector(".flower-trigger");
  const thought = card.querySelector(".thought-line");

  const toggleThought = () => {
    const shouldReveal = thought.hidden;
    card.classList.toggle("is-revealed", shouldReveal);
    flowerButton.classList.toggle("is-bloomed", shouldReveal);
    flowerButton.setAttribute("aria-expanded", String(shouldReveal));
    flowerButton.setAttribute("aria-label", shouldReveal ? "Hide this thought" : "Bloom the flower to reveal your note");
    flowerButton.title = shouldReveal ? "Tap to hide" : "Tap to reveal";
    thought.hidden = !shouldReveal;
  };

  flowerButton?.addEventListener("click", toggleThought);
  card.addEventListener("click", (event) => {
    if (event.target.closest(".flower-trigger")) return;
    toggleThought();
  });
});

sunflowerButton?.addEventListener("click", () => {
  if (welcomeContent.classList.contains("is-bloomed")) return;

  welcomeContent.classList.add("is-bloomed");
  sunflowerButton.classList.add("is-wiggling");
  sunflowerButton.setAttribute("aria-pressed", "true");
  sunflowerButton.setAttribute("aria-label", "The sunflower has bloomed");
  sunflowerButton.disabled = true;
  bloomHint.textContent = "A little sunshine, just for you.";
  affectionLine.setAttribute("aria-hidden", "false");

  window.setTimeout(() => {
    continueButton.hidden = false;
  }, prefersReducedMotion ? 0 : 1100);

  window.setTimeout(() => sunflowerButton.classList.remove("is-wiggling"), prefersReducedMotion ? 40 : 760);
});

const launchPetals = () => {
  const colors = ["#f3cf58", "#e9b98f", "#efc9bd", "#f7df89", "#e8b75f"];
  const travelPaths = [
    [-46, -31], [-30, -40], [-12, -46], [12, -43], [31, -35], [46, -21],
    [-48, 1], [-34, 17], [-18, 37], [3, 44], [22, 34], [40, 23],
    [-41, -17], [-22, 7], [20, -7], [43, 8], [-5, -27], [9, 25],
  ];

  petalFlightLayer.replaceChildren();
  travelPaths.forEach(([x, y], index) => {
    const petal = document.createElement("span");
    petal.className = "petal-flight";
    petal.style.setProperty("--travel-x", `${x}vw`);
    petal.style.setProperty("--travel-y", `${y}vh`);
    petal.style.setProperty("--turn", `${index % 2 ? 420 : -360}deg`);
    petal.style.setProperty("--size", `${10 + (index % 4) * 2}px`);
    petal.style.setProperty("--petal-color", colors[index % colors.length]);
    petal.style.setProperty("--delay", `${(index % 6) * 35}ms`);
    petalFlightLayer.append(petal);
  });

  window.setTimeout(() => petalFlightLayer.replaceChildren(), 1900);
};

continueButton?.addEventListener("click", () => {
  if (photoPage.classList.contains("is-visible")) return;

  launchPetals();
  welcomeScene.classList.add("is-leaving");
  photoPage.hidden = false;
  requestAnimationFrame(() => photoPage.classList.add("is-visible"));

  window.setTimeout(() => {
    welcomeScene.hidden = true;
    photoTitle.focus({ preventScroll: true });
  }, transitionDuration);
});

backButton?.addEventListener("click", () => {
  welcomeScene.hidden = false;
  requestAnimationFrame(() => welcomeScene.classList.remove("is-leaving"));
  photoPage.classList.remove("is-visible");

  window.setTimeout(() => {
    photoPage.hidden = true;
    continueButton.focus({ preventScroll: true });
  }, transitionDuration);
});

const syncMusicControls = () => {
  const isPlaying = backgroundMusic && !backgroundMusic.paused && !backgroundMusic.ended;
  musicToggleButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(isPlaying));
    button.setAttribute("aria-label", isPlaying ? "Pause background music" : "Play soft background music");
    const label = button.querySelector(".music-label");
    if (label) label.textContent = isPlaying ? "Pause soft music" : "Play soft music";
  });
};

const startBackgroundMusic = () => {
  if (!backgroundMusic) return;
  backgroundMusic.volume = 0.14;
  backgroundMusic.loop = true;
  try {
    const playback = backgroundMusic.play();
    if (playback?.then) playback.then(syncMusicControls).catch(syncMusicControls);
  } catch {
    syncMusicControls();
  }
};

const playMemoryVideos = () => {
  memoryVideos.forEach((video) => {
    video.muted = true;
    video.defaultMuted = true;
    video.volume = 0;
    const playback = video.play();
    if (playback?.catch) playback.catch(() => {});
  });
};

const pauseMemoryVideos = () => memoryVideos.forEach((video) => video.pause());

memoryVideos.forEach((video) => {
  video.muted = true;
  video.defaultMuted = true;
  video.volume = 0;
  video.addEventListener("volumechange", () => {
    if (!video.muted || video.volume > 0) {
      video.muted = true;
      video.volume = 0;
    }
  });
});

memoryNextButton?.addEventListener("click", () => {
  if (memoriesPage.classList.contains("is-visible")) return;

  launchPetals();
  photoPage.classList.add("is-leaving");
  memoriesPage.hidden = false;
  requestAnimationFrame(() => memoriesPage.classList.add("is-visible"));
  startBackgroundMusic();
  playMemoryVideos();

  window.setTimeout(() => {
    photoPage.hidden = true;
    memoriesTitle.focus({ preventScroll: true });
  }, transitionDuration);
});

memoryBackButton?.addEventListener("click", () => {
  pauseMemoryVideos();
  photoPage.hidden = false;
  photoPage.classList.remove("is-leaving");
  requestAnimationFrame(() => memoriesPage.classList.remove("is-visible"));

  window.setTimeout(() => {
    memoriesPage.hidden = true;
    memoryNextButton.focus({ preventScroll: true });
  }, transitionDuration);
});

let lilyTransitionActive = false;

const changeLetterPage = (opening) => {
  if (lilyTransitionActive) return;
  lilyTransitionActive = true;
  const outgoing = opening ? memoriesPage : letterPage;
  const incoming = opening ? letterPage : memoriesPage;
  const focusTarget = opening ? letterTitle : letterNextButton;
  const curtainDuration = prefersReducedMotion ? 80 : 1150;

  lilyTransition.hidden = false;
  if (opening) pauseMemoryVideos();

  window.setTimeout(() => {
    outgoing.classList.remove("is-visible");
    outgoing.hidden = true;
    incoming.scrollTop = 0;
    incoming.hidden = false;
    if (!opening) playMemoryVideos();
    requestAnimationFrame(() => incoming.classList.add("is-visible"));
  }, curtainDuration * 0.45);

  window.setTimeout(() => {
    lilyTransition.hidden = true;
    lilyTransitionActive = false;
    focusTarget.focus({ preventScroll: true });
  }, curtainDuration);
};

letterNextButton?.addEventListener("click", () => changeLetterPage(true));
letterBackButton?.addEventListener("click", () => changeLetterPage(false));

if (backgroundMusic) {
  backgroundMusic.volume = 0.14;
  backgroundMusic.loop = true;

  musicToggleButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      if (backgroundMusic.paused) {
        try {
          await backgroundMusic.play();
        } catch {
          syncMusicControls();
        }
      } else {
        backgroundMusic.pause();
      }
      syncMusicControls();
    });
  });

  backgroundMusic.addEventListener("play", syncMusicControls);
  backgroundMusic.addEventListener("pause", syncMusicControls);
  backgroundMusic.addEventListener("ended", syncMusicControls);
}
