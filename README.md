# Dhruv Mittal — Portfolio

A static, GitHub Pages-compatible personal portfolio built with plain HTML, CSS, and JavaScript.

## Structure

- `index.html` — semantic site content and hash-routed views
- `styles.css` — complete visual system and responsive layout
- `script.js` — navigation transitions, pointer interactions, mobile menu, and accessibility behavior
- `assets/Dhruv_Mittal_Resume.pdf` — résumé linked from the site
- `assets/favicon.svg` — site icon

## Deploy on GitHub Pages

1. Create a new GitHub repository.
2. Add these files at the repository root.
3. Commit and push to the `main` branch.
4. Open **Settings → Pages** in the repository.
5. Under **Build and deployment**, select **Deploy from a branch**.
6. Select `main` and `/(root)`, then save.

No build step, package manager, backend, database, or server is required.

## Repository project deployment

All internal asset paths are relative (`./...`) and the site uses hash routes such as `#/projects`, so it works both at a user Pages root and under a project repository URL.

## Content source

Professional details are based on the supplied résumé. If you later want to add a headshot, additional experience, publication links, or project repository URLs, edit the corresponding sections in `index.html`.
