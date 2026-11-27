# Week 13 — Student Manager (Vite + React + Tailwind CSS v4)

A small classroom SPA demonstrating controlled forms, practical validation, reusable components, props/children, React state/effects, routing, and debugging.

## 1. Run the project

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## 2. Features

- Dashboard with student cards, search, delete, and record count.
- Controlled registration form using `useState` and `onChange`.
- Validation for blank/short names, invalid email, and malformed student IDs.
- Reusable `Button`, `Card`, `Field`, `Input`, and `Badge` components. They demonstrate props and `children`.
- `useEffect` keeps student records in `localStorage`.
- React Router routes: `/`, `/add`, `/students/:id`, `/debug-lab`.
- `useNavigate` redirects to the dashboard after a successful form submission; `useParams` reads a student ID; `<Navigate>` redirects invalid URLs.
- Debugging lab with a counter, effect dependency, and console output.

## 3. Syllabus mapping

| Syllabus outcome | Project evidence |
|---|---|
| C1: Controlled forms, validation, reusable components, props and children | Registration form and `src/components` |
| C2: Build forms, validate input, test edge cases | Try empty name, one-character name, invalid email, and non-numeric/short ID |
| C3: React debugging, state/prop issues, code quality | Debugging Lab, browser console, React DevTools |
| C4: MP5 React SPA with routing, reusable components, shadcn/ui, deployed | Multi-page SPA structure, reusable UI components, deployment task below |

## 4. Suggested student tasks

1. Add a phone number field and validate it.
2. Add an Edit Student page and pre-fill the controlled form.
3. Add a confirmation dialog before deleting a student.
4. Add a department filter.
5. Refresh the browser and confirm that localStorage preserves the records.
6. Intentionally remove `count` from the Debug Lab effect dependency array, observe the bug, and restore it.

## 5. shadcn/ui setup (optional extension)

This starter uses small local UI primitives with shadcn-inspired styling so it runs immediately. To use official shadcn/ui components, initialize shadcn in this project and replace the corresponding primitives with generated components:

```bash
npx shadcn@latest init
npx shadcn@latest add button card input label badge alert-dialog
```

Keep Tailwind CSS v4 and the `@` alias already configured in `vite.config.js` and `jsconfig.json`. If the CLI asks for a component library, use the same Base UI choice consistently and follow the generated API for that choice.

## 6. Deploy (MP5)

Build first:

```bash
npm run build
```

Push the project to GitHub, then import the repository into Vercel. Use the default Vite settings: build command `npm run build`, output directory `dist`. For a deployed SPA, configure a rewrite so application routes resolve to `index.html` (Vercel usually handles Vite SPA routes; if needed add a `vercel.json` rewrite).

Example `vercel.json`:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```
