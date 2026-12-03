import { useState } from "react";

import { NavLink, Outlet } from "react-router-dom";

import { RiHome2Line } from "react-icons/ri";

import Footer from "./components/Footer";
import Header from "./components/Header";

const links = [
  { id: 1, icon: <RiHome2Line size={20} />, name: "Dashboard", path: "/" },
  { id: 2, icon: "01", name: "Registration", path: "/registration" },
  { id: 3, icon: "02", name: "Appointments", path: "/appointment" },
  { id: 4, icon: "03", name: "Documents", path: "/document" },
  { id: 5, icon: "04", name: "ICT Support", path: "/ict-support" },
  { id: 6, icon: "05", name: "Feedback", path: "/feedback" },
];

function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <>
      <div>
        <Header isOpen={isSidebarOpen} toggleMenu={toggleSidebar} />
        <div className="dashboard-container">
          <aside className={`sidebar ${isSidebarOpen ? "open" : ""}`}>
            <p>STUDENT SERVICES</p>

            <ul>
              {links.map((link) => (
                <li key={link.id}>
                  <NavLink
                    to={link.path}
                    end={link.path === "/"}
                    onClick={closeSidebar}
                    className={({ isActive }) => (isActive ? "active" : "")}
                  >
                    <span>{link.icon}</span> <span>{link.name}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </aside>
          <main className="main-content">
            <Outlet />
          </main>
        </div>
        <Footer />
      </div>
    </>
  );
}

export default Layout;
