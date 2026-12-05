(() => {
  const experience = document.querySelector('#experience');
  const envelopeStage = document.querySelector('#envelope-stage');
  const envelopeButton = document.querySelector('#open-envelope');
  const openPrompt = document.querySelector('#open-prompt');
  const invitationReveal = document.querySelector('#invitation-reveal');
  const continueButton = document.querySelector('#continue-button');
  const checkpoint = document.querySelector('#phase-checkpoint');
  const checkpointTitle = checkpoint.querySelector('.checkpoint__title');
  const letterEntry = document.querySelector('#letter-entry');
  const letterChapter = document.querySelector('#birthday-letter');
  const letterTitle = document.querySelector('#letter-title');
  const memoriesEntry = document.querySelector('#memories-entry');
  const memoriesGate = document.querySelector('#memories-gate');
  const memoriesGateTitle = document.querySelector('#memories-gate-title');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let state = 'invitation';

  function revealInvitation() {
    if (state !== 'opening') return;
    state = 'revealed';
    experience.dataset.state = state;
    openPrompt.hidden = true;
    invitationReveal.hidden = false;
    continueButton.focus({ preventScroll: true });
  }

  function openInvitation() {
    if (state !== 'invitation') return;
    state = 'opening';
    experience.dataset.state = state;
    envelopeButton.disabled = true;
    envelopeButton.setAttribute('aria-expanded', 'true');
    envelopeStage.classList.add('is-opening');

    if (reducedMotion.matches) {
      envelopeStage.classList.add('is-open');
      revealInvitation();
    }
  }

  function showCheckpoint() {
    if (state !== 'revealed') return;
    state = 'checkpoint';
    experience.dataset.state = state;
    invitationReveal.hidden = true;
    checkpoint.hidden = false;
    checkpointTitle.focus({ preventScroll: true });
  }

  function enterBirthdayLetter() {
    if (state !== 'checkpoint') return;
    state = 'letter';
    experience.dataset.state = state;
    document.querySelector('.opening').hidden = true;
    letterChapter.hidden = false;
    letterChapter.classList.add('is-entering');
    letterTitle.focus({ preventScroll: true });
  }

  function showMemoriesBoundary() {
    if (state !== 'letter') return;
    state = 'memories-boundary';
    experience.dataset.state = state;
    letterChapter.hidden = true;
    memoriesGate.hidden = false;
    memoriesGateTitle.focus({ preventScroll: true });
  }

  envelopeStage.querySelector('.envelope__flap').addEventListener('animationend', (event) => {
    if (event.animationName !== 'flap-open') return;
    envelopeStage.classList.add('is-open');
    revealInvitation();
  });

  envelopeButton.addEventListener('click', openInvitation);
  continueButton.addEventListener('click', showCheckpoint);
  letterEntry.addEventListener('click', enterBirthdayLetter);
  memoriesEntry.addEventListener('click', showMemoriesBoundary);
})();
