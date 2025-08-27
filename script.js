let index = 0;
function showSlide() {
    let slides = document.querySelectorAll(".slider img");
    slides.forEach((slide, i) => {
        slide.classList.remove("active");
        if (i === index) {
            slide.classList.add("active");
        }
    });
    index = (index + 1) % slides.length;
}
setInterval(showSlide, 2000);