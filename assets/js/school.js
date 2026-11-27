document
  .querySelector("#school-enquiry")
  ?.querySelector("button")
  ?.addEventListener("click", (event) => {
    const form = event.currentTarget.closest("form");
    const invalidField = [...form.querySelectorAll("[required]")].find(
      (field) => !field.checkValidity(),
    );
    if (invalidField) {
      form.querySelector(".form-status").textContent = "Please complete the required fields.";
      invalidField.focus();
      return;
    }
    form.querySelector(".form-status").textContent = "Demo only. Nothing was sent or stored.";
    form.reset();
  });
