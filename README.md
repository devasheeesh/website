# devasheesh.com — personal site

A plain Jekyll site hosted free on GitHub Pages. No build tools needed on your laptop: edit files on github.com and the site rebuilds itself in about a minute.

## Write a new essay (2 minutes)

1. On GitHub, open the `_posts` folder and click **Add file → Create new file**.
2. Name it `YYYY-MM-DD-short-title.md`, for example `2026-12-15-why-i-build-small.md`. The date in the name is the publish date; the rest becomes the URL (`/essays/why-i-build-small/`).
3. Paste this at the top, then write below it in Markdown:

   ```
   ---
   title: Why I build small
   ---

   First paragraph here.
   ```
4. Click **Commit changes**. It appears on the home page and under Essays within a minute or two.

Drafts: put the file in a `_drafts` folder instead (create it the first time). Move it to `_posts` when ready.
Images: upload them to an `assets/img` folder and use `![alt text](/assets/img/photo.jpg)`.

## Update projects or about

Edit `projects.md` or `about.md` on GitHub and commit. Each project is a `###` heading, a status line in *italics*, and a short paragraph.

## Change name, tagline, domain

All in `_config.yml`.

## Files

| File | What it is |
|---|---|
| `_posts/` | Essays, one Markdown file each |
| `projects.md` | Projects page |
| `about.md` | About page |
| `index.html` | Home page (intro + recent essays) |
| `_config.yml` | Site name, description, domain |
| `assets/style.css` | All the styling |
| `_layouts/`, `_includes/` | Page templates (rarely touched) |
| `CNAME` | Your domain, for GitHub Pages |

## Preview locally (optional)

```
gem install bundler && bundle install
bundle exec jekyll serve
```
Then open http://localhost:4000.
