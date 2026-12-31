'use strict';

document.getElementById('year').textContent = new Date().getFullYear();

const shelf = document.querySelector('.shelf');
const chooser = document.querySelector('.chooser');
const selectors = Array.from(chooser.querySelectorAll('button'));

function putInFront(id) {
  shelf.dataset.current = id;
  selectors.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.select === id));
  });
}

for (const book of shelf.querySelectorAll('a')) {
  book.addEventListener('click', () => putInFront(book.dataset.book));
}
selectors.forEach((button, index) => {
  button.addEventListener('click', () => putInFront(button.dataset.select));
  button.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const delta = event.key === 'ArrowLeft' ? -1 : 1;
    const next = selectors[(index + delta + selectors.length) % selectors.length];
    next.focus();
    next.click();
  });
});
chooser.hidden = false;

// The school interaction only changes this example.
const follow = document.querySelector('.follow');
const feedback = document.querySelector('.feedback');
follow.hidden = false;
follow.addEventListener('click', () => {
  const active = follow.getAttribute('aria-pressed') !== 'true';
  follow.setAttribute('aria-pressed', String(active));
  follow.textContent = active ? '팔로우 취소' : '동탄초등학교 팔로우';
  feedback.textContent = active ? '동탄초등학교를 팔로우하고 있어요.' : '동탄초등학교 팔로우를 취소했어요.';
});

const viewer = document.querySelector('dialog');
const viewerImage = viewer.querySelector('img');
const viewport = viewer.querySelector('.viewer-image');
const magnify = viewer.querySelector('.magnify');
function setZoom(enlarged) {
  viewer.classList.toggle('zoomed', enlarged);
  magnify.setAttribute('aria-pressed', String(enlarged));
  magnify.textContent = enlarged ? '전체 보기' : '확대';
  viewport.scrollTo(0, 0);
}
magnify.addEventListener('click', () => setZoom(!viewer.classList.contains('zoomed')));
let trigger;
for (const figure of document.querySelectorAll('figure')) {
  const source = figure.querySelector('img');
  for (const button of figure.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      trigger = button;
      viewerImage.src = source.src;
      viewerImage.alt = source.alt;
      viewerImage.width = source.naturalWidth || Number(source.getAttribute('width'));
      viewer.querySelector('h2').textContent = figure.closest('section').querySelector('h2').textContent + ' · ' + figure.querySelector('figcaption').firstChild.textContent.trim();
      setZoom(false);
      viewer.showModal();
    });
  }
}
viewer.querySelector('.dismiss').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', (event) => {
  if (event.target !== viewer) return;
  const box = viewer.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) viewer.close();
});
viewer.addEventListener('close', () => trigger?.focus({preventScroll:true}));

const copy = document.querySelector('.copy');
const message = document.querySelector('.copy-result');
const email = document.querySelector('.email');
if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      message.textContent = '이메일 주소를 복사했습니다.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(email);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      message.textContent = '선택한 이메일 주소를 직접 복사해 주세요.';
    }
  });
}
