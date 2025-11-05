var typed = new Typed("#typed-name", {
  strings: ["Sahrine Estari Ditara"],
  typeSpeed: 100,
  backSpeed: 30,
  backDelay: 1500,
  loop: true,
  showCursor: true,
  smartBackspace: false,
});

// Dark Mode Toggle with localStorage
const htmlElement = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

// Load saved theme
const savedTheme = localStorage.getItem("theme") || "light";
htmlElement.setAttribute("data-bs-theme", savedTheme);
updateThemeIcon(savedTheme);

// Toggle theme on click
themeToggle.addEventListener("click", () => {
  const currentTheme = htmlElement.getAttribute("data-bs-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";

  htmlElement.setAttribute("data-bs-theme", newTheme);
  localStorage.setItem("theme", newTheme);
  updateThemeIcon(newTheme);
});

// Update icon based on theme
function updateThemeIcon(theme) {
  if (theme === "dark") {
    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");
  } else {
    themeIcon.classList.remove("fa-sun");
    themeIcon.classList.add("fa-moon");
  }
}

// Contact Form Submission with Toast
const contactForm = document.getElementById("contactForm");
const successToast = new bootstrap.Toast(
  document.getElementById("successToast")
);

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  successToast.show();
  setTimeout(() => contactForm.reset(), 500);
});

// Smooth Scroll to Contact Section
document.getElementById("btnContact").addEventListener("click", () => {
  document.getElementById("contact").scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
});
