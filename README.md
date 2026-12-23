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

Edit [`_data/projects.yml`](_data/projects.yml). Each project is a block like this (newest first):

```yaml
- name: Project name
  status: Building
  started: Dec 2026
  description: One or two lines on what it is and who it's for.
  link: https://example.com   # optional
  finished: 2026-12-15        # optional, shown instead of status
```

Indentation matters: keep the two spaces before `status`, `started` and so on.

## Other edits

- Home page text: `index.html`
- Home page intro line: `index.html`
- Site name, tagline, domain: `_config.yml`
- Look and feel: `_includes/style.css` (inlined into every page for speed)
