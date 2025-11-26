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


   // Bootstrap-style validation + password match check
  (function () {
    'use strict';

    const form = document.getElementById('passwordForm');
    const newPassword = document.getElementById('newPassword');
    const confirmPassword = document.getElementById('confirmPassword');
    const confirmFeedback = document.getElementById('confirmFeedback');

    form.addEventListener('submit', function (event) {
      // reset custom error
      confirmPassword.setCustomValidity('');
      confirmFeedback.textContent = 'Please confirm your new password.';

      // check password match
      if (newPassword.value !== confirmPassword.value) {
        confirmPassword.setCustomValidity('Passwords do not match');
        confirmFeedback.textContent = 'New password and confirmation do not match.';
      }

      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }

      form.classList.add('was-validated');
    }, false);
  })();