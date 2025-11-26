 const avatarToggle = document.getElementById("avatarToggle");
    const accountCard = document.getElementById("accountCard");

    avatarToggle.addEventListener("click", () => {
      const isVisible = accountCard.style.display === "block";
      accountCard.style.display = isVisible ? "none" : "block";
    });

    // Optional: hide when clicking outside
    document.addEventListener("click", (e) => {
      if (
        !accountCard.contains(e.target) &&
        !avatarToggle.contains(e.target)
      ) {
        accountCard.style.display = "none";
      }
    });
    // Define the order of statuses
    const statusOrder = ["placed", "accepted", "in-progress", "on-the-way", "delivered"];

    function updateTimeline(currentStatus) {
      const steps = document.querySelectorAll(".timeline-step");
      const progressBar = document.getElementById("timelineProgress");

      const currentIndex = statusOrder.indexOf(currentStatus);
      const lastIndex = statusOrder.length - 1;

      steps.forEach((step, index) => {
        const stepStatus = step.getAttribute("data-status");
        const stepIndex = statusOrder.indexOf(stepStatus);

        step.classList.remove("completed", "active");

        if (stepIndex < currentIndex) {
          step.classList.add("completed");
        } else if (stepIndex === currentIndex) {
          step.classList.add("active");
        }
      });

      // Calculate progress bar width as percentage
      let widthPercent = 0;
      if (currentIndex > 0) {
        widthPercent = (currentIndex / lastIndex) * 100;
      }
      progressBar.style.width = widthPercent + "%";
    }

    // Helper for demo buttons & external use
    function setStatus(status) {
      if (!statusOrder.includes(status)) return;
      document.getElementById("timelineBox").setAttribute("data-current-status", status);
      updateTimeline(status);
    }

    // Initial update based on data-current-status on load
    document.addEventListener("DOMContentLoaded", () => {
      const initialStatus = document.getElementById("timelineBox").getAttribute("data-current-status") || "placed";
      updateTimeline(initialStatus);
    });
    // Show / Hide notification on bell click
  document.getElementById("bellIcon").addEventListener("click", function () {
      document.getElementById("notifyBar").classList.toggle("show");
  });

  // Close function
  function hideNotify() {
      document.getElementById("notifyBar").classList.remove("show");
  }