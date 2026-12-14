const tiers = new Map([
  ["starter", { name: "Tier 1 · Starter", amount: "KES 1,000", rate: "7%" }],
  ["core", { name: "Tier 2 · Core", amount: "KES 5,000", rate: "10%" }],
  ["growth", { name: "Tier 3 · Growth", amount: "KES 10,000", rate: "13%" }],
  ["plus", { name: "Tier 4 · Plus", amount: "KES 25,000", rate: "16%" }],
  ["premium", { name: "Tier 5 · Premium", amount: "KES 50,000", rate: "20%" }],
  ["elite", { name: "Tier 6 · Elite", amount: "KES 200,000", rate: "24%" }]
]);

const params = new URLSearchParams(window.location.search);
const tier = tiers.get(params.get("tier"));
const name = document.getElementById("tier-name");
const amount = document.getElementById("tier-amount");
const rate = document.getElementById("tier-rate");
const button = document.getElementById("run-demo");
const status = document.getElementById("demo-status");

if (tier) {
  name.textContent = tier.name;
  amount.textContent = tier.amount;
  rate.textContent = `${tier.rate} (hypothetical)`;
  button.disabled = false;
  status.textContent = "This is a preview only. No funds or payment details are involved.";
} else {
  name.textContent = "No valid tier selected";
  status.textContent = "Return to Investment tiers and choose one of the six standard sample tiers.";
}

button.addEventListener("click", () => {
  if (!tier) return;
  status.textContent = "Demo complete — no M-Pesa request was sent and no payment or deposit was made.";
});