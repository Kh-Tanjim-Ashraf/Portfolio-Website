import { Outlet } from "react-router-dom";
import Navbar from "./sections/Navbar";
import Footer from "./sections/Footer";

export default function PageContainer() {
  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-50">
        {/* Navbar */}
        <Navbar />
      </header>
      {/* Main */}
      <main className="min-h-screen mx-auto w-full max-w-7xl px-4 bg-blue-500/20">
        <Outlet />
      </main>
      {/* Footer */}
      <Footer />
    </>
  );
}
