(() => {
  const chapter = document.querySelector('#music-chapter');
  const audio = document.querySelector('#rainy-nights-audio');
  const playButton = document.querySelector('#music-play');
  const playIcon = document.querySelector('#music-play-icon');
  const playLabel = document.querySelector('#music-play-label');
  const seek = document.querySelector('#music-seek');
  const currentTime = document.querySelector('#music-current-time');
  const duration = document.querySelector('#music-duration');
  const status = document.querySelector('#music-status');

  let isSeeking = false;
  let hasRequestedAudio = false;

  function loadTrackMetadata() {
    if (hasRequestedAudio) return;
    hasRequestedAudio = true;
    status.textContent = 'Loading song details…';
    audio.preload = 'metadata';
    audio.src = 'assets/audio/RAINY%20NIGHTS%20II.mp3';
    audio.load();
  }

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '--:--';
    const wholeSeconds = Math.floor(seconds);
    const minutes = Math.floor(wholeSeconds / 60);
    const remainder = String(wholeSeconds % 60).padStart(2, '0');
    return `${minutes}:${remainder}`;
  }

  function updateTimeline() {
    const total = Number.isFinite(audio.duration) ? audio.duration : 0;
    const elapsed = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    const ratio = total > 0 ? Math.min(1, elapsed / total) : 0;
    const percent = ratio * 100;

    currentTime.textContent = formatTime(elapsed);
    duration.textContent = formatTime(total);
    seek.style.setProperty('--seek-progress', `${percent}%`);
    seek.setAttribute('aria-valuetext', `${formatTime(elapsed)} of ${formatTime(total)}`);
    if (!isSeeking) seek.value = String(Math.round(ratio * Number(seek.max)));
  }

  function updatePlaybackState() {
    const playing = !audio.paused && !audio.ended;
    playButton.setAttribute('aria-label', `${playing ? 'Pause' : 'Play'} Rainy Nights`);
    playIcon.textContent = playing ? 'Ⅱ' : '▶';
    playLabel.textContent = playing ? 'Pause' : 'Play';
    chapter.classList.toggle('is-playing', playing);
  }

  function handleAudioError() {
    playButton.disabled = true;
    seek.disabled = true;
    status.textContent = 'This song could not be loaded. Try downloading it instead.';
    chapter.classList.remove('is-playing');
  }

  async function togglePlayback() {
    if (audio.paused) {
      status.textContent = 'Playing';
      try {
        await audio.play();
      } catch {
        status.textContent = 'Playback could not start. Try again or download the song.';
      }
      return;
    }
    audio.pause();
  }

  function seekToValue() {
    const total = Number.isFinite(audio.duration) ? audio.duration : 0;
    if (total <= 0) return;
    audio.currentTime = (Number(seek.value) / Number(seek.max)) * total;
    updateTimeline();
  }

  audio.addEventListener('loadedmetadata', () => {
    playButton.disabled = false;
    seek.disabled = false;
    status.textContent = 'Ready when you are';
    updateTimeline();
  });
  audio.addEventListener('durationchange', updateTimeline);
  audio.addEventListener('timeupdate', updateTimeline);
  audio.addEventListener('play', () => {
    status.textContent = 'Playing';
    updatePlaybackState();
  });
  audio.addEventListener('pause', () => {
    if (!audio.ended) status.textContent = 'Paused';
    updatePlaybackState();
  });
  audio.addEventListener('ended', () => {
    status.textContent = 'That was Rainy Nights';
    updatePlaybackState();
  });
  audio.addEventListener('waiting', () => {
    if (!audio.paused) status.textContent = 'Loading the next part…';
  });
  audio.addEventListener('canplay', () => {
    if (audio.paused && !audio.currentTime) status.textContent = 'Ready when you are';
    playButton.disabled = false;
  });
  audio.addEventListener('error', handleAudioError);
  playButton.addEventListener('click', togglePlayback);
  seek.addEventListener('input', () => {
    isSeeking = true;
    const total = Number.isFinite(audio.duration) ? audio.duration : 0;
    const previewTime = (Number(seek.value) / Number(seek.max)) * total;
    currentTime.textContent = formatTime(previewTime);
    seek.setAttribute('aria-valuetext', `${formatTime(previewTime)} of ${formatTime(total)}`);
    seek.style.setProperty('--seek-progress', `${(Number(seek.value) / Number(seek.max)) * 100}%`);
  });
  seek.addEventListener('change', () => {
    isSeeking = false;
    seekToValue();
  });
  seek.addEventListener('pointerup', () => {
    if (isSeeking) {
      isSeeking = false;
      seekToValue();
    }
  });
  seek.addEventListener('keyup', (event) => {
    if (event.key.startsWith('Arrow') || event.key === 'Home' || event.key === 'End') seekToValue();
  });
  seek.disabled = true;
  updatePlaybackState();
  window.addEventListener('rainy-nights:music-enter', loadTrackMetadata, { once: true });
})();
