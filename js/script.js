// Small rotating role label and contact form validation.
const roleText = document.getElementById("roleText");
const roles = ["Full Stack Developer", "Java Developer", "Web Developer"];
let roleIndex = 0;
if (roleText) {
  window.setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleText.textContent = roles[roleIndex];
  }, 2400);
}

document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  status.textContent = "";

  const fields = [...form.querySelectorAll("input, textarea")];
  let isFormValid = true;

  fields.forEach((field) => {
    const valid = field.checkValidity();
    field.classList.toggle("is-valid", valid);
    field.classList.toggle("is-invalid", !valid);
    if (!valid) isFormValid = false;
  });

  if (isFormValid) {
    status.textContent = "All fields are valid! Connect a backend/form service to send this message.";
    form.reset();
    fields.forEach((field) => field.classList.remove("is-valid", "is-invalid"));
  } else {
    status.textContent = "Please correct the highlighted fields.";
  }
});

form.querySelectorAll("input, textarea").forEach((field) => {
  field.addEventListener("input", () => {
    field.classList.remove("is-valid", "is-invalid");
    status.textContent = "";
  });
});
