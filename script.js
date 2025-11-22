let images = [
  "https://picsum.photos/seed/1/800",
  "https://picsum.photos/seed/2/800",
  "https://picsum.photos/seed/3/800",
  "https://picsum.photos/seed/4/800"
];

let index = 0;

function openLightbox(i) {
  index = i;
  document.getElementById('lightbox').style.display = 'block';
  document.getElementById('lightbox-img').src = images[index];
}

function closeLightbox() {
  document.getElementById('lightbox').style.display = 'none';
}

function changeImg(step) {
  index = (index + step + images.length) % images.length;
  document.getElementById('lightbox-img').src = images[index];
}

function filterImages(category) {
  let items = document.querySelectorAll('.gallery .item');
  items.forEach(img => {
    img.style.display = (category === 'all' || img.classList.contains(category)) ? 'block' : 'none';
  });
}
