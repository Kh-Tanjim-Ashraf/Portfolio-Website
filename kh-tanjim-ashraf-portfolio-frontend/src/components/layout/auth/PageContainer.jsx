import { Outlet } from "react-router-dom";

export default function PageContainer() {
  return (
    <div>
      <p>Auth Layout</p>
      <Outlet />
    </div>
  );
}
