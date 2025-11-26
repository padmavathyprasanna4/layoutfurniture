const avatarToggle = document.getElementById("avatarToggle");
    const accountCard = document.getElementById("accountCard");

    avatarToggle.addEventListener("click", () => {
      const isVisible = accountCard.style.display === "block";
      accountCard.style.display = isVisible ? "none" : "block";
    });

 // Show / Hide notification on bell click
  document.getElementById("bellIcon").addEventListener("click", function () {
      document.getElementById("notifyBar").classList.toggle("show");
  });

  // Close function
  function hideNotify() {
      document.getElementById("notifyBar").classList.remove("show");
  }


  // ===== Dynamic text color changes =====
  const exploreText = document.getElementById("exploreText");
  const modernText  = document.getElementById("modernText");
  const furnitureText = document.getElementById("furnitureText");
  const ratingDot = document.querySelector(".rating-dot");
  const shapeImg = document.getElementById("shapeImg");

  const whyIcons = document.querySelectorAll(".why-icon.why-animate");

  let isOrange = true;
  let flip = false;

  setInterval(() => {
    // Explore Our: orange <-> black
    if (isOrange) {
      exploreText.classList.remove("text-orange-soft");
      exploreText.classList.add("text-black");
    } else {
      exploreText.classList.remove("text-black");
      exploreText.classList.add("text-orange-soft");
    }

    // Modern + Furniture collection: light <-> strong orange
    if (isOrange) {
      modernText.classList.remove("text-orange-soft");
      modernText.classList.add("text-orange-strong");

      furnitureText.classList.remove("text-orange-soft");
      furnitureText.classList.add("text-orange-strong");

      // rating-dot strong gradient
      ratingDot.classList.remove("rating-dot-soft");
      ratingDot.classList.add("rating-dot-strong");

      // shape image stronger orange
      shapeImg.classList.remove("shape-soft");
      shapeImg.classList.add("shape-strong");
    } else {
      modernText.classList.remove("text-orange-strong");
      modernText.classList.add("text-orange-soft");

      furnitureText.classList.remove("text-orange-strong");
      furnitureText.classList.add("text-orange-soft");

      // rating-dot light gradient
      ratingDot.classList.remove("rating-dot-strong");
      ratingDot.classList.add("rating-dot-soft");

      // shape image lighter orange
      shapeImg.classList.remove("shape-strong");
      shapeImg.classList.add("shape-soft");
    }

    isOrange = !isOrange;
  }, 1000); // change every second

  // ===== Why Choose Us icon gradient flip =====
  setInterval(() => {
    flip = !flip;
    whyIcons.forEach(icon => {
      if (flip) {
        icon.classList.add("flip");
      } else {
        icon.classList.remove("flip");
      }
    });
  }, 1200);


  document.addEventListener('DOMContentLoaded', function () {
    const el = document.getElementById('testimonialCarousel');
    const carousel = new bootstrap.Carousel(el, {
      interval: false,   // manual control
      ride: false,
      wrap: true
    });

    const items = el.querySelectorAll('.carousel-item');
    const lastIndex = items.length - 1;

    let currentIndex = 0;
    let forward = true;              // true = go forward, false = go backward
    const delay = 6000;              // 6 seconds between moves (slower)

    setInterval(() => {
      if (forward) {
        carousel.next();             // slide to next (left)
        currentIndex++;
        if (currentIndex >= lastIndex) {
          currentIndex = lastIndex;
          forward = false;           // reached last → start going back
        }
      } else {
        carousel.prev();             // slide to prev (right)
        currentIndex--;
        if (currentIndex <= 0) {
          currentIndex = 0;
          forward = true;            // reached first → go forward again
        }
      }
    }, delay);
  });

      // Wishlist heart toggle
      document.querySelectorAll('.wishlist-heart').forEach(btn => {
        btn.addEventListener('click', function () {
          btn.classList.toggle('active');

          const icon = btn.querySelector('i');
          icon.classList.toggle('bi-heart');
          icon.classList.toggle('bi-heart-fill');
        });
      });


    // Auto-play with LEFT and RIGHT animation (next() then prev() then next()...)
  document.addEventListener('DOMContentLoaded', function () {
    const el = document.getElementById('testimonialCarousel');
    const carousel = new bootstrap.Carousel(el, {
      interval: false,   // we will control time ourselves
      ride: false,
      wrap: true
    });

    const items = el.querySelectorAll('.carousel-item');
    const lastIndex = items.length - 1;

    let currentIndex = 0;
    let forward = true;              // true = use next() (slide left), false = use prev() (slide right)
    const delay = 4000;              // 4 seconds between moves

    setInterval(() => {
      if (forward) {
        carousel.next();            // slide left
        currentIndex++;
        if (currentIndex >= lastIndex) {
          currentIndex = lastIndex;
          forward = false;          // hit end, go back to the right
        }
      } else {
        carousel.prev();            // slide right
        currentIndex--;
        if (currentIndex <= 0) {
          currentIndex = 0;
          forward = true;           // hit start, go forward again
        }
      }
    }, delay);
  });

  // Rotate chevron icons on open/close
  document.querySelectorAll('#faqAccordion .accordion-collapse').forEach(collapse => {
    collapse.addEventListener('show.bs.collapse', function () {
      const icon = this.previousElementSibling.querySelector('.faq-icon');
      icon.classList.add('rotate');
    });
    collapse.addEventListener('hide.bs.collapse', function () {
      const icon = this.previousElementSibling.querySelector('.faq-icon');
      icon.classList.remove('rotate');
    });
  });



