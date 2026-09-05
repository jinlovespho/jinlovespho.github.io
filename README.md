# jinlovespho.github.io

Personal academic website — a Jekyll port of the [Jon Barron](https://jonbarron.info/)
single-page design, following [leonidk.github.io](https://github.com/leonidk/leonidk.github.io).

Built natively by GitHub Pages from `main`; there is no Actions workflow.

## Editing

| What | Where |
|---|---|
| Name, links, avatar, Scholar id, CV path | `_config.yml` |
| Bio paragraphs and section headings | `index.html` |
| Publications | `_data/publications.yml` |
| Collaborative projects | `_data/projects.yml` |
| Colors and type | `style.scss` |

Adding a paper means appending a block to `_data/publications.yml` and dropping its
teaser image in `tn/`. Blank fields (`arxiv:`, `code:`, `website:`) simply don't render.

## Local preview

```bash
bundle install
bundle exec jekyll serve --livereload   # http://localhost:4000
```

Requires Ruby 3+ (`brew install ruby`).
