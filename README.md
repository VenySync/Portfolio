# Elaveny Sivanesan — Developer Portfolio

A premium, fully responsive personal portfolio built with React, Vite, Tailwind CSS, Framer Motion and Lucide icons.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for production

```bash
npm run build
npm run preview
```

## Personalising content

| What | Where |
| --- | --- |
| Name, email, socials, tagline, CV path | `src/data/profile.js` |
| Skills and categories | `src/data/skills.js` |
| Projects (titles, descriptions, tech tags, GitHub/demo URLs) | `src/data/projects.js` |
| Education, experience, certifications | `src/data/timeline.js` |

## Adding your profile photo

Place your photo at `public/images/profile.jpg`. The `ProfileImage` component shows an elegant
placeholder until the file exists; once added, the photo is picked up automatically.

## Replacing the CV

Place your CV at `public/documents/Elaveny_Sivanesan_CV.pdf`. Both Download CV buttons use this
path and save the file as `Elaveny_Sivanesan_CV.pdf`. A different filename requires updating
`cvPath` and `cvDownloadName` in `src/data/profile.js`.

## Certificate images

Put images in `public/images/` (for example `cert-1.png`) and set each entry's `image` field in
`src/data/timeline.js` to `/images/cert-1.png`. Missing images fall back to a styled placeholder.

## Contact form

The form performs client-side validation only. To deliver real messages, integrate an email
service (EmailJS, Formspree, Web3Forms) or a backend endpoint in `src/components/Contact.jsx`.
