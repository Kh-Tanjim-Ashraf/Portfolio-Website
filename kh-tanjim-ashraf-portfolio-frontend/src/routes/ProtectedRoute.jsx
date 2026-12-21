import { Outlet } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  // Task: Implement logic of loading spinner before accessing the Dashboard page

  // Task: Implement logic of redirecting unauthenticated access to Login page
  return children ?? <Outlet />; // Note: This wrapper component can be re-used in a single protected page which doesn't have a layout yet
}
