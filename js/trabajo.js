document.addEventListener('DOMContentLoaded', () => {
  const track = document.getElementById('trabajoTrack');
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');

  if (!track || !btnPrev || !btnNext) return;

  const getScrollStep = () => {
    const firstCard = track.querySelector('.carousel-card');
    if (!firstCard) return 504;
    const style = window.getComputedStyle(track);
    const gap = parseFloat(style.gap) || 24;
    return firstCard.offsetWidth + gap;
  };

  const updateButtons = () => {
    const maxScrollLeft = track.scrollWidth - track.clientWidth;
    btnPrev.disabled = track.scrollLeft <= 2;
    btnNext.disabled = track.scrollLeft >= maxScrollLeft - 2;
  };

  btnPrev.addEventListener('click', () => {
    track.scrollBy({ left: -getScrollStep(), behavior: 'smooth' });
  });

  btnNext.addEventListener('click', () => {
    track.scrollBy({ left: getScrollStep(), behavior: 'smooth' });
  });

  track.addEventListener('scroll', updateButtons, { passive: true });
  window.addEventListener('resize', updateButtons);

  updateButtons();
});