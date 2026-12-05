(() => {
  const memories = [
    { file: '20261003_135813~2.mp4', type: 'video', width: 720, height: 1280, caption: 'Every journey feels sweeter when it leads me to you.' },
    { file: '740462545_18097501940520979_927149509031057079_n.webp', type: 'image', width: 720, height: 1280, caption: 'You make ordinary moments feel like something special.' },
    { file: '782362354_18104002499520979_2944117332621466409_n.webp', type: 'image', width: 1200, height: 2133, caption: 'A little reminder of how lucky I feel to have you.' },
    { file: '866715778_18113165060520979_6654438467616629502_n.webp', type: 'image', width: 1440, height: 2560, caption: 'With you, even the simplest days become keepsakes.' },
    { file: 'AQMbwpOTRGoscDDClBnV7liBB69pu2vPbQ3HWVjEGR4yo6AVTL1mdCIPA73JXvs_7waaERAvhpfGk5HUqGYA4D9fl2Jjmc4exmWhkb4.mp4', type: 'video', width: 719, height: 1280, caption: 'Some moments are too lovely not to keep close.' },
    { file: 'AQMkpgLHWsD3FoCXFqOx3oCrVvyoujSPOR83WIt1Gq5WdtsGdxk-6YzjtMK_yfmu4ZMWcGaTIEsm8DYS_tW-7giRnIPBb0nlB62-x3Q.mp4', type: 'video', width: 720, height: 1280, caption: 'You make my heart feel right at home.' },
    { file: 'AQMSa30fDZNdoSKCTeNw0_KuzXiYgGHD7GfHY2_gvImbvxhHkKbNmfCoB-l3L1w8Coqcw9XfvSPqjJCcB0J8b3ptXbfVVgzw7gu-sls.mp4', type: 'video', width: 720, height: 1280, caption: 'If I could replay a feeling, it would be being with you.' },
    { file: 'AQMUVFzlMoQvQ2gX55TrmjRqfkshD4v4yTXu8DOMu93My26XLPPpc8d_RtJRD4kOUO61CUkfu4MqZBpX_2GPh1Xg7W6a5HK_GUMNTvg.mp4', type: 'video', width: 720, height: 1280, caption: 'Even from far away, you stay close to my heart.' },
    { file: 'AQMza6FrpmTU94N7BUwjVm9gowtzc9nJ4x7DGXEs-5vTO7KzDvh4Kv-duRur0OuagCSs2TJ3GgHEQja3sl8Zcia2f-ikFptk0NCgxCg.mp4', type: 'video', width: 720, height: 1280, caption: 'This is one more piece of a story I treasure.' },
    { file: 'AQNIsBwHpA0YcGiAjS0EfxPoVyfuGiSRuOrs5rk1lbSOIX_3ulj1ocXnYre5C8SqSX-JJC_ihTttNfBhDoIJc-FZiF2vOXN9aK2rg3w.mp4', type: 'video', width: 720, height: 1280, caption: 'My favorite memories are still the ones we have yet to make.' },
  ];

  const viewport = document.querySelector('#gallery-viewport');
  const caption = document.querySelector('#gallery-caption');
  const position = document.querySelector('#gallery-position');
  const currentPosition = document.querySelector('#gallery-current');
  const totalPosition = document.querySelector('#gallery-total');
  const previousButton = document.querySelector('#previous-memory');
  const nextButton = document.querySelector('#next-memory');
  const musicEntry = document.querySelector('#music-entry');
  const galleryFrame = document.querySelector('#gallery-frame');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let currentIndex = 0;
  let nextIndex = 0;
  let galleryReady = false;
  let isSwitching = false;
  let switchPhase = 'idle';
  let hasEntered = false;
  let mediaResizeObserver;

  function setControls() {
    previousButton.disabled = !galleryReady || isSwitching || currentIndex === 0;
    nextButton.disabled = !galleryReady || isSwitching || currentIndex === memories.length - 1;
    musicEntry.disabled = !galleryReady || isSwitching;
  }

  function showMediaError() {
    const message = document.createElement('p');
    message.className = 'gallery-error';
    message.setAttribute('role', 'alert');
    message.textContent = 'This memory could not be loaded. Choose another page to continue.';
    viewport.replaceChildren(message);
  }

  function fitMedia(media, fallbackWidth, fallbackHeight) {
    const sourceWidth = media.videoWidth || media.naturalWidth || fallbackWidth;
    const sourceHeight = media.videoHeight || media.naturalHeight || fallbackHeight;
    const availableWidth = viewport.clientWidth;
    const availableHeight = viewport.clientHeight;
    if (!sourceWidth || !sourceHeight || !availableWidth || !availableHeight) return;

    const scale = Math.min(availableWidth / sourceWidth, availableHeight / sourceHeight);
    media.style.width = `${Math.floor(sourceWidth * scale)}px`;
    media.style.height = `${Math.floor(sourceHeight * scale)}px`;
  }

  function buildMedia(memory, index) {
    const media = document.createElement(memory.type === 'video' ? 'video' : 'img');
    media.className = 'memory-media';
    media.width = memory.width;
    media.height = memory.height;
    mediaResizeObserver = new ResizeObserver(() => fitMedia(media, memory.width, memory.height));
    mediaResizeObserver.observe(viewport);
    media.addEventListener(memory.type === 'video' ? 'loadedmetadata' : 'load', () => fitMedia(media, memory.width, memory.height), { once: true });

    if (memory.type === 'video') {
      media.controls = true;
      media.playsInline = true;
      media.preload = 'metadata';
      media.setAttribute('aria-label', `Memory video ${index + 1}`);
    } else {
      media.alt = `Memory photo ${index + 1}; descriptive caption pending.`;
      media.decoding = 'async';
    }

    media.addEventListener('error', showMediaError, { once: true });
    media.src = `assets/images/${memory.file}`;
    requestAnimationFrame(() => fitMedia(media, memory.width, memory.height));
    return media;
  }

  function renderMemory() {
    const memory = memories[currentIndex];
    const video = viewport.querySelector('video');
    if (video) video.pause();

    if (mediaResizeObserver) mediaResizeObserver.disconnect();
    viewport.replaceChildren(buildMedia(memory, currentIndex));
    caption.textContent = memory.caption;
    currentPosition.textContent = String(currentIndex + 1).padStart(2, '0');
    totalPosition.textContent = String(memories.length).padStart(2, '0');
    position.setAttribute('aria-label', `Memory ${currentIndex + 1} of ${memories.length}`);
    setControls();
  }

  function moveTo(index) {
    if (isSwitching || !galleryReady || index < 0 || index >= memories.length) return;
    nextIndex = index;
    isSwitching = true;
    switchPhase = 'out';
    setControls();

    const video = viewport.querySelector('video');
    if (video) video.pause();

    if (reducedMotion.matches) {
      currentIndex = nextIndex;
      renderMemory();
      isSwitching = false;
      switchPhase = 'idle';
      setControls();
      return;
    }

    viewport.classList.add('is-leaving');
  }

  function finishTransitionOut(event) {
    if (event.target !== viewport || event.propertyName !== 'opacity' || switchPhase !== 'out') return;
    switchPhase = 'in';
    currentIndex = nextIndex;
    renderMemory();
    viewport.classList.remove('is-leaving');
    viewport.classList.add('is-arriving');
  }

  function finishTransitionIn(event) {
    if (event.target !== viewport || event.animationName !== 'memory-arrive' || switchPhase !== 'in') return;
    viewport.classList.remove('is-arriving');
    isSwitching = false;
    switchPhase = 'idle';
    setControls();
  }

  function finishGalleryEntrance(event) {
    if (event.target !== galleryFrame || event.animationName !== 'gallery-arrive') return;
    galleryReady = true;
    setControls();
  }

  previousButton.addEventListener('click', () => moveTo(currentIndex - 1));
  nextButton.addEventListener('click', () => moveTo(currentIndex + 1));
  musicEntry.addEventListener('click', () => {
    if (!galleryReady || isSwitching) return;
    window.dispatchEvent(new Event('rainy-nights:music-enter'));
  });
  viewport.addEventListener('transitionend', finishTransitionOut);
  viewport.addEventListener('animationend', finishTransitionIn);
  galleryFrame.addEventListener('animationend', finishGalleryEntrance);

  window.addEventListener('rainy-nights:gallery-enter', () => {
    if (hasEntered) return;
    hasEntered = true;
    renderMemory();
    if (reducedMotion.matches) {
      galleryReady = true;
      setControls();
    }
  });
})();
