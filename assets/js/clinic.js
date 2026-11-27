function updateOpenStatus() {
  const now = new Date(),
    day = now.getDay(),
    minutes = now.getHours() * 60 + now.getMinutes();
  const open =
    day === 0
      ? false
      : day === 6
        ? minutes >= 540 && minutes < 840
        : minutes >= 480 && minutes < 1080;
  const status = document.querySelector(".clinic-status"),
    indicator = document.querySelector("#open-status");
  status.classList.toggle("is-open", open);
  status.classList.toggle("is-closed", !open);
  indicator.textContent = open ? "Open now" : "Closed now";
}
updateOpenStatus();
setInterval(updateOpenStatus, 60000);
document.querySelector("#appointment-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.checkValidity()) {
    form.querySelector(":invalid")?.focus();
    return;
  }
  form.querySelector(".appointment-status").textContent =
    "Demo only: nothing was sent. Open the full website to contact the clinic.";
  form.reset();
});
