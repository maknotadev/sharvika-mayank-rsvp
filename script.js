const form = document.getElementById("rsvpForm");
const message = document.getElementById("formMessage");
const submitBtn = document.getElementById("submitBtn");
const countInput = document.getElementById("guestCount");
const countDisplay = document.getElementById("guestCountDisplay");

function setGuestCount(value) {
  const count = Math.max(1, Math.min(10, Number(value) || 1));
  countInput.value = String(count);
  countDisplay.textContent = String(count);
}
document.getElementById("minusGuest").addEventListener("click", () => setGuestCount(Number(countInput.value) - 1));
document.getElementById("plusGuest").addEventListener("click", () => setGuestCount(Number(countInput.value) + 1));

document.querySelectorAll('input[name="attendance"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    document.querySelectorAll(".attendance-card").forEach(card => card.classList.remove("selected"));
    radio.closest(".attendance-card").classList.add("selected");
  });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  message.className = "form-message";
  message.textContent = "";
  if (document.getElementById("website").value) return;

  const endpoint = window.RSVP_CONFIG?.endpoint?.trim();
  if (!endpoint) {
    message.classList.add("error");
    message.textContent = "The RSVP form is not connected yet. Please check back shortly.";
    return;
  }

  const data = Object.fromEntries(new FormData(form).entries());
  data.guestName = (data.guestName || "").trim();
  data.guestCount = countInput.value;
  if (!data.guestName || !["Yes", "No"].includes(data.attendance)) {
    message.classList.add("error");
    message.textContent = "Please complete the required fields.";
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "SENDING…";
  try {
    await fetch(endpoint, { method: "POST", mode: "no-cors", body: new URLSearchParams(data) });
    form.reset();
    setGuestCount(1);
    document.querySelector('input[name="attendance"][value="Yes"]').checked = true;
    document.querySelectorAll(".attendance-card").forEach(card => card.classList.toggle("selected", card.querySelector("input").value === "Yes"));
    message.textContent = "Thank you. Your response has been sent with love.";
  } catch (error) {
    message.classList.add("error");
    message.textContent = "We couldn't send your response. Please try again.";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "SEND MY RSVP";
  }
});
