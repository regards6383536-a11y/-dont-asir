const form = document.getElementById('key-form');
const input = document.getElementById('key-input');
const feedback = document.getElementById('feedback');
const levelTwo = document.getElementById('level-two');
const video = document.getElementById('intro-video');
const videoPlaceholder = document.getElementById('video-placeholder');
const emblem = document.querySelector('.emblem-frame img');
const imagePlaceholder = document.getElementById('image-placeholder');

video.addEventListener('error', () => videoPlaceholder.classList.remove('hidden'));
video.addEventListener('loadeddata', () => videoPlaceholder.classList.add('hidden'));
emblem.addEventListener('error', () => imagePlaceholder.style.display = 'flex');
emblem.addEventListener('load', () => imagePlaceholder.style.display = 'none');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const answer = input.value.trim().toLowerCase().replace(/\s+/g, '');
  if (answer === 'killedairplane') {
    feedback.textContent = 'ACCESS GRANTED // TRANSMISSION 002 UNLOCKED';
    feedback.className = 'feedback ok';
    levelTwo.classList.remove('hidden');
    levelTwo.scrollIntoView({behavior:'smooth',block:'start'});
  } else {
    feedback.textContent = 'ACCESS DENIED // KEY NOT RECOGNIZED';
    feedback.className = 'feedback error';
  }
});

document.getElementById('level-two-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const answer = document.getElementById('level-two-input').value.trim().toLowerCase().replace(/\s+/g,'');
  const response = document.getElementById('level-two-feedback');
  if (answer === 'lookundertheclock') {
    response.textContent = 'LEVEL 02 VERIFIED';
    response.className = 'feedback ok';
    document.getElementById('level-three').classList.remove('hidden');
  } else {
    response.textContent = 'INCORRECT // TRY AGAIN';
    response.className = 'feedback error';
  }
});
