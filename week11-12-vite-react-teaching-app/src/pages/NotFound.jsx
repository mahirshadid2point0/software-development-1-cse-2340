// Import Link to navigate without reloading the whole browser page.
import { Link } from "react-router-dom";

// Import shadcn/ui Card components.
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/card";

// NotFound is displayed when no route matches the current URL.
export function NotFound() {
  return (
    <Card>
      <CardHeader>
        <p className="text-xs font-bold tracking-widest text-blue-700">ERROR 404</p>
        <CardTitle>Page not found</CardTitle>
        <CardDescription>The page you requested does not exist.</CardDescription>
      </CardHeader>
      <CardContent>
        <Link className="font-semibold text-blue-700 hover:underline" to="/">
          Return to dashboard
        </Link>
      </CardContent>
    </Card>
  );
}