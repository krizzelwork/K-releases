const APK_URL = "https://github.com/krizzelwork/K-releases/releases/download/latest/K-android.apk";

const form = document.getElementById("download-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const sourceInput = document.getElementById("source");
const websiteInput = document.getElementById("website");
const button = document.getElementById("download-button");
const errorEl = document.getElementById("error");

function showError(message) {
  errorEl.hidden = false;
  errorEl.textContent = message;
}

function clearError() {
  errorEl.hidden = true;
  errorEl.textContent = "";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearError();

  const name = nameInput.value.trim();
  if (name.length < 2 || name.length > 60) {
    showError("Please enter your name (2 to 60 characters).");
    return;
  }

  const email = emailInput.value.trim();
  if (email !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showError("Please enter a valid email, or leave it blank.");
    return;
  }

  button.disabled = true;
  try {
    const response = await fetch(`${API_BASE}/api/download`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        source: sourceInput.value,
        platform: "android",
        referrer: document.referrer,
        utmSource: new URLSearchParams(window.location.search).get("utm_source") ?? "",
        website: websiteInput.value,
      }),
    });
    const data = await response.json();
    if (!response.ok || data.url !== APK_URL) {
      showError(
        data.error === "rate_limited"
          ? "Please wait a moment and try again."
          : data.error === "invalid_name"
            ? "Please enter your name (2 to 60 characters)."
            : "Could not start the download.",
      );
      button.disabled = false;
      return;
    }
    window.location.assign(data.url);
  } catch {
    showError("Could not start the download.");
    button.disabled = false;
  }
});
