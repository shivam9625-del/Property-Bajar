# Property Bajar

Real estate lead-generation landing page built with HTML, CSS, and JavaScript for **GitHub Pages** deployment and **GTM / GA4** conversion tracking practice.

## Included Tracking Events (`window.dataLayer`)
- `generate_lead` (Form submit with `lead_interest`, `lead_budget`, `utm_source`, `gclid`)
- `whatsapp_click` (Hero, Floating, and Thank You page WhatsApp CTAs)
- `phone_call_click` (Header Call Now CTA)
- `project_interest_click` (Project card Get Details buttons)
- `thank_you_page_view` (Confirmation page load)

## Files
- `index.html` — Main landing page & lead form
- `thank-you.html` — Confirmation page
- `privacy-policy.html` — Privacy & cookies policy
- `style.css` — Responsive styles
- `script.js` — GCLID/UTM capture & `dataLayer.push()` tracking
