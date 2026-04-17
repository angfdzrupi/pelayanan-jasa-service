document.addEventListener("DOMContentLoaded", function () {
  const page = document.body.dataset.page;

  document.querySelectorAll(".nav-link[data-page]").forEach((link) => {
    if (link.dataset.page === page) {
      link.classList.add("active");
    }
  });

  const navbar = document.querySelector(".navbar");
  const handleNavbar = () => {
    if (!navbar) return;
    if (window.scrollY > 8) {
      navbar.classList.add("nav-scrolled");
    } else {
      navbar.classList.remove("nav-scrolled");
    }
  };

  handleNavbar();
  window.addEventListener("scroll", handleNavbar);

  const items = document.querySelectorAll(".reveal-up");
  if ("IntersectionObserver" in window && items.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("in-view"));
  }

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const form = document.getElementById("contactForm");
  const formAlert = document.getElementById("formAlert");
  if (form && formAlert) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      formAlert.classList.remove("d-none");
      form.reset();
    });
  }
});
