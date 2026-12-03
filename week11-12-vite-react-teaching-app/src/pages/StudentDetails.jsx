// Import hooks for reading URL parameters, shared route data, and navigation.
import { useNavigate, useOutletContext, useParams } from "react-router-dom";

// Import shadcn/ui components.
import { Button } from "../components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/card";

// StudentDetails displays one student selected by a dynamic URL.
export function StudentDetails() {
  // Read studentId from a URL such as /students/5.
  const { studentId } = useParams();

  // Read the student list and loading state from the parent layout.
  const { students, loading } = useOutletContext();

  // Create a function for navigating to another page.
  const navigate = useNavigate();

  // Find the student whose ID matches the URL parameter.
  const student = students.find((item) => String(item.id) === studentId);

  // Display a loading state while the API request is in progress.
  if (loading) {
    return <Card><CardContent className="pt-6">Loading student details...</CardContent></Card>;
  }

  // Display a message if no matching student exists.
  if (!student) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Student not found</CardTitle>
          <CardDescription>The requested student may have been removed or may not exist.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={() => navigate("/")}>Back to dashboard</Button>
        </CardContent>
      </Card>
    );
  }

  // Display the selected student's information.
  return (
    <div className="space-y-5">
      <Button variant="outline" onClick={() => navigate(-1)}>← Go back</Button>
      <Card>
        <CardHeader>
          <p className="text-xs font-bold tracking-widest text-blue-700">DYNAMIC ROUTE: /students/:studentId</p>
          <CardTitle className="text-2xl">{student.name}</CardTitle>
          <CardDescription>Student ID: {student.id}</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-5 sm:grid-cols-2">
          <div>
            <p className="mb-1 text-sm text-slate-500">Email</p>
            <strong>{student.email}</strong>
          </div>
          <div>
            <p className="mb-1 text-sm text-slate-500">Company / Source</p>
            <strong>{student.company?.name || "Not provided"}</strong>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}