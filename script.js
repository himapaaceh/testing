document.addEventListener("DOMContentLoaded", () => {

    /* =============================
       NAVBAR HAMBURGER
    ============================== */
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (hamburger && navMenu) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });

        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                hamburger.classList.remove("active");
                navMenu.classList.remove("active");
            });
        });
    }


    /* =============================
       SCROLL ANIMATION (CARD)
    ============================== */
    const allCards = document.querySelectorAll(".card, .news-card");

    if (allCards.length > 0) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";
                }
            });
        }, {
            threshold: 0.2
        });

        allCards.forEach(card => {
            card.style.opacity = "0";
            card.style.transform = "translateY(50px)";
            card.style.transition = "0.6s ease";
            observer.observe(card);
        });
    }


    /* =============================
       LIGHTBOX GALERI
    ============================== */
    const images = document.querySelectorAll(".gallery-grid img");
    const lightbox = document.querySelector(".lightbox");
    const lightboxImg = document.querySelector(".lightbox-img");
    const closeBtn = document.querySelector(".close");

    if (images.length > 0 && lightbox && lightboxImg && closeBtn) {
        images.forEach(img => {
            img.addEventListener("click", () => {
                lightbox.style.display = "flex";
                lightboxImg.src = img.src;
            });
        });

        closeBtn.addEventListener("click", () => {
            lightbox.style.display = "none";
        });

        lightbox.addEventListener("click", (e) => {
            if (e.target !== lightboxImg) {
                lightbox.style.display = "none";
            }
        });
    }


    /* =============================
       FORM KONTAK
    ============================== */
    const form = document.querySelector(".contact-form");

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Pesan berhasil dikirim! ✅");
            form.reset();
        });
    }

});


/* =============================
   EFFECT CARD (KLIK)
============================= */
function cardReact(card) {
    const reaction = card.querySelector('.reaction');
    if (reaction) {
        reaction.classList.add('animate');

        setTimeout(() => {
            reaction.classList.remove('animate');
        }, 400);
    }
}

function readMore(card) {
    card.classList.add('clicked');

    setTimeout(() => {
        card.classList.remove('clicked');
    }, 300);
}