"use strict";
document.addEventListener("DOMContentLoaded", function () {

    $(function ($) {

        /* niceSelect */
        $("select").niceSelect();

            // secondary testimonial_swiper
            var swiper = new Swiper(".testimonial_swiper", {
                slidesPerView: 1,
                spaceBetween: 40,
                loop: true,
                speed: 2000,
                autoplay: {
                    delay: 3000,
                    disableOnInteraction: false,
                },
                pagination: {
                    el: ".swiper-pagination",
                    clickable: true,
                },
                navigation: {
                    prevEl: ".swiper-button-prev",
                    nextEl: ".swiper-button-next",
                },
            });

             
        var swiper = new Swiper(".country_flex__slide", {
            slidesPerView: 4,
            spaceBetween: 16,
            speed: 6000,
            allowTouchMove: true,
            loop: true,
            paginationClickable: true,
            centeredSlides: true,
            autoplay: {
                delay:1,
            },
            breakpoints: { 
                1200: {
                    slidesPerView: 7,
                },
                992: {
                    slidesPerView: 6,
                },
                768: {
                    slidesPerView: 7,
                },
                480: {
                    slidesPerView: 6,
                },
            },
        });


        /* Wow js */
        new WOW().init();

        // magnific-popup
        $('.popup-video').magnificPopup({
            type: 'iframe'
        });
    });
});
