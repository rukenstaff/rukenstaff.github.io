const languageToggle = document.querySelector('#languageToggle');
const translatedElements = [...document.querySelectorAll('[data-i18n]')];
const translations = window.RUKEN_TRANSLATIONS;
const badiniContent = new Map(translatedElements.map((element) => [element, [...element.childNodes].map((node) => node.cloneNode(true))]));
const altElements = [...document.querySelectorAll('[data-i18n-alt]')];
const badiniAlt = new Map(altElements.map((element) => [element, element.alt]));
const ariaElements = [...document.querySelectorAll('[data-i18n-aria], .image-button')];
const badiniAria = new Map(ariaElements.map((element) => [element, element.getAttribute('aria-label')]));
const badiniTitle = document.title;
const description = document.querySelector('meta[name="description"]');
const badiniDescription = description.content;

function setLanguage(language) {
  const isBadini = language === 'kmr-Arab';
  const english = translations.en;
  translatedElements.forEach((element) => {
    if (isBadini) element.replaceChildren(...badiniContent.get(element).map((node) => node.cloneNode(true)));
    else element.textContent = english[element.dataset.i18n];
  });
  altElements.forEach((element) => { element.alt = isBadini ? badiniAlt.get(element) : english[element.dataset.i18nAlt]; });
  ariaElements.forEach((element) => {
    const label = isBadini ? badiniAria.get(element) :
      element.classList.contains('image-button') ? english.viewImage + ': ' + english[element.dataset.category] : english[element.dataset.i18nAria];
    element.setAttribute('aria-label', label);
  });
  document.documentElement.lang = isBadini ? 'kmr-Arab' : 'en';
  document.documentElement.dir = isBadini ? 'rtl' : 'ltr';
  document.title = isBadini ? badiniTitle : 'Ruken Staff | ' + english.weddingPhotography;
  description.content = isBadini ? badiniDescription : 'Ruken Staff — ' + english.contactDescription;
  languageToggle.querySelector('img').src = isBadini ? 'images/uk-flag.svg' : 'images/kurdistan-flag.svg';
  languageToggle.querySelector('span').textContent = isBadini ? 'EN' : 'KU';
  languageToggle.lang = isBadini ? 'en' : 'kmr-Arab';
  languageToggle.setAttribute('aria-label', isBadini ? 'Switch to English' : 'Switch to Kurdish Bahdini');
}

languageToggle.addEventListener('click', () => setLanguage(document.documentElement.lang === 'en' ? 'kmr-Arab' : 'en'));
languageToggle.hidden = false;

const dialog = document.querySelector('#imageDialog');
const dialogImage = dialog.querySelector('img');
const closeButton = dialog.querySelector('.dialog-close');
let previousFocus;

document.querySelectorAll('.image-button').forEach((button) => {
  button.addEventListener('click', () => {
    previousFocus = button;
    dialogImage.src = button.dataset.image;
    dialogImage.alt = button.querySelector('img').alt;
    dialog.showModal();
    document.body.classList.add('dialog-open');
    closeButton.focus();
  });
});

closeButton.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  previousFocus?.focus();
});

const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }, { threshold: .1, rootMargin: '0px 0px 40px 0px' });
  reveals.forEach((element) => observer.observe(element));
} else {
  reveals.forEach((element) => element.classList.add('visible'));
}

// Edit album titles, covers, and photo paths here.
const ALBUMS = [
  {
    title: "ئەلبومەکێ ژێ بگرە",
    cover: "images/album/album-02-01.jpg",
    photos: [
      "images/album/album-02-01.jpg",
      "images/album/album-02-02.jpg",
      "images/album/album-02-03.jpg",
      "images/album/album-02-04.jpg",
      "images/album/album-02-05.jpg",
      "images/album/album-02-06.jpg",
      "images/album/album-02-07.jpg",
      "images/album/album-02-08.jpg",
      "images/album/album-02-09.jpg",
      "images/album/album-02-10.jpg",
      "images/album/album-02-11.jpg",
      "images/album/album-02-12.jpg",
      "images/album/album-02-13.jpg",
      "images/album/album-02-14.jpg",
      "images/album/album-02-15.jpg",
      "images/album/album-02-16.jpg",
      "images/album/album-02-17.jpg",
      "images/album/album-02-18.jpg",
      "images/album/album-02-19.jpg",
      "images/album/album-02-20.jpg",
      "images/album/album-02-21.jpg",
      "images/album/album-02-22.jpg",
      "images/album/album-02-23.jpg",
      "images/album/album-02-24.jpg",
      "images/album/album-02-25.jpg",
      "images/album/album-02-26.jpg",
      "images/album/album-02-27.jpg",
      "images/album/album-02-28.jpg",
      "images/album/album-02-29.jpg",
      "images/album/album-02-30.jpg",
      "images/album/album-02-31.jpg",
      "images/album/album-02-32.jpg",
      "images/album/album-02-33.jpg",
      "images/album/album-02-34.jpg",
      "images/album/album-02-35.jpg",
      "images/album/album-02-36.jpg"
    ]
  }
];

