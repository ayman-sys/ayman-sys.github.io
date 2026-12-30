# Ayman Shaikh, portfolio

Live at [ayman-sys.github.io](https://ayman-sys.github.io/). Every push to `main` that passes lint, tests and build is deployed by GitHub Actions.

Personal site built with Vue 3, TypeScript and Vite. No UI framework. Fonts (Hanken Grotesk and Fira Code) are self-hosted.

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run build` | Type-checks, then writes the site to `dist/` |
| `npm test` | Unit and component tests (Vitest) |
| `npm run lint` | ESLint |

## Where things are

- `src/components/SidePanel.vue` is the fixed left panel; below 960 px `MobileMenu.vue` replaces its navigation.
- `src/content/profile.ts` holds the projects, jobs and skills. Edit this file to update them.
- `src/solutions/` has the three solved problems from the Live code section. The page imports each file twice: once to run it and once as text to display, so the code shown is always the code running.
- `src/components/workbench/` is the interface around those solutions.
- `src/components/CodeCity.vue` draws this repository. `vite.config.ts` counts the lines in each source file at build time.
- `public/Ayman_Shaikh_Resume.pdf` is the file behind the Resume button.

## Design credit

The colours, type styling and components are adapted from [bchiang7/v4](https://github.com/bchiang7/v4) by [Brittany Chiang](https://brittanychiang.com), used under the MIT License. Keep the footer credit and `public/THIRD_PARTY_LICENSES.txt`: the author asks for a link back, and the license requires its notice to stay with the code.
