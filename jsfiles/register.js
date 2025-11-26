// index1.js

document.addEventListener("DOMContentLoaded", function () {
  /* =========================
   *  HERO TEXT & SHAPE ANIMATION
   * ========================= */
  const exploreText = document.getElementById("exploreText");
  const modernText = document.getElementById("modernText");
  const furnitureText = document.getElementById("furnitureText");
  const ratingDot = document.querySelector(".rating-dot");
  const shapeImg = document.getElementById("shapeImg");
  const whyIcons = document.querySelectorAll(".why-icon.why-animate");

  let isOrange = true;
  let flip = false;

  // Hero text + shape color animation
  if (exploreText && modernText && furnitureText && ratingDot && shapeImg) {
    setInterval(() => {
      // Explore text
      if (isOrange) {
        exploreText.classList.remove("text-orange-soft");
        exploreText.classList.add("text-black");
      } else {
        exploreText.classList.remove("text-black");
        exploreText.classList.add("text-orange-soft");
      }

      // Modern + Furniture text + dot + shape
      if (isOrange) {
        modernText.classList.remove("text-orange-soft");
        modernText.classList.add("text-orange-strong");

        furnitureText.classList.remove("text-orange-soft");
        furnitureText.classList.add("text-orange-strong");

        ratingDot.classList.remove("rating-dot-soft");
        ratingDot.classList.add("rating-dot-strong");

        shapeImg.classList.remove("shape-soft");
        shapeImg.classList.add("shape-strong");
      } else {
        modernText.classList.remove("text-orange-strong");
        modernText.classList.add("text-orange-soft");

        furnitureText.classList.remove("text-orange-strong");
        furnitureText.classList.add("text-orange-soft");

        ratingDot.classList.remove("rating-dot-strong");
        ratingDot.classList.add("rating-dot-soft");

        shapeImg.classList.remove("shape-strong");
        shapeImg.classList.add("shape-soft");
      }

      isOrange = !isOrange;
    }, 1000);
  }

  // "Why choose us" icons gradient flip
  if (whyIcons.length > 0) {
    setInterval(() => {
      flip = !flip;
      whyIcons.forEach((icon) => {
        if (flip) icon.classList.add("flip");
        else icon.classList.remove("flip");
      });
    }, 1200);
  }

  /* =========================
   *  TESTIMONIAL CAROUSEL PING-PONG
   * ========================= */
  const testimonialEl = document.getElementById("testimonialCarousel");
  if (testimonialEl && typeof bootstrap !== "undefined") {
    const carousel = new bootstrap.Carousel(testimonialEl, {
      interval: false,
      ride: false,
      wrap: true,
    });

    const items = testimonialEl.querySelectorAll(".carousel-item");
    const lastIndex = items.length - 1;
    let currentIndex = 0;
    let forward = true;
    const delay = 4000; // 4 seconds

    setInterval(() => {
      if (forward) {
        carousel.next();
        currentIndex++;
        if (currentIndex >= lastIndex) {
          currentIndex = lastIndex;
          forward = false;
        }
      } else {
        carousel.prev();
        currentIndex--;
        if (currentIndex <= 0) {
          currentIndex = 0;
          forward = true;
        }
      }
    }, delay);
  }

  /* =========================
   *  WISHLIST HEART TOGGLE
   * ========================= */
  document.querySelectorAll(".wishlist-heart").forEach((btn) => {
    btn.addEventListener("click", function () {
      btn.classList.toggle("active");
      const icon = btn.querySelector("i");
      if (!icon) return;
      icon.classList.toggle("bi-heart");
      icon.classList.toggle("bi-heart-fill");
    });
  });

  /* =========================
   *  FAQ CHEVRON ROTATE
   * ========================= */
  const faqAccordion = document.getElementById("faqAccordion");
  if (faqAccordion) {
    faqAccordion
      .querySelectorAll(".accordion-collapse")
      .forEach((collapse) => {
        collapse.addEventListener("show.bs.collapse", function () {
          const icon = this.previousElementSibling.querySelector(".faq-icon");
          if (icon) icon.classList.add("rotate");
        });
        collapse.addEventListener("hide.bs.collapse", function () {
          const icon = this.previousElementSibling.querySelector(".faq-icon");
          if (icon) icon.classList.remove("rotate");
        });
      });
  }

  /* =========================
   *  LOGIN / SIGNUP POPUPS + SUCCESS + LOCALSTORAGE
   * ========================= */
  const loginOverlay = document.getElementById("loginOverlay");
  const signupOverlay = document.getElementById("signupOverlay");
  const successOverlay = document.getElementById("successOverlay");
  const successSubtitle = document.getElementById("successSubtitle");

  const openLoginBtn = document.getElementById("openLoginModal");

  const loginCloseBtn =
    loginOverlay && loginOverlay.querySelector(".signup-close");
  const signupCloseBtn =
    signupOverlay && signupOverlay.querySelector(".signup-close");

  const openSignupFromLogin = document.getElementById("openSignupFromLogin");
  const openLoginFromSignup = document.getElementById("openLoginFromSignup");

  function showSuccess(type) {
    if (!successOverlay || !successSubtitle) return;
    successSubtitle.textContent =
      type === "login" ? "Login Successfully" : "Signup Successfully";
    successOverlay.classList.add("active");

    // After success popup, go to shopping cart
    setTimeout(() => {
      successOverlay.classList.remove("active");
      window.location.href = "checkout.html";
    }, 2500);
  }

  // Open login overlay from navbar
  if (openLoginBtn && loginOverlay) {
    openLoginBtn.addEventListener("click", function () {
      loginOverlay.classList.add("active");
    });
  }

  // Close login overlay
  if (loginOverlay && loginCloseBtn) {
    loginCloseBtn.addEventListener("click", function () {
      loginOverlay.classList.remove("active");
    });

    loginOverlay.addEventListener("click", function (e) {
      if (e.target === loginOverlay) {
        loginOverlay.classList.remove("active");
      }
    });
  }

  // Open signup from login
  if (openSignupFromLogin && signupOverlay && loginOverlay) {
    openSignupFromLogin.addEventListener("click", function (e) {
      e.preventDefault();
      loginOverlay.classList.remove("active");
      signupOverlay.classList.add("active");
    });
  }

  // Open login from signup
  if (openLoginFromSignup && signupOverlay && loginOverlay) {
    openLoginFromSignup.addEventListener("click", function (e) {
      e.preventDefault();
      signupOverlay.classList.remove("active");
      loginOverlay.classList.add("active");
    });
  }

  // Close signup overlay
  if (signupOverlay && signupCloseBtn) {
    signupCloseBtn.addEventListener("click", function () {
      signupOverlay.classList.remove("active");
    });

    signupOverlay.addEventListener("click", function (e) {
      if (e.target === signupOverlay) {
        signupOverlay.classList.remove("active");
      }
    });
  }

  // Esc key closes any overlays
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (loginOverlay) loginOverlay.classList.remove("active");
      if (signupOverlay) signupOverlay.classList.remove("active");
      if (successOverlay) successOverlay.classList.remove("active");
    }
  });

  // Handle login form submit
  const loginForm =
    loginOverlay && loginOverlay.querySelector(".login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      // Fake success; in real app, validate credentials here
      localStorage.setItem("isLoggedIn", "true");
      if (loginOverlay) loginOverlay.classList.remove("active");
      showSuccess("login");
    });
  }

  // Handle signup form submit
  const signupForm =
    signupOverlay && signupOverlay.querySelector(".signup-form");
  if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
      e.preventDefault();
      // Fake success; in real app, send data to backend
      localStorage.setItem("isLoggedIn", "true");
      if (signupOverlay) signupOverlay.classList.remove("active");
      showSuccess("signup");
    });
  }
});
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
