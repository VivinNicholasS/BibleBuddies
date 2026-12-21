# Bible Buddies

Visual Bible stories, study guides, family trees, Kids Corner activities, and reading plans for the whole family (`@bible_buddies.official`).

## Features

- **Hero & Daily Bible Verse:** Daily Scripture encouragement with **KJV**, **NIV**, and **ESV** translation switching and one-click copy.
- **Reels Library:** Filterable and searchable Bible breakdown reels with study notes modals.
- **Seasonal / Christmas Spotlight:** Interactive prophecy poll, season switcher, and expandable prophecy breakdowns.
- **Study Guides & Read-Aloud Stories:** Complete topical lists (Ten Commandments, 12 Tribes, INRI, Christmas Prophecies) and 5-minute family stories with discussion questions and prayers.
- **Kids Corner:**
  - Weekly Memory Verse with progressive word-hiding practice
  - 8-question interactive Bible Quiz
  - Interactive Noah's Ark SVG colouring studio with PNG download
  - Kids worship sing-alongs and 5-minute parent conversation prompts
- **Bible Family Tree:** Interactive lineage explorer from Adam to Jesus.
- **Reading Plans:** 7-Day Christmas Reading Plan and a 10-plan directory with `localStorage` progress tracking.

## Project Structure

```text
bible-buddies/
├── index.html          # Main semantic HTML page
├── styles.css          # Dark navy blue theme & responsive styles
├── app.js              # Client-side interactivity & state
├── server.js           # Zero-dependency Node.js HTTP server (PORT env var)
├── package.json        # Node.js manifest (>=22)
├── .firebaserc         # Google Cloud / Firebase project binding
├── .gcloudignore       # Cloud Run upload exclusions
├── .gitignore          # Git exclusions
└── assets/
    ├── hero_family_bible.jpg
    └── nativity_bethlehem.jpg
```

## Run Locally

Requires **Node.js 22+** (or any static file server).

```bash
npm start
```

Then open `http://localhost:8080` in your browser.

## Deploy to Google Cloud Run

```bash
gcloud alpha run deploy bible-buddies \
  --source . \
  --no-build \
  --base-image=nodejs22 \
  --run-upload \
  --region=asia-southeast1 \
  --allow-unauthenticated
```
