const carousel = document.querySelector('.carousel');

let scrollAmount = 0;
const scrollStep = 270;

setInterval(() => {

    // límite real del scroll
    const maxScroll = carousel.scrollWidth - carousel.clientWidth;

    if (scrollAmount >= maxScroll) {
        scrollAmount = 0;

        // reset instantáneo (sin animación)
        carousel.scrollTo({
            left: 0,
            behavior: "auto"
        });

    } else {
        scrollAmount += scrollStep;

        carousel.scrollTo({
            left: scrollAmount,
            behavior: "smooth"
        });
    }

}, 3000);

