const carousel = document.querySelector('.carousel');
const prevBtn = document.querySelector('.next');
const nextBtn = document.querySelector('.prev');

let scrollAmount = 0;
const cardWidth = carousel.querySelector('.card-hotel').offsetWidth + 20;
nextBtn.addEventListener('click', () => {
  scrollAmount += cardWidth;
  if (scrollAmount > carousel.scrollWidth - carousel.parentElement.offsetWidth) {
    scrollAmount = 0;
  }
  carousel.style.transform = `translateX(-${scrollAmount}px)`;
});

prevBtn.addEventListener('click', () => {
  scrollAmount -= cardWidth;
  if (scrollAmount < 0) {
    scrollAmount = carousel.scrollWidth - carousel.parentElement.offsetWidth;
  }
  carousel.style.transform = `translateX(-${scrollAmount}px)`;
});




window.addEventListener("scroll", () => {
    document.querySelector(".fa-arrow-up").classList.toggle("show", window.scrollY > 50);
    // console.log(window.scrollY);
});

document.querySelector(".fa-arrow-up").onclick = () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    })
}