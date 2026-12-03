// Import React hooks for state and side-effect management.
import { useEffect, useState } from "react";
// Import routing tools for page navigation and nested layouts.
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Outlet,
  useNavigate,
} from "react-router-dom";

// Import reusable shadcn/ui components from the src/components/ui folder.
import { Button } from "./components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "./components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "./components/ui/dialog";

// Import the page components.
import { Dashboard } from "./pages/Dashboard";
import { StudentDetails } from "./pages/StudentDetails";
import { NotFound } from "./pages/NotFound";

// AppLayout is the shared page layout used by all routes.
function AppLayout({ students, setStudents, loading, error, reloadStudents }) {
  // useNavigate lets us change the current URL from an event handler.
  const navigate = useNavigate();

  // Store whether the Add Student dialog is open.
  const [dialogOpen, setDialogOpen] = useState(false);

  // Store the text currently entered in the student name field.
  const [newName, setNewName] = useState("");

  // Add a new student when the form is submitted.
  function addStudent(event) {
    // Stop the browser's default form submission and page refresh.
    event.preventDefault();

    // Remove extra spaces from the entered name.
    const cleanName = newName.trim();

    // Do nothing when the user submits an empty name.
    if (!cleanName) return;

    // Create a new student object.
    const newStudent = {
      id: Date.now(),
      name: cleanName,
      email: `${cleanName.toLowerCase().replaceAll(" ", ".")}@example.com`,
      company: { name: "Added locally" },
    };

    // Create a new array instead of mutating the existing state array.
    setStudents((currentStudents) => [newStudent, ...currentStudents]);

    // Clear the text field after adding the record.
    setNewName("");

    // Close the dialog after adding the student.
    setDialogOpen(false);
  }

  // Delete a student without directly changing the original array.
  function deleteStudent(studentId) {
    // filter returns a new array containing every student except the selected one.
    setStudents((currentStudents) =>
      currentStudents.filter((student) => student.id !== studentId)
    );
  }

  // Render the shared navigation, nested page, and Add Student dialog.
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* The header is visible on every route. */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-6 px-5 py-4">
          {/* The brand is a link back to the dashboard. */}
          <NavLink to="/" className="text-xl font-bold tracking-tight text-blue-700">
            ReactClass
          </NavLink>

          {/* NavLink automatically applies active styling to the current route. */}
          <nav className="flex flex-1 items-center gap-5 text-sm font-medium">
            <NavLink
              to="/"
              end
              className={({ isActive }) => isActive ? "text-blue-700" : "text-slate-500 hover:text-slate-900"}
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) => isActive ? "text-blue-700" : "text-slate-500 hover:text-slate-900"}
            >
              About
            </NavLink>
          </nav>

          {/* onClick updates state and opens the dialog. */}
          <Button onClick={() => setDialogOpen(true)}>+ Add Student</Button>
        </div>
      </header>

      {/* Outlet displays the child route that matches the current URL. */}
      <main className="mx-auto max-w-6xl px-5 py-8">
        <Outlet
          context={{
            students,
            setStudents,
            loading,
            error,
            reloadStudents,
            deleteStudent,
          }}
        />
      </main>

      {/* Dialog is a shadcn/ui component controlled by React state. */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add a student</DialogTitle>
            <DialogDescription>Enter a name to add a local student record.</DialogDescription>
          </DialogHeader>

          {/* The input is controlled by the newName state variable. */}
          <form onSubmit={addStudent} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="student-name" className="text-sm font-medium">Student name</label>
              <input
                id="student-name"
                value={newName}
                onChange={(event) => setNewName(event.target.value)}
                placeholder="Enter a student name"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Save student</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// AppController owns the shared student data and performs the API request.
function AppController() {
  // Store the student array in the highest common parent that needs it.
  const [students, setStudents] = useState([]);

  // Track whether the API request is in progress.
  const [loading, setLoading] = useState(true);

  // Store a readable error message if the request fails.
  const [error, setError] = useState("");

  // Fetch demonstration user data from a public API.
  async function reloadStudents() {
    // Display the loading state while the request runs.
    setLoading(true);

    // Clear an old error before trying again.
    setError("");

    try {
      // fetch sends an HTTP GET request to JSONPlaceholder.
      const response = await fetch("https://jsonplaceholder.typicode.com/users");

      // Throw an error if the server returns an unsuccessful status code.
      if (!response.ok) {
        throw new Error("The server could not provide the student list.");
      }

      // Convert the JSON response into JavaScript objects.
      const data = await response.json();

      // Store the API result in React state.
      setStudents(data);
    } catch (requestError) {
      // Save an error message so the UI can display it.
      setError(requestError.message || "Something went wrong while loading data.");
    } finally {
      // Stop the loading state whether the request succeeded or failed.
      setLoading(false);
    }
  }

  // useEffect runs after the first render.
  useEffect(() => {
    // Load API data when the application starts.
    reloadStudents();
  }, []);

  // BrowserRouter enables client-side routing without full page reloads.
  return (
    <BrowserRouter>
      <Routes>
        {/* This parent route provides the shared AppLayout. */}
        <Route
          path="/"
          element={
            <AppLayout
              students={students}
              setStudents={setStudents}
              loading={loading}
              error={error}
              reloadStudents={reloadStudents}
            />
          }
        >
          {/* The index route is the home dashboard. */}
          <Route index element={<Dashboard />} />

          {/* :studentId is a dynamic URL parameter. */}
          <Route path="students/:studentId" element={<StudentDetails />} />

          {/* A simple About route demonstrates another page. */}
          <Route
            path="about"
            element={
              <Card>
                <CardHeader>
                  <CardTitle>About this teaching app</CardTitle>
                  <CardDescription>Topics covered in Weeks 11 and 12.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600">
                    This project demonstrates components, props, state, effects, API calls,
                    immutable updates, and React Router.
                  </p>
                </CardContent>
              </Card>
            }
          />

          {/* The wildcard route displays a 404 page for unknown URLs. */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

// Export the root component imported by main.jsx.
export default function App() {
  return <AppController />;
}