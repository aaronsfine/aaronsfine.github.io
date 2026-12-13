# aaronsfine.github.io

Personal site of Aaron Fine: a multiclass "skill tree" of real projects, built with React and Vite and published with GitHub Pages at **https://aaronsfine.github.io**.

Every change pushed to `main` rebuilds and republishes the site automatically (see the **Actions** tab).

## Editing

All the words are in **`src/data/projects.js`**: the intro, contact details, the four classes, every project ("quest") and the work history. You never need to touch the layout code to change text.

- **Quick text change:** open `src/data/projects.js` on github.com, click the pencil icon, edit, then **Commit changes**. The site updates in about a minute.
- **Add a project:** copy one entry in `quests`, give it a new unique `id`, and set `cls` to `Artificer`, `Wizard`, `Bard` or `Paladin`. It appears in that branch of the tree automatically.
- **Bigger changes:** clone the repo, open it in Claude Code, and ask for what you want. Preview locally with `npm install` and then `npm run dev`, and commit and push when you're happy.

## Handy extras

- Link straight to one project: `https://aaronsfine.github.io/?quest=tablet` (use any quest `id`).
- Custom domain later: buy one, then add it under **Settings → Pages → Custom domain** and follow GitHub's DNS instructions.

## Files

- `src/data/projects.js`: all content
- `src/App.jsx`: page structure and the skill-tree behavior
- `src/styles.css`: colors, fonts and layout
- `.github/workflows/deploy.yml`: the automatic build and publish
