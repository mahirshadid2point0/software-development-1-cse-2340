# Secure Portal — C1, C2, C3 and C4

This extends the original Week 14 Secure Login Portal. It retains Firebase Authentication, Google sign-in, email/password registration and login, authentication-state handling, private routes and the dashboard. It adds one Firestore collection and deployment configuration.

## Included features

### C1 / C2 — Authentication
- Firebase project and SDK setup
- Email/password registration and login
- Google sign-in
- `onAuthStateChanged()` authentication state
- Protected dashboard route
- Sign out

### Institutional email restriction
- Registration and email/password login accept only email addresses ending in `.ac.bd`.
- Registration sends an email-verification link. The user must verify the address before logging in.
- Google sign-in is also checked after the Google popup; non-`.ac.bd` or unverified accounts are signed out.
- Restored Firebase sessions are checked as well.
- Firestore rules independently require a verified `.ac.bd` email address.
- Examples accepted: `student@iiuc.ac.bd`, `teacher@university.ac.bd`.
- Examples rejected: `student@gmail.com`, `name@iiuc.edu`, `name@ac-bd.com`.

This is an application-level domain allowlist, not proof that the person is a current student or employee. If the institution needs stronger identity assurance, use verified institutional email addresses and an approved account-provisioning process.

## C3 — Firestore
The project uses exactly one collection: `notes`.

Each note document contains:
```js
{
  title: "My first note",
  content: "Learning Firestore",
  userId: "Firebase Auth UID",
  createdAt: serverTimestamp()
}
```

Firestore operations used:
- `addDoc()` — create
- `getDocs()` — read
- `updateDoc()` — update
- `deleteDoc()` — delete
- `query()` and `where()` — retrieve only the signed-in user's notes

A starter `firestore.rules` file is included. It checks authentication, the `.ac.bd` email domain and document ownership. Publish these rules in Firebase Console → Firestore Database → Rules.

## 1. Setup

1. Extract the ZIP.
2. Copy `.env.example` to `.env`.
3. Fill in your Firebase Web App configuration values.
4. Run:

```bash
npm install
npm run dev
```

The original uploaded ZIP contained a `.env` file. For configuration safety, this extended ZIP does not redistribute it. Copy your own existing `.env` into the extracted folder, or recreate it using `.env.example`.

## 2. Firebase Console configuration

1. Authentication → Sign-in method → enable Email/Password.
2. Enable Google if you want to retain Google sign-in.
3. Firestore Database → Create database.
4. Open Rules, paste `firestore.rules`, and Publish.
5. In Authentication → Templates, review the email address verification template and sender details.
6. Add the deployed site domain to Authentication → Settings → Authorized domains.

Do not use open test-mode rules for a deployed application.

## 3. Deploy with Firebase Hosting

Install the Firebase CLI if it is not already installed:

```bash
npm install -g firebase-tools
firebase login
```

Build the Vite project:

```bash
npm run build
```

Deploy:

```bash
firebase init hosting
firebase deploy --only hosting
```

During `firebase init hosting`:
- Select the existing Firebase project.
- Set the public directory to `dist`.
- Configure as a single-page app: Yes.
- If asked to overwrite `index.html`, choose No.

A `firebase.json` with the SPA rewrite is included. If Hosting is already initialized for the same project, you can deploy directly with `firebase deploy --only hosting`.

## 4. C4 evaluation checklist

- Register with a valid `.ac.bd` address.
- Attempt registration with a Gmail address and confirm it is rejected.
- Log in with the institutional account.
- Refresh and confirm the session is restored.
- Open `/dashboard` while logged out and confirm redirection to `/login`.
- Add a note and verify it appears in Firestore → Data → `notes`.
- Edit and delete the note.
- Log out and confirm the dashboard is protected.
- Deploy the app and test the deployed URL.

## Configuration safety

- `.env` is excluded by `.gitignore`; do not commit it.
- Vite `VITE_` variables are bundled into browser code. Firebase Web configuration is not a server-side secret.
- Never place Firebase Admin SDK service-account keys in this React app.
- Firestore Security Rules enforce database access. Client-side checks alone are not a security boundary.
