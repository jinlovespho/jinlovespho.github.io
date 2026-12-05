# jinlovespho.github.io

Personal academic website. Single-page layout modeled on [kjae0.github.io](https://kjae0.github.io/) with a left profile sidebar like [onground-korea.github.io](https://onground-korea.github.io/),
set in Google Sans Flex (the face used on [COOK-E](https://worv-ai.github.io/COOK-E/)).

Built natively by GitHub Pages from `main`; there is no Actions workflow.

## Editing

**Easiest: [Pages CMS](https://app.pagescms.org).** Sign in with GitHub, open this repo, and edit
Profile, News, Publications, Education and Industry projects in forms (with image upload).
Each save commits to `main` and the site republishes in a minute or two. The forms are defined in
`.pages.yml`.

Or edit the files directly:

| What | Where |
|---|---|
| Name, bio (Markdown), photo, links | `_config.yml` |
| News (all shown, newest first; `**bold**` works) | `_data/news.yml` |
| News text size | `news_font_size` in `_config.yml` |
| Profile photo size | `avatar_size` in `_config.yml` |
| Other text sizes (name, headings, About heading, paper titles, …) | `font_sizes` in `_config.yml` |
| Section headings (About, News, …, sidebar labels) | `section_titles` in `_config.yml` |
| Research-interest tags (sidebar) | `interests` in `_config.yml` |
| Visitor counts (sidebar: past week, past month, total) | `goatcounter` in `_config.yml` (your GoatCounter code; blank hides them) |
| Publications (venue text, links; BibTeX is generated) | `_data/publications.yml` |
| Education | `_data/education.yml` |
| Industry projects | `_data/projects.yml` |
| Layout | `index.html`, `_layouts/default.html` |
| Colors and type | `style.scss` |
| Year filter, BibTeX dialog | `assets/main.js` |

Your name is bolded in author lists automatically. A paper's `venue` is shown exactly as written
(e.g. "NeurIPS 2026 (under review)"); if it mentions review, arXiv or preprint, its BibTeX is `@misc`. Figures live in `tn/`,
photos and logos in `images/`; data files reference them as `/tn/x.jpg` and `/images/x.jpg`.

GitHub Pages builds with an old Sass compiler: avoid modern CSS syntax such as `rgb(0 0 0 / 35%)`
or `min()` in `style.scss` (the build fails even though a local build works).

## Local preview

```bash
bundle install
bundle exec jekyll serve --livereload   # http://localhost:4000
```

Requires Ruby 3+ (`brew install ruby`).
