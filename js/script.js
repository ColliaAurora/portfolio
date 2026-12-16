const swiper = new Swiper(".swiper", {
  // Optional parameters
  loop: true,
  //   mousewheel: true,

  //   Wenn die Zeile effect gelöscht/auskommentiert ist, werden die Slides horizontal bewegt
  //   Mit der Zeile werden sie überblendet
  //   effect: "fade",
  //   fadeEffect: {
  //     crossFade: true,
  //   },
  speed: 1,

  keyboard: {
    enabled: true,
  },

  pagination: {
    el: ".swiper-pagination",
    type: "fraction",
  },
});

const swiperWrapper = document.querySelector(".swiper-wrapper");
const backToStartButton = document.querySelector(".back-to-start");
const languageButtons = document.querySelectorAll(".language-button");
const localizedImages = document.querySelectorAll(
  "img[data-de-src][data-fr-src]",
);
const name = document.querySelector(".name");
let previousSlide = null;

backToStartButton.addEventListener("click", () => {
  swiper.slideToLoop(0);
});

function setLanguage(language) {
  localizedImages.forEach((image) => {
    image.src = image.dataset[`${language}Src`];
  });

  languageButtons.forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.language === language),
    );
  });

  document.documentElement.lang = language;
  backToStartButton.textContent = backToStartButton.dataset[`${language}Label`];
  backToStartButton.setAttribute(
    "aria-label",
    language === "fr" ? "Retour à la première page" : "Zur ersten Seite",
  );
  swiper.update();
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.language);
  });
});

swiperWrapper.addEventListener("click", (event) => {
  // Klicks auf Bedienelemente innerhalb des Wrappers sollen nicht navigieren.
  if (event.target.closest("a, button")) return;

  const containerWidth = swiper.el.clientWidth;
  const clickX = event.clientX - swiper.el.getBoundingClientRect().left;

  if (clickX < containerWidth / 2) {
    swiper.slidePrev();
  } else {
    swiper.slideNext();
  }
});

name.addEventListener("click", (event) => {
  event.preventDefault();

  if (previousSlide === null) {
    previousSlide = swiper.realIndex;
    swiper.el.classList.add("about-open");
    name.classList.add("is-about-open");
    const aboutSlide = swiper.slides.find(
      (slide) => slide.dataset.hash === "ueber",
    );
    swiper.slideToLoop(Number(aboutSlide.dataset.swiperSlideIndex));
    return;
  }

  const slideToRestore = previousSlide;
  previousSlide = null;
  swiper.el.classList.remove("about-open");
  name.classList.remove("is-about-open");
  swiper.slideToLoop(slideToRestore);
});
