# devasheesh.com

A plain Jekyll site hosted free on GitHub Pages. Nothing to install: edit files on github.com (or the GitHub mobile app), commit, and the site updates in 1–2 minutes.

## Publish a thought

1. Open the [`_posts`](_posts) folder → **Add file → Create new file**.
2. Name it `YYYY-MM-DD-short-title.md`, e.g. `2026-12-15-why-i-build-small.md`.
   - The date is the publish date. **Use today or earlier**: a future date stays hidden until that day.
   - The rest becomes the URL: `devasheesh.com/thoughts/why-i-build-small/`
3. Start the file with a title block, then write in Markdown:

   ```
   ---
   title: Why I build small
   ---

   First paragraph. A blank line starts a new paragraph.

   ## A subheading

   **bold**, *italic*, [a link](https://example.com)

   > A quote
   ```
4. **Commit changes**. Done.

Edit or delete a thought: open its file in `_posts`, use the pencil or the ⋯ menu → Delete.
Images: upload to `assets/img/` and write `![description](/assets/img/photo.jpg)`.

## Add a project

Open the [`_projects`](_projects) folder and create a file such as `my-project.md`. The file name becomes the URL: `devasheesh.com/projects/my-project/`

```
---
title: Project name
finished: 2026-12-15        # shown as 15 Dec 2026; leave it out and use "status: Building" if unfinished
description: One or two lines for the Projects page.
---

The details page, written in Markdown like a thought.
```

To show screenshots, put them in `assets/projects/`, list them under `shots:` and add `{% include shots.html %}` where they should appear. See [`running-coach.md`](_projects/running-coach.md).

Projects are listed newest first, with unfinished ones at the top.

## Other edits

- Home page text: `index.html`
- Home page intro line: `index.html`
- Site name, tagline, domain: `_config.yml`
- Look and feel: `_includes/style.css` (inlined into every page for speed)
