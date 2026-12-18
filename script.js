// Property Bajar — GTM & GA4 DataLayer Tracking Script
window.dataLayer = window.dataLayer || [];

// 1. Capture GCLID & UTM parameters from URL and persist in localStorage
(function () {
  const params = new URLSearchParams(window.location.search);
  const trackingKeys = ["gclid", "utm_source", "utm_campaign"];

  trackingKeys.forEach(function (key) {
    const val = params.get(key);
    if (val) {
      localStorage.setItem("pb_" + key, val);
    }
    const input = document.getElementById(key);
    if (input) {
      input.value = localStorage.getItem("pb_" + key) || val || "";
    }
  });
})();

// 2. Track Phone Call Click
const headerCallBtn = document.getElementById("header-call-btn");
if (headerCallBtn) {
  headerCallBtn.addEventListener("click", function () {
    window.dataLayer.push({
      event: "phone_call_click",
      click_location: "header"
    });
  });
}

// 3. Track WhatsApp Clicks
["hero-wa-btn", "floating-wa"].forEach(function (id) {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener("click", function () {
      window.dataLayer.push({
        event: "whatsapp_click",
        click_location: id
      });
    });
  }
});

// 4. Track Project Card Clicks & scroll to form
document.querySelectorAll(".select-project").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const projectName = btn.getAttribute("data-project") || "Unknown";
    window.dataLayer.push({
      event: "project_interest_click",
      project_name: projectName
    });
  });
});

// 5. Track Lead Form Submit -> redirect to thank-you.html
const leadForm = document.getElementById("lead-form");
if (leadForm) {
  leadForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("full-name").value.trim();
    const interest = document.getElementById("interest").value;
    const budget = document.getElementById("budget").value;
    const gclid = localStorage.getItem("pb_gclid") || "";
    const utmSource = localStorage.getItem("pb_utm_source") || "direct";

    window.dataLayer.push({
      event: "generate_lead",
      lead_interest: interest,
      lead_budget: budget,
      utm_source: utmSource,
      gclid: gclid
    });

    const targetUrl =
      "thank-you.html?name=" +
      encodeURIComponent(name) +
      "&interest=" +
      encodeURIComponent(interest) +
      "&budget=" +
      encodeURIComponent(budget);

    setTimeout(function () {
      window.location.href = targetUrl;
    }, 250);
  });
}
