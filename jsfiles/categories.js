
  /* ================== WISHLIST TOGGLE ================== */
        document.querySelectorAll('.wishlist-btn').forEach((btn) => {
            btn.addEventListener('click', function (e) {
                e.stopPropagation(); // avoid triggering any parent click

                const icon = this.querySelector('i');

                // toggle active class
                const isActive = this.classList.toggle('active');

                if (isActive) {
                    // make it filled heart
                    icon.classList.remove('bi-heart');
                    icon.classList.add('bi-heart-fill');
                } else {
                    // back to outline
                    icon.classList.add('bi-heart');
                    icon.classList.remove('bi-heart-fill');
                }
            });
        });

        function toggleFilter() {
            document.getElementById("filterPanel").classList.toggle("open");
        }

        /* Drag Scroll */
        function enableDragScroll(container) {
            let isDown = false;
            let startX;
            let scrollLeft;

            container.addEventListener('mousedown', (e) => {
                isDown = true;
                startX = e.pageX - container.offsetLeft;
                scrollLeft = container.scrollLeft;
            });

            container.addEventListener('mouseleave', () => isDown = false);
            container.addEventListener('mouseup', () => isDown = false);

            container.addEventListener('mousemove', (e) => {
                if (!isDown) return;
                e.preventDefault();
                const x = e.pageX - container.offsetLeft;
                const walk = (x - startX) * 2;
                container.scrollLeft = scrollLeft - walk;
            });
        }

        document.querySelectorAll('.scroll-row').forEach(enableDragScroll);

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