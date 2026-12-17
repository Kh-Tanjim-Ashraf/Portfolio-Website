import { Outlet } from "react-router-dom";

export default function PageContainer() {
  return (
    <div>
      <p>Guest Layout</p>
      <Outlet />
    </div>
  );
}
