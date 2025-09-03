// Initialize footer functionality
(function initFooter() {
  // Wait for DOM to be fully loaded
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initFooterComponents);
  } else {
    initFooterComponents();
  }

  function initFooterComponents() {
    // Back to top button functionality
    initBackToTopButton();

    // Newsletter form handling
    initNewsletterForm();

    // Smooth scrolling for anchor links
    initSmoothScrolling();
  }

  function initBackToTopButton() {
    const backToTopBtn = document.getElementById("backToTopBtn");

    if (!backToTopBtn) {
      console.error("Back to top button not found");
      return;
    }

    // Show or hide the back to top button when scrolling
    window.addEventListener("scroll", function () {
      if (window.scrollY > 300) {
        backToTopBtn.style.display = "flex";
      } else {
        backToTopBtn.style.display = "none";
      }
    });

    // Scroll to top function
    backToTopBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function initNewsletterForm() {
    const newsletterForm = document.querySelector(".footer__newsletter-form");

    if (newsletterForm) {
      newsletterForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const emailInput = this.querySelector('input[type="email"]');
        const email = emailInput.value.trim();

        if (email && isValidEmail(email)) {
          // Here you would typically send the email to your server
          alert("Thank you for subscribing to our newsletter!");
          emailInput.value = "";
        } else {
          alert("Please enter a valid email address.");
        }
      });
    }
  }

  function initSmoothScrolling() {
    // Add smooth scrolling for all anchor links
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach((link) => {
      link.addEventListener("click", function (e) {
        e.preventDefault();

        const targetId = this.getAttribute("href");
        if (targetId === "#") return;

        const targetSection = document.querySelector(targetId);

        if (targetSection) {
          targetSection.scrollIntoView({
            behavior: "smooth",
          });
        }
      });
    });
  }

  // Email validation helper
  function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }
})();
