# Editing the site's content

Everything you will want to change lives in this folder: text, projects, poems and images.
You don't need to touch any code.

```
content/
  profile.yml          your name, slogan, intro, "About me", skills, links, photo
  services.yml         the services on the Services page
  poems.yml            the poems on the Services page
  more-repos.yml       the small repos under "More on GitHub"
  images/              your photo (and any shared image)
  projects/
    bike-health/       one folder per project. The folder name is the URL:
      project.yml        /he/projects/bike-health/
      cover.png          (optional) the project's picture
      screen-1.png       (optional) screenshots
```

Every text has three versions: `he` (Hebrew, the main language), `en` and `es`.
All three are required. If one is missing, the site won't build, and the error names the file and the field.

## Try it locally

```bash
npm run dev      # http://localhost:5173 . The page updates as soon as you save a file
```

If you made a mistake, the terminal and the browser show a message like
`[content] content/projects/wi-bye/project.yml: "es.title" is missing`.

## Common changes

| I want to… | Do this |
|---|---|
| Change the slogan | `profile.yml` → `slogan`. Each item is one line of the big headline. The last line gets the white highlight. |
| Change the intro or "About me" | `profile.yml` → `intro` / `about` |
| Add my photo | Put `me.jpg` in `content/images/`, then set `photo: me.jpg` in `profile.yml`. A portrait (4:5) of about 800×1000 px works best. |
| Add a project | Copy a folder in `projects/`, rename it (a-z, 0-9 and `-` only) and edit its `project.yml` |
| Put a project on the home page | `featured: true` in its `project.yml` |
| Reorder projects | Change the `order:` numbers (1 = first) |
| Give a project a picture | Put `cover.png` (or .jpg/.webp, about 1200×800) in the project's folder, then set `cover: cover.png` |
| Add screenshots to a project page | Put the files in the project's folder and list them under `screenshots:` (see the comment in any `project.yml`) |
| Hide a project | Delete its folder (it stays in git history) |
| Add a real poem | `poems.yml`: replace a sample and delete its `placeholder: true` line |
| Change a service | `services.yml` |
| Change the words in the moving strip | `profile.yml` → `ticker` |

Interface text, such as buttons, menu labels and the privacy and accessibility pages, is in
`src/i18n/ui/he.ts`, `en.ts` and `es.ts`.

## YAML in 30 seconds

```yaml
title: Plain text needs no quotes
tagline: 'Text with a colon: needs quotes'
stack: [React, Node.js, Docker]      # a short list on one line
highlights:                          # or one item per line
  - First point
  - Second point
body: |
  A "|" keeps line breaks exactly as written.
  Indent the lines by two spaces.
```

- Indentation matters. Use spaces, never tabs.
- `#` starts a comment.

## Images

- Supported formats: `.png`, `.jpg`, `.jpeg`, `.webp`, `.avif`, `.gif`, `.svg`.
- Images are fingerprinted and cached at build time, so replacing a file is enough. No cache clearing is needed.
- Keep files under about 400 KB. Export at about 1200 px wide, or use https://squoosh.app.
- Project covers and the photo are decorative or labelled automatically. Screenshots need an `alt` text in all three languages that describes what they show.

## Publishing a change

```bash
git add content
git commit -m "Update content"
git push
```

Railway rebuilds and redeploys automatically, usually in 1 to 2 minutes.
