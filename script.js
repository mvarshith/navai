const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

document.querySelectorAll("#navLinks a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Category cards preselect the matching option in the enquiry form.
document.querySelectorAll("[data-category]").forEach((link) => {
  link.addEventListener("click", () => {
    const categorySelect = document.getElementById("productCategory");
    categorySelect.value = link.dataset.category;
  });
});

// Front-end validation/demo only. Connect a backend or form service to receive submissions.
const enquiryForm = document.getElementById("enquiryForm");
const formStatus = document.getElementById("formStatus");

enquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!enquiryForm.checkValidity()) {
    enquiryForm.reportValidity();
    return;
  }

  const formData = Object.fromEntries(new FormData(enquiryForm).entries());
  console.log("Navai enquiry form submission:", formData);

  formStatus.textContent =
    "The form is working in preview mode, but this enquiry has not been sent. Connect a form backend before publishing.";
  enquiryForm.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
