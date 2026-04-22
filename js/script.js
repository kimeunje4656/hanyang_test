document.addEventListener("DOMContentLoaded", () => {

const images = [
    "img/단체사진.jpg",
    "img/메인2.jpg",
    "img/메인3.jpg",
    "img/메인6.jpg",
    "img/메인5.jpg"
];

let index = 0;
const slideImg = document.getElementById("slideImg");

setInterval(() => {
    index = (index + 1) % images.length;
    slideImg.src = images[index];
}, 2000);

});