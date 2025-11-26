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



// shoppingcart.js

document.addEventListener("DOMContentLoaded", function () {
  // Check login status from localStorage
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  const btnCheckout = document.getElementById("btnProceedCheckout");
  const btnClearCart = document.getElementById("btnClearCart");

  // Navbar "Register" button on cart page → go to login/register page
  const openLoginBtn = document.getElementById("openLoginModal");
  if (openLoginBtn) {
    openLoginBtn.addEventListener("click", function () {
      window.location.href = "register.html";
    });
  }

  // Proceed to checkout
  if (btnCheckout) {
    btnCheckout.addEventListener("click", function () {
      if (!isLoggedIn) {
        // Not logged in → send to index1 (register/login page)
        window.location.href = "register.html";
      } else {
        // Logged in → go to checkout page
        // Change "checkout.html" to your actual checkout or order page
        window.location.href = "register.html";
      }
    });
  }

  /* ========== CART CALCULATION LOGIC (same as your inline script) ========== */

  function recalcSummary() {
    const rows = document.querySelectorAll(".cart-row");
    let itemsCount = 0;
    let subtotal = 0;

    rows.forEach((row) => {
      const price = parseFloat(row.getAttribute("data-price"));
      const qtySpan = row.querySelector(".qty");
      if (!qtySpan) return;

      const qty = parseInt(qtySpan.innerText, 10) || 0;
      const itemSubtotal = price * qty;

      const itemSubtotalEl = row.querySelector(".item-subtotal");
      if (itemSubtotalEl) {
        itemSubtotalEl.innerText = itemSubtotal.toLocaleString("en-IN");
      }

      itemsCount += qty;
      subtotal += itemSubtotal;
    });

    const discountEl = document.getElementById("summaryDiscount");
    const shippingEl = document.getElementById("summaryShipping");
    const taxesEl = document.getElementById("summaryTaxes");

    const discount =
      discountEl &&
      parseFloat(discountEl.innerText.replace(/,/g, "")) || 0;
    const shipping =
      shippingEl &&
      parseFloat(shippingEl.innerText.replace(/,/g, "")) || 0;
    const taxes =
      taxesEl &&
      parseFloat(taxesEl.innerText.replace(/,/g, "")) || 0;

    const itemsEl = document.getElementById("summaryItems");
    const subtotalEl = document.getElementById("summarySubtotal");
    const totalEl = document.getElementById("summaryTotal");

    if (itemsEl) itemsEl.innerText = itemsCount;
    if (subtotalEl) subtotalEl.innerText = subtotal.toLocaleString("en-IN");

    const total = subtotal + shipping + taxes - discount;
    if (totalEl) totalEl.innerText = total.toLocaleString("en-IN");
  }

  // Plus buttons
  document.querySelectorAll(".btn-plus").forEach((btn) => {
    btn.addEventListener("click", function () {
      const qtySpan = this.parentElement.querySelector(".qty");
      if (!qtySpan) return;
      let qty = parseInt(qtySpan.innerText, 10) || 0;
      qty++;
      qtySpan.innerText = qty;
      recalcSummary();
    });
  });

  // Minus buttons
  document.querySelectorAll(".btn-minus").forEach((btn) => {
    btn.addEventListener("click", function () {
      const qtySpan = this.parentElement.querySelector(".qty");
      if (!qtySpan) return;
      let qty = parseInt(qtySpan.innerText, 10) || 0;
      if (qty > 1) qty--;
      qtySpan.innerText = qty;
      recalcSummary();
    });
  });

  // Clear cart → set all qty to 0
  if (btnClearCart) {
    btnClearCart.addEventListener("click", function () {
      document.querySelectorAll(".cart-row .qty").forEach((span) => {
        span.innerText = 0;
      });
      recalcSummary();
    });
  }

  // Initial calc
  recalcSummary();
});
