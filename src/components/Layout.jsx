import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";

function Layout() {
  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />

      <main className="w-full px-4 py-4">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default Layout;