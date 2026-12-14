const checkbox = document.getElementById("accept-risk");
const continueButton = document.getElementById("accept-continue");
const status = document.getElementById("agreement-status");

checkbox.addEventListener("change", () => {
  continueButton.disabled = !checkbox.checked;
});

continueButton.addEventListener("click", () => {
  if (!checkbox.checked) return;
  status.textContent = "Demo only: no account was created and your agreement acceptance was not recorded.";
});