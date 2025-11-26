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

   // Bootstrap custom validation
  (function () {
    'use strict';

    const form = document.getElementById('infoForm');

    form.addEventListener('submit', function (event) {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }

      form.classList.add('was-validated');
    }, false);
  })();