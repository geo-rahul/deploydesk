const tour = document.querySelector('dialog');
const slides = [...document.querySelectorAll('a[data-name]')];
let current = 0;

function showSlide(index) {
  current = (index + slides.length) % slides.length;
  const slide = slides[current];
  const name = slide.dataset.name;
  tour.querySelector('strong').textContent = (current + 1) + ' / ' + slides.length + '  ·  ' + name;
  const image = tour.querySelector('img');
  image.alt = slide.querySelector('img').alt + '. Open full size';
  image.src = slide.href;
  tour.querySelectorAll('a').forEach(link => link.href = slide.href);
}

if (typeof tour.showModal === 'function') {
  document.querySelectorAll('[data-tour]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showSlide(Number(link.dataset.tour));
      tour.showModal();
    });
  });
  tour.querySelector('.close').onclick = () => tour.close();
  tour.querySelector('.previous').onclick = () => showSlide(current - 1);
  tour.querySelector('.next').onclick = () => showSlide(current + 1);
  tour.onkeydown = event => {
    if (event.key === 'ArrowRight') showSlide(current + 1);
    if (event.key === 'ArrowLeft') showSlide(current - 1);
  };
  tour.onclick = event => {
    if (event.target === tour) tour.close();
  };
}
