# Week 11–12 React + Tailwind + shadcn/ui Teaching App

## Standard Vite structure

```text
week11-12-vite-react-teaching-app/
├── index.html
├── package.json
├── vite.config.js
├── components.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── lib/
    │   └── utils.js
    ├── components/
    │   └── ui/
    │       ├── button.jsx
    │       ├── card.jsx
    │       ├── dialog.jsx
    │       └── table.jsx
    └── pages/
        ├── Dashboard.jsx
        ├── StudentDetails.jsx
        └── NotFound.jsx
```

## Run locally

```bash
npm install
npm run dev
```

Open the local address printed by Vite, normally `http://localhost:5173`.

## Styling and UI

- Tailwind CSS v4 is used for all application layout and styling.
- shadcn/ui component source files are stored in `src/components/ui/`.
- Dialog uses Radix UI for accessible modal behavior.
- The project uses JavaScript and JSX, not TypeScript.
- Relative imports are used to keep the Vite structure straightforward.

## Week 11 topics

- Vite project structure and JSX: `src/main.jsx`, `src/App.jsx`
- Components and props: `src/components/ui/`, `src/pages/`
- Conditional rendering and lists: `src/pages/Dashboard.jsx`
- Event handling and useState: `src/App.jsx`
- useEffect and API calls: `src/App.jsx`
- Loading and error states: `src/pages/Dashboard.jsx`

## Week 12 topics

- Immutable updates: `src/App.jsx` (spread operator and filter)
- Lifting state up: `AppController` owns student state
- React Router: `BrowserRouter`, `Routes`, `Route`, `Outlet`
- Link and NavLink: navigation in `src/App.jsx` and `src/pages/NotFound.jsx`
- Dynamic route and useParams: `src/pages/StudentDetails.jsx`
- useNavigate: dashboard and details page actions
- 404 route: `src/pages/NotFound.jsx`
- shadcn/ui Button, Card, Dialog, and Table: `src/components/ui/`

## API note

The app loads sample users from `https://jsonplaceholder.typicode.com/users`.
Internet access is needed for the initial API request. Adding and deleting records
updates local React state only; refreshing reloads the original sample API data.
