

const swiper = new Swiper(".testimonial-slider", {

  loop: true,
  spaceBetween: 24,

  navigation: {
    nextEl: ".arrow-right",
    prevEl: ".arrow-left",
  },

  breakpoints: {

    0: {
      slidesPerView: 1
    },

    320: {
      slidesPerView: 1
    },

    768: {
      slidesPerView: 2
    },

    992: {
      slidesPerView: 3
    }

  }

});

