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
  const proposalEntry = document.querySelector('#proposal-entry');
  const proposalChapter = document.querySelector('#proposal-chapter');
  const proposalTitle = document.querySelector('#proposal-title');
  const proposalEnvelopeStage = document.querySelector('#proposal-envelope-stage');
  const proposalEnvelopeButton = document.querySelector('#open-proposal-envelope');
  const proposalEnvelopeFlap = proposalEnvelopeStage.querySelector('.envelope__flap');
  const proposalReveal = document.querySelector('#proposal-reveal');
  const proposalAnswerForm = document.querySelector('form[name="proposal-answer"]');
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

  function enterProposalChapter() {
    if (state !== 'music') return;
    state = 'proposal-transitioning';
    experience.dataset.state = state;
    if (reducedMotion.matches) {
      revealProposalChapter();
      return;
    }
    musicChapter.classList.add('is-leaving');
  }

  function revealProposalChapter() {
    if (state !== 'proposal-transitioning') return;
    state = 'proposal';
    experience.dataset.state = state;
    musicChapter.hidden = true;
    proposalChapter.hidden = false;
    proposalChapter.classList.add('is-entering');
    proposalTitle.focus({ preventScroll: true });
  }

  function revealProposal() {
    if (state !== 'proposal-opening') return;
    state = 'proposal-revealed';
    experience.dataset.state = state;
    proposalEnvelopeStage.classList.add('is-open');
    proposalReveal.hidden = false;
    document.querySelector('#proposal-copy').focus({ preventScroll: true });
  }

  function openProposalEnvelope() {
    if (state !== 'proposal') return;
    state = 'proposal-opening';
    experience.dataset.state = state;
    proposalEnvelopeButton.disabled = true;
    proposalEnvelopeButton.setAttribute('aria-expanded', 'true');
    if (reducedMotion.matches) {
      revealProposal();
      return;
    }
    proposalEnvelopeStage.classList.add('is-opening');
  }

  function chooseProposalResponse(event) {
    if (state !== 'proposal-revealed') return;
    state = 'closing-transitioning';
    experience.dataset.state = state;
    window.dispatchEvent(new CustomEvent('rainy-nights:proposal-answer', {
      detail: { answer: event.currentTarget.dataset.proposalResponse },
    }));
    if (reducedMotion.matches) {
      finishClosingHandoff();
      return;
    }
    proposalChapter.classList.add('is-leaving');
  }

  function submitProposalAnswer(event) {
    const answer = event.detail?.answer;
    if (!['yes', 'no'].includes(answer)) return;

    const fields = new FormData(proposalAnswerForm);
    fields.set('answer', answer.toUpperCase());
    const body = new URLSearchParams(fields).toString();
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
      keepalive: true,
    }).catch(() => {});
  }

  function finishClosingHandoff() {
    if (state !== 'closing-transitioning') return;
    state = 'closing';
    experience.dataset.state = state;
    proposalChapter.hidden = true;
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
    revealProposalChapter();
  });

  proposalEnvelopeFlap.addEventListener('animationend', (event) => {
    if (event.animationName !== 'flap-open') return;
    revealProposal();
  });

  envelopeButton.addEventListener('click', openEnvelope);
  memoriesEntry.addEventListener('click', enterMemoriesGallery);
  window.addEventListener('rainy-nights:music-enter', enterMusicChapter);
  proposalEntry.addEventListener('click', enterProposalChapter);
  proposalEnvelopeButton.addEventListener('click', openProposalEnvelope);
  proposalReveal.querySelectorAll('.proposal-choice').forEach((choice) => {
    choice.addEventListener('click', chooseProposalResponse);
  });
  proposalChapter.addEventListener('animationend', (event) => {
    if (event.target !== proposalChapter || event.animationName !== 'chapter-dissolve') return;
    finishClosingHandoff();
  });
  window.addEventListener('rainy-nights:proposal-answer', submitProposalAnswer);
  window.addEventListener('rainy-nights:closing-enter', revealClosingChapter);
})();
