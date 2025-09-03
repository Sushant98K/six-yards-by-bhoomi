document.addEventListener("DOMContentLoaded", function () {
  const loader = document.querySelector(".loader");
  const progressBar = document.getElementById("progressBar");
  const percentageText = document.getElementById("percentage");
  const loadingMessage = document.getElementById("loadingMessage");
  const fabricContainer = document.getElementById("fabricContainer");
  const logoImage = document.getElementById("logoImage");

  // Replace with your actual logo path (transparent PNG)
  logoImage.src = "images/logo.png";

  // Create decorative fabric pieces
  createFabricPieces();

  // Simulate a longer, more realistic loading process with varied timing
  let progress = 0;
  const messages = [
    "Initializing boutique experience",
    "Curating our exclusive collection",
    "Preparing your personalized journey",
    "Finalizing the elegance",
    "Your style sanctuary is ready",
  ];

  const minLoadTime = 12000; // 12 seconds minimum
  const maxLoadTime = 18000; // 18 seconds maximum
  const startTime = Date.now();

  const interval = setInterval(() => {
    const elapsedTime = Date.now() - startTime;

    // Vary the progress increment for a more natural feel (slower increments)
    let increment = 0;

    if (progress < 15) {
      increment = Math.random() * 2 + 0.8; // Slower at start
      loadingMessage.textContent = messages[0];
    } else if (progress < 40) {
      increment = Math.random() * 3 + 1.5; // Medium speed
      loadingMessage.textContent = messages[1];
    } else if (progress < 70) {
      increment = Math.random() * 2 + 1; // Medium speed
      loadingMessage.textContent = messages[2];
    } else if (progress < 90) {
      increment = Math.random() * 1.5 + 0.7; // Slower
      loadingMessage.textContent = messages[3];
    } else {
      // Slow down significantly as we approach 100%
      increment = Math.random() * 0.5 + 0.15;
      loadingMessage.textContent = messages[4];
    }

    progress += increment;

    // Ensure we don't finish too quickly
    if (progress >= 100 && elapsedTime < minLoadTime) {
      progress = 99; // Hold at 99% until minimum time elapsed
    }

    if (progress >= 100 || elapsedTime >= maxLoadTime) {
      progress = 100;
      clearInterval(interval);

      // Final completion
      setTimeout(() => {
        loader.classList.add("hidden");

        // Remove loader from DOM after transition
        setTimeout(() => {
          loader.remove();
        }, 1200);
      }, 1000);
    }

    progressBar.style.width = `${progress}%`;
    percentageText.textContent = `${Math.round(progress)}%`;
  }, 250); // Update every 250ms for smoother progress (slower than before)

  // Also hide loader if all resources are loaded before simulation completes
  window.addEventListener("load", () => {
    // Only trigger if we haven't already completed
    if (progress < 100) {
      clearInterval(interval);
      progressBar.style.width = "100%";
      percentageText.textContent = "100%";
      loadingMessage.textContent = "Your style sanctuary is ready";

      setTimeout(() => {
        loader.classList.add("hidden");

        setTimeout(() => {
          loader.remove();
        }, 1200);
      }, 1000);
    }
  });

  function createFabricPieces() {
    const fabricPieces = 20;

    for (let i = 0; i < fabricPieces; i++) {
      const fabric = document.createElement("div");
      fabric.classList.add("fabric-piece");

      // Random position and size
      const size = Math.random() * 100 + 30;
      fabric.style.width = `${size}px`;
      fabric.style.height = `${size}px`;
      fabric.style.left = `${Math.random() * 100}%`;
      fabric.style.top = `${Math.random() * 100}%`;

      // Random rotation
      fabric.style.transform = `rotate(${Math.random() * 360}deg)`;

      // Random opacity
      fabric.style.opacity = Math.random() * 0.1 + 0.03;

      fabricContainer.appendChild(fabric);
    }
  }
});
