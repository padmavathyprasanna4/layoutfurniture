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

  const detailsPopup = document.getElementById("detailsPopup");
  const successPopup = document.getElementById("successPopup");

  const submitBtn = document.getElementById("submitBtn");
  const closeDetails = document.getElementById("closeDetails");
  const confirmBtn = document.getElementById("confirmBtn");
  const closeSuccess = document.getElementById("closeSuccess");

  // Show Payment Details popup
  submitBtn.onclick = () => {
    detailsPopup.style.display = "block";
  };

  // Close Payment Details popup
  closeDetails.onclick = () => {
    detailsPopup.style.display = "none";
  };

  // Confirm payment -> show success popup
  confirmBtn.onclick = () => {
    const name = document.getElementById("popupName").value.trim();
    const upi = document.getElementById("popupUPI").value.trim();

    if (!name || !upi) {
      alert("Please enter all details!");
      return;
    }

    detailsPopup.style.display = "none";
    successPopup.style.display = "block";

    // AUTO CLOSE SUCCESS POPUP AFTER 2 SECONDS
    setTimeout(() => {
      successPopup.style.display = "none";
      window.location.href = "orderconfirmation.html";
    }, 2000);
  };

  // If user closes success popup manually (X)
  closeSuccess.onclick = () => {
    successPopup.style.display = "none";
    window.location.href = "orderconfirmation.html";
  };