const configuredEmail = window.SITE_CONFIG?.contactEmail;
const emailLink = document.querySelector("[data-contact-email]");

if (
  emailLink &&
  typeof configuredEmail === "string" &&
  !configuredEmail.includes("REPLACE_ME") &&
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(configuredEmail)
) {
  emailLink.href = `mailto:${configuredEmail}`;
  emailLink.textContent = configuredEmail;
  emailLink.hidden = false;
} else {
  document.querySelector("[data-email-separator]")?.remove();
}
