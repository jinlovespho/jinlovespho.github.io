# jinlovespho.github.io

Personal academic website. Single-page layout modeled on [kjae0.github.io](https://kjae0.github.io/),
set in Google Sans Flex (the face used on [COOK-E](https://worv-ai.github.io/COOK-E/)).

Built natively by GitHub Pages from `main`; there is no Actions workflow.

## Editing

| What | Where |
|---|---|
| Name, links, avatar, Scholar id, CV path | `_config.yml` |
| Bio paragraphs and section headings | `index.html` |
| News (first 5 shown, rest collapsed) | `_data/news.yml` |
| Publications (BibTeX is generated from these fields) | `_data/publications.yml` |
| Education | `_data/education.yml` |
| Collaborative projects | `_data/projects.yml` |
| Colors and type | `style.scss` |
| Year filter, BibTeX dialog | `assets/main.js` |

Adding a paper means appending a block to `_data/publications.yml` and dropping its
teaser image in `tn/`. Blank fields (`arxiv:`, `code:`, `website:`, `award:`) simply don't render.
Education and project entries take an optional `logo:` (44×44, e.g. `images/logos/kaist.png`).

## Local preview

```bash
bundle install
bundle exec jekyll serve --livereload   # http://localhost:4000
```

Requires Ruby 3+ (`brew install ruby`).
