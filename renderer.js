const photos = [
  'assets/1.jpg',
  'assets/2.jpg' 
];

let index = 0;
const img = document.getElementById('photo');

setInterval(() => {
  index = (index + 1) % photos.length;
  img.style.opacity = 0;
  setTimeout(() => {
    img.src = photos[index];
    img.style.opacity = 1;
  }, 1000);
}, 5000); // 5 sec interval
