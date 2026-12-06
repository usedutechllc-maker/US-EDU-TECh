# US Edu Tech website

Static website for **US Edu Tech** (usedutech.org): study abroad guidance for students from every country, covering the USA, UK, Canada, Australia, Germany, Ireland, New Zealand and France.

Plain HTML, CSS and JavaScript. No build step and no dependencies.

## Structure

```
index.html                 Home
destinations.html          Compare all 8 destinations
study-in-*.html            One page per country
programs.html              Program finder
how-it-works.html          Process and timeline
visa-guide.html            Student visa guide and checklist
agencies.html              For recruitment agencies
universities.html          For universities and colleges
global-programs.html       Exchange and research programs
gallery.html               Photo gallery
campus-videos.html         Campus videos
about.html, faq.html, contact.html, privacy.html, 404.html
assets/style.css           All styles
assets/site.js             All scripts (menu, finder, checklist, gallery, videos, forms)
vercel.json                Vercel settings (clean URLs)
sitemap.xml, robots.txt    SEO
```

## Deploy on Vercel

1. Create a new GitHub repository and upload every file in this folder to the repository root (index.html must be at the top level).
2. In Vercel, choose **Add New → Project**, import the repository.
3. Framework preset: **Other**. Leave Build Command and Output Directory empty.
4. Click **Deploy**.
5. To use usedutech.org: Vercel → Project → **Settings → Domains** → add `usedutech.org` and `www.usedutech.org`, then update DNS at your domain registrar as Vercel shows.

Every push to the `main` branch redeploys the site automatically.

## Before going live

- **Contact form:** it currently shows a confirmation only. To receive messages, create a free form at formspree.io and connect it (see below).
- **Photos and video thumbnails** load from `https://usedutech.org/images/...`. If you move the domain to Vercel, the old server stops serving them. Copy the old `images/` folder (large-images, small-images, video-thumbnail) into this repo, then in `assets/site.js` change
  `var MEDIA_BASE = "https://usedutech.org/images/";` to `var MEDIA_BASE = "images/";`
- **Campus video playback:** set `VIDEO_BASE` in `assets/site.js` to the folder that holds the video files.
- Review country visa and work facts with a counselor, and have the privacy policy reviewed.

## Connecting the contact form (Formspree)

1. Create a form at formspree.io and copy its endpoint, e.g. `https://formspree.io/f/abcdwxyz`.
2. In `contact.html`, change `<form class="form-card" data-demo novalidate>` to
   `<form class="form-card" action="https://formspree.io/f/abcdwxyz" method="POST">`
3. Add `name="..."` attributes to each input (for example `name="name"`, `name="email"`, `name="message"`).
