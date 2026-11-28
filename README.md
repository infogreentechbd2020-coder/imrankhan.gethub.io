# Md Imran Khan — Portfolio

A personal portfolio website for a Graphic & Motion Designer, built with [Astro](https://astro.build). It's fast, responsive and SEO-ready, and it publishes for free on GitHub Pages.

---

## 1. What's inside

```
├── .github/workflows/deploy.yml   ← publishes the site automatically
├── astro.config.mjs               ← your GitHub Pages address (edit once)
├── public/                        ← files served as-is
│   ├── fonts/                     ← DM Sans (self-hosted)
│   ├── media/videos/              ← your MP4 videos
│   ├── media/posters/             ← video cover images
│   ├── favicon.svg
│   └── og-image.png               ← image shown when the link is shared
└── src/
    ├── data/                      ← ✏️  ALL YOUR CONTENT LIVES HERE
    │   ├── site.ts                ← name, email, socials, showreel, about
    │   ├── projects.ts            ← your projects
    │   └── services.ts            ← services + process steps
    ├── assets/projects/           ← your project images (auto-optimized)
    ├── components/                ← page sections (Hero, Work, About…)
    ├── layouts/BaseLayout.astro   ← SEO tags, header, footer
    ├── pages/                     ← home, project pages, 404, sitemap
    ├── scripts/main.js            ← menu, filters, animations
    └── styles/global.css          ← colours, fonts, layout
```

**Sections on the home page:** Hero → Showreel → Selected Work (with filters) → Services → Process → About → Contact.
Each project also gets its own case-study page at `/work/<slug>/`.

---

## 2. Edit your content

You only need to edit files in **`src/data/`**. Anything in `[square brackets]` is a placeholder: replace it with your real information.

### Your details — `src/data/site.ts`
- `email`: your real email address.
- `socials`: paste your full profile URLs. Empty ones stay hidden.
- `showreel`: set `type` to `'youtube'`, `'vimeo'` or `'video'` and fill in the `id` or `src`.
- `about`: your bio, tools, experience and education.
- `resumeFile`: put your CV PDF in `public/` and write its filename, e.g. `'/Md-Imran-Khan-CV.pdf'`. The "Download CV" button appears automatically.

### Add a project — `src/data/projects.ts`
1. Create a folder: `src/assets/projects/my-project/`
2. Put your images in it (JPG or PNG, about 2400 px wide is plenty). Astro converts them to AVIF/WebP and resizes them for you.
3. Copy one project block in `projects.ts` and edit it:
   ```ts
   {
     slug: 'my-project',               // becomes /work/my-project/
     title: 'Project Name',
     client: 'Client Name',            // '' to hide
     year: '2025',
     categories: ['Brand Identity', 'Logo Animation'],
     summary: 'One or two sentences.',
     role: 'Brand & Motion Designer',
     tools: ['Illustrator', 'After Effects'],
     aspect: 'landscape',              // landscape | portrait | square
     cover: { type: 'image', src: 'projects/my-project/cover.jpg', alt: 'Describe the image' },
     overview: '…',
     challenge: '…',                   // '' to hide
     solution: '…',                    // '' to hide
     outcome: '',                      // only real results, '' to hide
     gallery: [
       { type: 'image', src: 'projects/my-project/01.jpg', alt: '…' },
       { type: 'video', src: '/media/videos/my-project.mp4', poster: '/media/posters/my-project.jpg', alt: '…' },
       { type: 'youtube', id: 'VIDEO_ID', alt: '…' },
     ],
   },
   ```
4. Delete the placeholder projects you don't need.

**Grid tip:** on desktop, a `landscape` card sits beside a `portrait` card, and two `square` cards sit side by side. Alternate landscape and portrait for neat rows.

**Video tips:** export MP4 (H.264) at 1080p or smaller, keep loops short (5–15 MB), and always add a `poster` image. Videos only play while they're on screen. For long videos, use YouTube or Vimeo instead. Those players only load when someone clicks play, which keeps the site fast.

**Filters** are created automatically from the categories your projects use.

---

## 3. Publish on GitHub Pages (step by step)

1. **Create a GitHub account** at github.com, if you don't have one yet.
2. **Create a new repository.**
   - Name it `<your-username>.github.io` for the address `https://<your-username>.github.io`, **or**
   - Give it any name (e.g. `portfolio`) for the address `https://<your-username>.github.io/portfolio`.
3. **Edit `astro.config.mjs`** to match the name you chose (the instructions are inside the file):
   ```js
   site: 'https://your-username.github.io',
   base: '/',            // or '/portfolio' if you used another repo name
   ```
4. **Upload the project.** On the repository page, click **Add file → Upload files** and drag in everything from this folder, including the `.github` folder. (On a Mac, press `Cmd + Shift + .` to show hidden folders.) Then click **Commit changes**.
5. **Turn on Pages.** Go to **Settings → Pages**, and under **Source** choose **GitHub Actions**.
6. **Wait about 2 minutes.** Open the **Actions** tab and look for a green tick. Your site is now live at the address from step 2.

From then on, every change you commit (including edits made directly on github.com) republishes the site automatically.

---

## 4. Work on your computer (optional)

Install [Node.js](https://nodejs.org) (version 20 or newer), then in this folder run:

```bash
npm install      # first time only
npm run dev      # live preview at http://localhost:4321
npm run build    # build the final site into /dist
```

---

## 5. Before you go live: checklist

- [ ] Real email and social links in `site.ts`
- [ ] Showreel added (or the placeholder kept on purpose)
- [ ] About text, tools and experience filled in
- [ ] Placeholder projects replaced with your real work
- [ ] `site` and `base` set in `astro.config.mjs`
- [ ] Optional: CV uploaded and `resumeFile` set

Built with Astro. Font: DM Sans (SIL Open Font License).
