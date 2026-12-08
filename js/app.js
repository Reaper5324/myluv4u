(() => {
  const experience = document.querySelector('#experience');
  const opening = document.querySelector('.opening');
  const envelopeStage = document.querySelector('#envelope-stage');
  const envelopeButton = document.querySelector('#open-envelope');
  const envelopeFlap = envelopeStage.querySelector('.envelope__flap');
  const letterChapter = document.querySelector('#birthday-letter');
  const letterTitle = document.querySelector('#letter-title');
  const memoriesEntry = document.querySelector('#memories-entry');
  const galleryChapter = document.querySelector('#memories-gallery');
  const galleryTitle = document.querySelector('#memories-title');
  const musicChapter = document.querySelector('#music-chapter');
  const musicTitle = document.querySelector('#music-title');
  const closingChapter = document.querySelector('#closing-chapter');
  const closingTitle = document.querySelector('#closing-title');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let state = 'invitation';

  function revealLetter() {
    if (state !== 'opening' && state !== 'transitioning') return;
    state = 'letter';
    experience.dataset.state = state;
    opening.hidden = true;
    letterChapter.hidden = false;
    letterChapter.classList.add('is-entering');
    letterTitle.focus({ preventScroll: true });
  }

  function openEnvelope() {
    if (state !== 'invitation') return;
    envelopeButton.disabled = true;
    envelopeButton.setAttribute('aria-expanded', 'true');

    if (reducedMotion.matches) {
      state = 'opening';
      experience.dataset.state = state;
      envelopeStage.classList.add('is-open');
      revealLetter();
      return;
    }

    state = 'opening';
    experience.dataset.state = state;
    envelopeStage.classList.add('is-opening');
  }

  function beginDreamyTransition() {
    if (state !== 'opening') return;
    state = 'transitioning';
    experience.dataset.state = state;
    opening.classList.add('is-leaving');
  }

  function enterMemoriesGallery() {
    if (state !== 'letter') return;
    state = 'memories-transitioning';
    experience.dataset.state = state;
    if (reducedMotion.matches) {
      revealMemoriesGallery();
      return;
    }
    letterChapter.classList.add('is-leaving');
  }

  function revealMemoriesGallery() {
    if (state !== 'memories-transitioning') return;
    state = 'gallery';
    experience.dataset.state = state;
    letterChapter.hidden = true;
    galleryChapter.hidden = false;
    galleryChapter.classList.add('is-entering');
    galleryTitle.focus({ preventScroll: true });
    window.dispatchEvent(new Event('rainy-nights:gallery-enter'));
  }

  function enterMusicChapter() {
    if (state !== 'gallery') return;
    state = 'music-transitioning';
    experience.dataset.state = state;
    if (reducedMotion.matches) {
      revealMusicChapter();
      return;
    }
    galleryChapter.classList.add('is-leaving');
  }

  function revealMusicChapter() {
    if (state !== 'music-transitioning') return;
    state = 'music';
    experience.dataset.state = state;
    galleryChapter.hidden = true;
    musicChapter.hidden = false;
    musicChapter.classList.add('is-entering');
    musicTitle.focus({ preventScroll: true });
  }

  function enterClosingChapter() {
    if (state !== 'music') return;
    state = 'closing-transitioning';
    experience.dataset.state = state;
    if (reducedMotion.matches) {
      finishClosingHandoff();
      return;
    }
    musicChapter.classList.add('is-leaving');
  }

  function finishClosingHandoff() {
    if (state !== 'closing-transitioning') return;
    state = 'closing';
    experience.dataset.state = state;
    musicChapter.hidden = true;
    window.dispatchEvent(new Event('rainy-nights:closing-enter'));
  }

  function revealClosingChapter() {
    if (state !== 'closing') return;
    closingChapter.hidden = false;
    closingChapter.classList.add('is-entering');
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    closingTitle.focus({ preventScroll: true });
  }

  envelopeFlap.addEventListener('animationend', (event) => {
    if (event.animationName !== 'flap-open') return;
    envelopeStage.classList.add('is-open');
    beginDreamyTransition();
  });

  opening.addEventListener('animationend', (event) => {
    if (event.target !== opening || event.animationName !== 'chapter-dissolve') return;
    revealLetter();
  });

  letterChapter.addEventListener('animationend', (event) => {
    if (event.target !== letterChapter || event.animationName !== 'chapter-dissolve') return;
    revealMemoriesGallery();
  });

  galleryChapter.addEventListener('animationend', (event) => {
    if (event.target !== galleryChapter || event.animationName !== 'chapter-dissolve') return;
    revealMusicChapter();
  });

  musicChapter.addEventListener('animationend', (event) => {
    if (event.target !== musicChapter || event.animationName !== 'chapter-dissolve') return;
    finishClosingHandoff();
  });

  envelopeButton.addEventListener('click', openEnvelope);
  memoriesEntry.addEventListener('click', enterMemoriesGallery);
  window.addEventListener('rainy-nights:music-enter', enterMusicChapter);
  document.querySelector('#closing-entry').addEventListener('click', enterClosingChapter);
  window.addEventListener('rainy-nights:closing-enter', revealClosingChapter);
})();
