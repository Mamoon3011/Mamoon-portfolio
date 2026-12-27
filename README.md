# Md Mamoon Rashid — Portfolio

A responsive personal portfolio built with React and Vite. The site highlights Java Full Stack development skills, project case studies, public GitHub activity, education, resume and contact options.

## Stack

- React + Vite
- Plain CSS with responsive layouts and dark/light themes
- GitHub public REST API for profile and repository information
- Formspree (optional) for contact form delivery

## Run locally

```bash
npm install
npm run dev
```

Create a local `.env` file from `.env.example` when you want to configure optional integrations.

## Build

```bash
npm run build
npm run preview
```

## Optional integrations

### Contact form

The contact form validates inputs in the browser and posts to a Formspree endpoint. It will not send messages until a form endpoint has been configured.

1. Create a form at [Formspree](https://formspree.io/).
2. Copy the form endpoint.
3. Set `VITE_CONTACT_FORM_ENDPOINT` to that URL in your local `.env` and in the Vercel project environment variables.
4. Redeploy and test with a message you can verify.

Do not put private API keys in frontend environment variables. Vite exposes variables prefixed with `VITE_` to the browser; only use a public form endpoint here.

### LeetCode profile

Set `VITE_LEETCODE_PROFILE_URL` to your public LeetCode profile URL to activate the personal profile link. Personal stats are not fabricated or displayed until a verified profile is connected.

### GitHub activity

The portfolio reads public profile and repository data from the GitHub REST API for `Mamoon3011`. The contribution chart is loaded from a public contribution-chart image service. Temporary rate limits or third-party outages may hide these widgets; the GitHub profile link remains available.

## Content maintenance

- Replace `public/resume.pdf` with the latest resume using the same filename.
- Replace `public/profile.jpg` when updating the portfolio portrait.
- Add verified certificates to the Certifications & Training section when the certificate name, issuer and date are available.
- Keep project capabilities aligned with the repository documentation. Veyora's Razorpay integration is optional and disabled by default. Aurevia Bank uses mock-only payments and is a local demonstration, not a production banking platform.

## Deployment

The repository is configured for Vercel's standard Vite deployment. Build command: `npm run build`. Output directory: `dist`.
