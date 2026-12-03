# Secure Login Portal

A simple Vite + React + Tailwind CSS + Firebase Authentication project for teaching.

## Features

- Email/password registration
- Email/password login
- Google sign-in
- Authentication state using `onAuthStateChanged`
- Protected dashboard using React Router
- Logout
- No Context API

## 1. Install dependencies

```bash
npm install
```

## 2. Configure Firebase

1. Open https://console.firebase.google.com/
2. Create a Firebase project.
3. Add a Web App (`</>`).
4. Copy the Firebase configuration values.
5. Open **Authentication → Sign-in method**.
6. Enable **Email/Password**.
7. Enable **Google** and select a support email.
8. Save the changes.

## 3. Add environment variables

Copy `.env.example` to a new file named `.env`, then replace the example values with your Firebase Web App configuration.

Restart the Vite server after changing `.env`.

## 4. Run the project

```bash
npm run dev
```

## 5. Test in class

1. Register a new email/password account.
2. Confirm that the dashboard appears.
3. Refresh the browser; the dashboard should remain available.
4. Log out.
5. Try opening `/dashboard` while logged out; it should redirect to `/login`.
6. Try Google sign-in.

## Main files

- `src/firebase.js` — Firebase connection and Authentication setup.
- `src/App.jsx` — registration, login, Google sign-in, authentication state and protected route.
- `src/main.jsx` — React entry point and BrowserRouter.
- `src/index.css` — imports Tailwind CSS.
- `vite.config.js` — enables the Tailwind CSS Vite plugin.

## Tailwind CSS setup

This project uses Tailwind CSS v4 with the official Vite plugin:

```bash
npm install tailwindcss @tailwindcss/vite
```

The plugin is configured in `vite.config.js`, and `src/index.css` contains:

```css
@import "tailwindcss";
```

No `tailwind.config.js` or PostCSS configuration is required for this basic setup.

## Security notes

- Do not upload your real `.env` file to a public GitHub repository.
- `.env` is already listed in `.gitignore`.
- Configure Firebase authorized domains for your deployment.
- Firebase client configuration is not a substitute for appropriate Firebase security rules.
