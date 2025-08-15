document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('section');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2
  });

  sections.forEach(section => {
    observer.observe(section);
  });
});

// Sertifikat Modal
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById("certificateModal");
  const modalImg = document.getElementById("modal-img");
  const modalCaption = document.getElementById("modal-caption");
  const closeBtn = document.querySelector(".close-button");

  document.querySelectorAll(".certificates-grid img").forEach(img => {
    img.addEventListener("click", () => {
      modal.style.display = "flex";
      modalImg.src = img.src;
      modalCaption.textContent = img.getAttribute("data-caption");
    });
  });

  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
});


// Portfolio Image Modal
document.addEventListener('DOMContentLoaded', () => {
  const portfolioModal = document.getElementById("portfolioModal");
  const portfolioImg = document.getElementById("portfolio-modal-img");
  const portfolioCaption = document.getElementById("portfolio-modal-caption");
  const closePortfolioBtn = portfolioModal.querySelector(".close-button");

  document.querySelectorAll(".portfolio-img").forEach(img => {
    img.addEventListener("click", () => {
      portfolioModal.style.display = "flex";
      portfolioImg.src = img.src;
      portfolioCaption.textContent = img.getAttribute("data-caption");
    });
  });

  closePortfolioBtn.addEventListener("click", () => {
    portfolioModal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === portfolioModal) {
      portfolioModal.style.display = "none";
    }
  });
});
