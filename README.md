# Stephanie Anne Counselling

React / Vite website with an embedded Formspree enquiry form. All enquiry buttons now scroll to the form instead of opening Client-Led. No separate backend or new npm dependency is needed.

## Formspree configuration and deployment

The website is already configured to submit to `https://formspree.io/f/meakgkop` in `src/components/EnquiryForm.jsx`. This public form endpoint is not a secret. No environment variables or GitHub repository secrets are required.

1. Confirm the notification email address in the Formspree dashboard is verified and correct (the existing site lists `Stephanieanne@client-led.uk`; confirm this is still the intended inbox).
2. Commit these website files and push to `main`. Vercel builds and deploys the site from the repository root (Vite preset, build command `npm run build`, output directory `dist`). The root-level deploy.yml is an inactive legacy GitHub Pages workflow; it is not needed for Vercel.
3. Send a test enquiry containing fictitious details and confirm the success message, Formspree dashboard entry and notification email. Confirm the reply-to address, and test on mobile. Configure Formspree's spam controls and domain restriction if available for the chosen plan. If enabling a separate CAPTCHA challenge, test it with the AJAX flow before publishing.

## Local development

Run `npm ci` and `npm run dev`. For production run `npm run build`.

## Privacy before launch

This is a counselling site. The form is deliberately for initial contact and general appointment questions, not counselling notes or medical details. Review Formspree's data processing agreement, transfer safeguards, retention, access and notification settings and the practice's UK GDPR lawful bases (including any applicable special-category condition). Publish or update the practice's own privacy notice and link it from the form. The provider privacy link does not replace the practice's notice. Do not use real client data to test.

## Colour palette

The floral reference palette is defined in `tailwind.config.js`: sage `#A5AB94`, light sage `#C3C9B3`, linen `#F1E3D3`, peach `#F1CEB8`, and coral `#EE9E87`. Dark forest `#425340` and muted green `#465144` are used for readable buttons and text. The hero gradient, opening animation, favicon, form and section backgrounds use the same scheme.
