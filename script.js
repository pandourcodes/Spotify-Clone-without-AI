const files = document.querySelector('#files');
const audio = document.querySelector('#audio');
const track = document.querySelector('#track');
const queue = document.querySelector('#queue');
const panel = document.querySelector('#queue-panel');
const feedback = document.querySelector('#feedback');
let playlist = [];
let selected = -1;
let objectUrl;

function select(index, play = false) {
  if (objectUrl) URL.revokeObjectURL(objectUrl);
  const file = playlist[index];
  selected = index;
  objectUrl = URL.createObjectURL(file);
  audio.src = objectUrl;
  track.textContent = file.name;
  feedback.textContent = '';
  for (const [position, button] of Array.from(queue.querySelectorAll('button')).entries()) {
    button.setAttribute('aria-current', String(position === selected));
  }
  if (play) audio.play().catch(() => {
    if (selected === index) feedback.textContent = 'Press Play to try this file.';
  });
}

files.addEventListener('change', () => {
  const added = Array.from(files.files);
  if (!added.length) return;
  for (const file of added) {
    const index = playlist.push(file) - 1;
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = file.name;
    button.addEventListener('click', () => select(index, true));
    item.append(button);
    queue.append(item);
  }
  panel.hidden = false;
  if (selected === -1) select(0);
  files.value = '';
});

audio.addEventListener('ended', () => {
  if (selected + 1 < playlist.length) select(selected + 1, true);
});
audio.addEventListener('error', () => {
  feedback.textContent = 'This file could not be played. Try another audio format.';
});
