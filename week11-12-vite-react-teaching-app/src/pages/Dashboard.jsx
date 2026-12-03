// Import hooks for shared route data and navigation.
import { useOutletContext, useNavigate } from "react-router-dom";

// Import reusable shadcn/ui components.
import { Button } from "../components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "../components/ui/table";

// Dashboard shows the student list and demonstrates React list rendering.
export function Dashboard() {
  // Read shared state and functions from the parent route's Outlet context.
  const { students, loading, error, reloadStudents, deleteStudent } = useOutletContext();

  // useNavigate changes the URL when a user chooses a student.
  const navigate = useNavigate();

  // Calculate how many student records are currently in state.
  const studentCount = students.length;

  // Render the dashboard page.
  return (
    <div className="space-y-6">
      {/* Page title and API reload action. */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-bold tracking-widest text-blue-700">WEEK 11 + WEEK 12</p>
          <h1 className="text-3xl font-bold tracking-tight">Student Dashboard</h1>
          <p className="mt-2 text-sm text-slate-500">A practical React app for learning core concepts.</p>
        </div>
        <Button variant="outline" onClick={reloadStudents}>Reload API data</Button>
      </div>

      {/* Summary cards use the shadcn/ui Card component. */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardDescription>Students in state</CardDescription>
            <CardTitle className="text-3xl">{studentCount}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Data source</CardDescription>
            <CardTitle className="text-lg">JSONPlaceholder API</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>React concepts</CardDescription>
            <CardTitle className="text-lg">State + Props + Router</CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* Conditional rendering chooses what to show based on loading and error state. */}
      {loading ? (
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-600">Loading students from the API...</p>
          </CardContent>
        </Card>
      ) : error ? (
        <Card>
          <CardContent className="space-y-3 pt-6">
            <p className="text-sm text-red-600">{error}</p>
            <Button onClick={reloadStudents}>Try again</Button>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <CardTitle>Student list</CardTitle>
                <CardDescription className="mt-2">Select View to open a dynamic student route.</CardDescription>
              </div>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                {studentCount} records
              </span>
            </div>
          </CardHeader>
          <CardContent>
            {/* Table is built from reusable shadcn/ui table components. */}
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {/* map creates one row for every student in the array. */}
                {students.map((student) => (
                  // key gives each row a stable identity for React.
                  <TableRow key={student.id}>
                    <TableCell>{student.id}</TableCell>
                    <TableCell className="font-medium">{student.name}</TableCell>
                    <TableCell>{student.email}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {/* Navigate to a URL such as /students/4. */}
                        <Button size="sm" onClick={() => navigate(`/students/${student.id}`)}>
                          View
                        </Button>
                        {/* Call the parent function to remove this student. */}
                        <Button size="sm" variant="destructive" onClick={() => deleteStudent(student.id)}>
                          Delete
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Explain where the shared state is stored. */}
      <Card className="border-blue-100 bg-blue-50/50">
        <CardHeader>
          <CardTitle className="text-lg">Teaching checkpoint</CardTitle>
          <CardDescription>
            The student state lives in AppController and is shared with child pages through Outlet context.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}