(() => {
  const section = document.querySelector("#albums");
  if (!section) return;

  const grid = section.querySelector("[data-album-grid]");
  const viewer = section.querySelector("[data-album-viewer]");
  const viewerTitle = section.querySelector("[data-viewer-title]");
  const counter = section.querySelector("[data-viewer-counter]");
  const image = section.querySelector("[data-viewer-image]");
  const stage = section.querySelector("[data-viewer-stage]");
  const closeButton = section.querySelector("[data-viewer-close]");
  const previousButton = section.querySelector("[data-viewer-previous]");
  const nextButton = section.querySelector("[data-viewer-next]");
  const digits = new Intl.NumberFormat("en");
  const bodyStyleProperties = ["position", "top", "left", "right", "width"];

  let activeAlbum = null;
  let activeIndex = 0;
  let returnFocus = null;
  let savedScrollY = 0;
  let savedBodyStyles = null;
  let closeTimer = 0;
  let touchStartX = null;

  function makeCard(album, index) {
    const article = document.createElement("article");
    article.className = "album-card";

    const button = document.createElement("button");
    button.className = "album-card-cover";
    button.type = "button";
    button.setAttribute("aria-label", album.title);

    const cover = document.createElement("img");
    cover.src = album.cover;
    cover.alt = album.title;
    cover.loading = "lazy";
    cover.decoding = "async";

    const mark = document.createElement("span");
    mark.className = "album-card-mark";
    mark.append("Ruken ");
    const staff = document.createElement("i");
    staff.textContent = "Staff";
    mark.append(staff);

    button.append(cover, mark);
    button.addEventListener("click", () => openAlbum(album, button));

    const caption = document.createElement("div");
    caption.className = "album-card-caption";
    const title = document.createElement("h3");
    title.textContent = album.title;
    const count = document.createElement("span");
    count.className = "album-card-count";
    count.textContent = `${digits.format(album.photos.length)} وێنە`;
    caption.append(title, count);
    article.append(button, caption);
    article.dataset.albumIndex = String(index);
    return article;
  }

  ALBUMS.forEach((album, index) => {
    if (!album.title || !album.cover || !Array.isArray(album.photos) || album.photos.length === 0) {
      throw new Error(`Album at index ${index} needs a title, cover, and at least one photo.`);
    }
    grid.append(makeCard(album, index));
  });

  function showPhoto(index) {
    activeIndex = (index + activeAlbum.photos.length) % activeAlbum.photos.length;
    image.src = activeAlbum.photos[activeIndex];
    image.alt = `${activeAlbum.title}، وێنە ${digits.format(activeIndex + 1)}`;
    counter.textContent = `${digits.format(activeIndex + 1)} / ${digits.format(activeAlbum.photos.length)}`;
  }

  function lockPageScroll() {
    savedScrollY = window.scrollY;
    savedBodyStyles = Object.fromEntries(bodyStyleProperties.map((property) => [
      property,
      {
        value: document.body.style.getPropertyValue(property),
        priority: document.body.style.getPropertyPriority(property)
      }
    ]));

    document.body.style.position = "fixed";
    document.body.style.top = `-${savedScrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
  }

  function unlockPageScroll() {
    if (!savedBodyStyles) return;

    bodyStyleProperties.forEach((property) => {
      const saved = savedBodyStyles[property];
      if (saved.value) document.body.style.setProperty(property, saved.value, saved.priority);
      else document.body.style.removeProperty(property);
    });

    savedBodyStyles = null;
    window.scrollTo(0, savedScrollY);
  }

  function openAlbum(album, button) {
    if (activeAlbum) return;

    window.clearTimeout(closeTimer);
    activeAlbum = album;
    returnFocus = button;
    viewerTitle.textContent = album.title;
    viewer.hidden = false;
    viewer.setAttribute("aria-hidden", "false");
    lockPageScroll();
    showPhoto(0);

    window.requestAnimationFrame(() => {
      if (!activeAlbum) return;
      viewer.classList.add("is-visible");
      closeButton.focus();
    });
  }

  function closeAlbum() {
    if (!activeAlbum) return;

    activeAlbum = null;
    viewer.classList.remove("is-visible");
    viewer.setAttribute("aria-hidden", "true");
    unlockPageScroll();

    if (returnFocus) {
      returnFocus.focus({ preventScroll: true });
      returnFocus = null;
    }

    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      if (!activeAlbum) viewer.hidden = true;
    }, 250);
  }

  function stepPhoto(amount) {
    if (activeAlbum) showPhoto(activeIndex + amount);
  }

  closeButton.addEventListener("click", closeAlbum);
  previousButton.addEventListener("click", () => stepPhoto(-1));
  nextButton.addEventListener("click", () => stepPhoto(1));

  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) closeAlbum();
  });

  document.addEventListener("keydown", (event) => {
    if (!activeAlbum) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeAlbum();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepPhoto(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      stepPhoto(1);
    } else if (event.key === "Tab") {
      const buttons = [closeButton, previousButton, nextButton];
      const first = buttons[0];
      const last = buttons[buttons.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  stage.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });

  stage.addEventListener("touchend", (event) => {
    if (touchStartX === null) return;

    const distance = event.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(distance) < 45) return;
    stepPhoto(distance > 0 ? -1 : 1);
  }, { passive: true });
})();
