document.querySelector("#school-enquiry")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.checkValidity()) {
    form.querySelector(":invalid")?.focus();
    return;
  }
  form.querySelector(".form-status").textContent =
    "Demo only: nothing was sent. Open the full website to connect with the admissions team.";
  form.reset();
});
