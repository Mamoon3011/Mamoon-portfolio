# Md Mamoon Rashid — Portfolio

A responsive personal portfolio built with React and Vite. The site highlights Java Full Stack development skills, project case studies, public GitHub activity, education, resume and contact options.

## Stack

- React + Vite
- Plain CSS with responsive layouts and dark/light themes
- GitHub public REST API for profile and repository information

## Run locally

```bash
npm install
npm run dev
```

Create a local `.env` file from `.env.example` if you want to configure the optional LeetCode profile link.

## Build

```bash
npm run build
npm run preview
```

## Optional integrations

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
