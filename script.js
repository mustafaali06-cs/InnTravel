/* =====================================================
   MOBILE NAVIGATION
===================================================== */

const menuToggle = document.getElementById("menuToggle");

const navMenu = document.getElementById("navMenu");


if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        navMenu.classList.toggle("show");

        const icon = menuToggle.querySelector("i");

        if (navMenu.classList.contains("show")) {

            icon.classList.remove("fa-bars");

            icon.classList.add("fa-xmark");

        } else {

            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        }

    });


    const navLinks = navMenu.querySelectorAll("a");


    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navMenu.classList.remove("show");

            const icon = menuToggle.querySelector("i");

            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        });

    });

}



/* =====================================================
   READ MORE
===================================================== */

const readMoreBtn =
    document.getElementById("readMoreBtn");

const moreText =
    document.getElementById("moreText");


if (readMoreBtn && moreText) {

    readMoreBtn.addEventListener("click", function () {

        moreText.classList.toggle("show");


        if (moreText.classList.contains("show")) {

            readMoreBtn.innerHTML =
                'Read Less <i class="fa-solid fa-arrow-up"></i>';

        } else {

            readMoreBtn.innerHTML =
                'Read More <i class="fa-solid fa-arrow-right"></i>';

        }

    });

}



/* =====================================================
   TESTIMONIAL SLIDER
===================================================== */

const testimonials =
    document.querySelectorAll(".testimonial");

const dots =
    document.querySelectorAll(".dot");

const nextButton =
    document.getElementById("nextTestimonial");

const previousButton =
    document.getElementById("prevTestimonial");


let testimonialIndex = 0;


function showTestimonial(index) {

    if (!testimonials.length) {
        return;
    }


    testimonials.forEach(function (testimonial) {

        testimonial.classList.remove("active");

    });


    dots.forEach(function (dot) {

        dot.classList.remove("active");

    });


    testimonials[index].classList.add("active");


    if (dots[index]) {

        dots[index].classList.add("active");

    }

}


function nextTestimonial() {

    testimonialIndex++;

    if (testimonialIndex >= testimonials.length) {

        testimonialIndex = 0;

    }

    showTestimonial(testimonialIndex);

}


function previousTestimonial() {

    testimonialIndex--;

    if (testimonialIndex < 0) {

        testimonialIndex = testimonials.length - 1;

    }

    showTestimonial(testimonialIndex);

}


if (nextButton) {

    nextButton.addEventListener(
        "click",
        nextTestimonial
    );

}


if (previousButton) {

    previousButton.addEventListener(
        "click",
        previousTestimonial
    );

}


dots.forEach(function (dot, index) {

    dot.addEventListener("click", function () {

        testimonialIndex = index;

        showTestimonial(testimonialIndex);

    });

});


if (testimonials.length > 1) {

    setInterval(
        nextTestimonial,
        5000
    );

}



/* =====================================================
   FAQ ACCORDION
===================================================== */

const faqItems =
    document.querySelectorAll(".faq-item");


faqItems.forEach(function (item) {

    const question =
        item.querySelector(".faq-question");

    const answer =
        item.querySelector(".faq-answer");


    question.addEventListener("click", function () {

        const isOpen =
            item.classList.contains("open");


        faqItems.forEach(function (otherItem) {

            otherItem.classList.remove("open");

            const otherAnswer =
                otherItem.querySelector(".faq-answer");

            otherAnswer.style.maxHeight = null;

        });


        if (!isOpen) {

            item.classList.add("open");

            answer.style.maxHeight =
                answer.scrollHeight + "px";

        }

    });

});