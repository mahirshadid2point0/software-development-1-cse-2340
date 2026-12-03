import { useEffect, useState } from "react";
import { Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  sendEmailVerification,
} from "firebase/auth";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { auth, db } from "./firebase";

// Accept institutional addresses such as student@iiuc.ac.bd.
// Also accepts subdomains of ac.bd, but rejects lookalike domains.
function isAcBdEmail(email) {
  return /^[^\s@]+@([a-z0-9-]+\.)*ac\.bd$/i.test(email?.trim() || "");
}

const DOMAIN_HELP = "Use your institutional email ending in .ac.bd (for example, name@iiuc.ac.bd).";

function AuthCard({ mode }) {
  const navigate = useNavigate();
  const isRegister = mode === "register";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setNotice("");

    const cleanEmail = email.trim().toLowerCase();
    if (!isAcBdEmail(cleanEmail)) {
      setError(DOMAIN_HELP);
      return;
    }

    setBusy(true);
    try {
      if (isRegister) {
        const credential = await createUserWithEmailAndPassword(auth, cleanEmail, password);
        await sendEmailVerification(credential.user);
        await signOut(auth);
        setNotice("A verification link has been sent to your institutional email. Verify it before logging in.");
      } else {
        const credential = await signInWithEmailAndPassword(auth, cleanEmail, password);
        if (!credential.user.emailVerified) {
          await signOut(auth);
          setError("Please verify your institutional email using the link we sent before logging in.");
          return;
        }
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleGoogleLogin() {
    setError("");
    setNotice("");
    setBusy(true);

    try {
      const result = await signInWithPopup(auth, new GoogleAuthProvider());
      if (!isAcBdEmail(result.user.email)) {
        await signOut(auth);
        setError(DOMAIN_HELP);
        return;
      }
      if (!result.user.emailVerified) {
        await signOut(auth);
        setError("Your Google account email must be verified before you can continue.");
        return;
      }
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60">
      <div className="mb-7">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">Secure Portal</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          {isRegister ? "Create account" : "Welcome back"}
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          {isRegister ? "Register with your institutional email." : "Log in using your institutional account."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">Institutional email</label>
          <input
            type="email"
            placeholder="name@iiuc.ac.bd"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            autoComplete="email"
            className="w-full rounded-lg border border-slate-300 px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
          <p className="mt-1.5 text-xs text-slate-500">Only email addresses ending in .ac.bd are accepted.</p>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">Password</label>
          <input
            type="password"
            placeholder="At least 6 characters"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={6}
            required
            autoComplete={isRegister ? "new-password" : "current-password"}
            className="w-full rounded-lg border border-slate-300 px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <button disabled={busy} type="submit" className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60">
          {busy ? "Please wait..." : isRegister ? "Create account" : "Login"}
        </button>
      </form>

      <div className="my-5 flex items-center gap-3">
        <div className="h-px flex-1 bg-slate-200" />
        <span className="text-xs text-slate-400">OR</span>
        <div className="h-px flex-1 bg-slate-200" />
      </div>

      <button disabled={busy} onClick={handleGoogleLogin} className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60">
        Continue with Google (.ac.bd only)
      </button>

      {error && <p role="alert" className="mt-4 break-words rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {notice && <p role="status" className="mt-4 break-words rounded-lg bg-green-50 p-3 text-sm text-green-700">{notice}</p>}

      <p className="mt-6 text-center text-sm text-slate-500">
        {isRegister ? "Already registered? " : "New here? "}
        <Link to={isRegister ? "/login" : "/register"} className="font-semibold text-blue-600 hover:underline">
          {isRegister ? "Login" : "Create an account"}
        </Link>
      </p>
    </section>
  );
}

function PrivateRoute({ user, children }) {
  return user ? children : <Navigate to="/login" replace />;
}

// C3: One Firestore collection named "notes" with basic CRUD operations.
function NotesPanel({ user }) {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const notesCollection = collection(db, "notes");

  // READ: query only documents owned by the current user.
  async function loadNotes() {
    setLoading(true);
    setError("");

    try {
      const notesQuery = query(notesCollection, where("userId", "==", user.uid));
      const snapshot = await getDocs(notesQuery);
      const result = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));

      result.sort((a, b) =>
        (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0)
      );
      setNotes(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadNotes();
  }, [user.uid]);

  // CREATE: add a note to the same "notes" collection.
  async function handleSave(event) {
    event.preventDefault();
    if (!title.trim() || !content.trim()) return;

    setSaving(true);
    setError("");

    try {
      if (editingId) {
        // UPDATE: edit the selected document.
        await updateDoc(doc(db, "notes", editingId), {
          title: title.trim(),
          content: content.trim(),
        });
      } else {
        await addDoc(notesCollection, {
          title: title.trim(),
          content: content.trim(),
          userId: user.uid,
          createdAt: serverTimestamp(),
        });
      }

      setTitle("");
      setContent("");
      setEditingId(null);
      await loadNotes();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function startEdit(note) {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // DELETE: remove the selected note document.
  async function handleDelete(noteId) {
    if (!window.confirm("Delete this note?")) return;

    setError("");
    try {
      await deleteDoc(doc(db, "notes", noteId));
      await loadNotes();
    } catch (err) {
      setError(err.message);
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setTitle("");
    setContent("");
  }

  return (
    <section className="w-full max-w-3xl">
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">C3 · Cloud Firestore</p>
        <h2 className="mt-1 text-2xl font-bold text-slate-900">My Notes</h2>
        <p className="mt-2 text-sm text-slate-500">Create, view, edit and delete your personal notes.</p>
      </div>

      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="mb-4 text-lg font-bold text-slate-900">{editingId ? "Edit note" : "Add a new note"}</h3>
        <form onSubmit={handleSave} className="space-y-3">
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Note title"
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
          <textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder="Write your note..."
            rows={4}
            required
            className="w-full resize-y rounded-lg border border-slate-300 px-3 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
          <div className="flex flex-wrap gap-2">
            <button disabled={saving} className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60">
              {saving ? "Saving..." : editingId ? "Update note" : "Save note"}
            </button>
            {editingId && (
              <button type="button" onClick={cancelEdit} className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {error && <p role="alert" className="mb-4 break-words rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-lg font-bold text-slate-900">Saved notes</h3>
        <button onClick={loadNotes} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50">
          Refresh
        </button>
      </div>

      {loading ? (
        <p className="rounded-xl bg-white p-6 text-sm text-slate-500">Loading notes...</p>
      ) : notes.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <p className="font-semibold text-slate-700">No notes yet</p>
          <p className="mt-1 text-sm text-slate-500">Add your first note using the form above.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notes.map((note) => (
            <article key={note.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <h4 className="font-bold text-slate-900">{note.title}</h4>
              <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-slate-600">{note.content}</p>
              <div className="mt-4 flex gap-2">
                <button onClick={() => startEdit(note)} className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200">Edit</button>
                <button onClick={() => handleDelete(note.id)} className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100">Delete</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function Dashboard({ user }) {
  async function handleLogout() {
    await signOut(auth);
  }

  return (
    <div className="w-full max-w-4xl">
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wider text-green-700">Authentication successful</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">Welcome to your dashboard</h1>
        <div className="mt-4 grid gap-2 rounded-xl bg-slate-50 p-4 text-sm sm:grid-cols-2">
          <p className="break-all"><strong>Email:</strong> {user.email}</p>
          <p className="break-all"><strong>User ID:</strong> {user.uid}</p>
          <p><strong>Provider:</strong> {user.providerData[0]?.providerId || "Unknown"}</p>
          <p><strong>Access:</strong> .ac.bd institutional account</p>
        </div>
        <button onClick={handleLogout} className="mt-4 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700">
          Log out
        </button>
      </div>

      <NotesPanel user={user} />
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      // Also check restored sessions, not just the login form.
      if (currentUser && (!isAcBdEmail(currentUser.email) || !currentUser.emailVerified)) {
        await signOut(auth);
        setUser(null);
      } else {
        setUser(currentUser);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center bg-slate-100 text-slate-600">Checking authentication...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <nav className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6 sm:px-10">
        <Link to="/" className="text-xl font-bold tracking-tight text-blue-700">Secure Portal</Link>
        {user && <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">Institutional account</span>}
      </nav>

      <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-10">
        <Routes>
          <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} replace />} />
          <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <AuthCard mode="login" />} />
          <Route path="/register" element={user ? <Navigate to="/dashboard" replace /> : <AuthCard mode="register" />} />
          <Route path="/dashboard" element={<PrivateRoute user={user}><Dashboard user={user} /></PrivateRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
