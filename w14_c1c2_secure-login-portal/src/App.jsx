import { useEffect, useState } from "react";
import { Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth } from "./firebase";

// Only authenticated users can see the protected dashboard.
function PrivateRoute({ user, children }) {
  return user ? children : <Navigate to="/login" replace />;
}

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleLogin(event) {
    event.preventDefault();
    setError("");

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleGoogleLogin() {
    setError("");

    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60">
      <div className="mb-7">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">Secure Portal</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Welcome back</h1>
        <p className="mt-2 text-sm text-slate-500">Log in to access your account.</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">Email</label>
          <input
            type="email"
            placeholder="student@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <button type="submit" className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700">
          Login
        </button>
      </form>

      <div className="my-5 flex items-center gap-3">
        <div className="h-px flex-1 bg-slate-200" />
        <span className="text-xs text-slate-400">OR</span>
        <div className="h-px flex-1 bg-slate-200" />
      </div>

      <button onClick={handleGoogleLogin} className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 font-semibold text-slate-700 transition hover:bg-slate-50">
        Continue with Google
      </button>

      {error && <p className="mt-4 break-words rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <p className="mt-6 text-center text-sm text-slate-500">
        New here? <Link to="/register" className="font-semibold text-blue-600 hover:underline">Create an account</Link>
      </p>
    </div>
  );
}

function Register() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleRegister(event) {
    event.preventDefault();
    setError("");

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60">
      <div className="mb-7">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">Secure Portal</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Create account</h1>
        <p className="mt-2 text-sm text-slate-500">Register with your email and password.</p>
      </div>

      <form onSubmit={handleRegister} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">Email</label>
          <input
            type="email"
            placeholder="student@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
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
            className="w-full rounded-lg border border-slate-300 px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <button type="submit" className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700">
          Create account
        </button>
      </form>

      {error && <p className="mt-4 break-words rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <p className="mt-6 text-center text-sm text-slate-500">
        Already registered? <Link to="/login" className="font-semibold text-blue-600 hover:underline">Login</Link>
      </p>
    </div>
  );
}

function Dashboard({ user }) {
  async function handleLogout() {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  }

  return (
    <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60">
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-3xl font-bold text-green-700">
        ✓
      </div>

      <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-green-700">Authentication successful</p>
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Welcome to your dashboard</h1>
      <p className="mt-2 text-slate-500">You are logged in. This page is protected.</p>

      <div className="mt-7 space-y-3 rounded-xl bg-slate-50 p-5 text-sm">
        <p className="break-all"><span className="font-semibold text-slate-700">Email:</span> {user.email}</p>
        <p className="break-all"><span className="font-semibold text-slate-700">User ID:</span> {user.uid}</p>
        <p><span className="font-semibold text-slate-700">Provider:</span> {user.providerData[0]?.providerId || "Unknown"}</p>
      </div>

      <button onClick={handleLogout} className="mt-6 rounded-lg bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700">
        Log out
      </button>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Firebase notifies React when the user's authentication state changes.
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    // Stop listening when this component is removed.
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 text-slate-600">
        Checking authentication...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <nav className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6 sm:px-10">
        <Link to="/" className="text-xl font-bold tracking-tight text-blue-700">Secure Portal</Link>
        {user && <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">Signed in</span>}
      </nav>

      <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-10">
        <Routes>
          <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} replace />} />
          <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login />} />
          <Route path="/register" element={user ? <Navigate to="/dashboard" replace /> : <Register />} />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute user={user}>
                <Dashboard user={user} />
              </PrivateRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
