import { Outlet } from "react-router-dom";
import Sidebar from "./sections/Sidebar";

export default function PageContainer() {
  return (
    <div className="flex">
      {/* Sidebar */}
      <Sidebar />
      {/* Main */}
      <main className="grow min-h-screen flex flex-col bg-slate-400">
        <Outlet />
      </main>
    </div>
  );
}
