import { Outlet } from "react-router-dom";

export default function PageContainer() {
  return (
    <>
      {/* Main */}
      <main className="min-h-screen mx-auto max-w-7xl bg-blue-500/20">
        <Outlet />
      </main>
    </>
  );
}
