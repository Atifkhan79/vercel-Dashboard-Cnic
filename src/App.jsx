import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import AddDriverForm from "./components/AddDriverForm";
import DriverTable from "./components/DriverTable";
import { Menu, X, ShieldCheck } from "lucide-react";

function App() {
  const [page, setPage] = useState("dashboard");
  const [mobileSidebar, setMobileSidebar] = useState(false);

  const handlePage = (selectedPage) => {
    setPage(selectedPage);
    setMobileSidebar(false);
  };

  return (
    <>
      <style>{`
        html, body {
          width: 100%;
          height: 100%;
        }

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: Inter, sans-serif;
          background: #020617;
          overflow-x: hidden;
        }

        #root {
          width: 100%;
          min-height: 100vh;
        }

        /* MAIN WRAPPER */
        .app-container {
          width: 100%;
          min-height: 100vh;
          display: flex;
          background: #020617;
        }

        /* SIDEBAR DESKTOP */
        .sidebar-wrapper {
          width: 280px;
          min-width: 280px;
          height: 100vh;
          position: sticky;
          top: 0;
          flex-shrink: 0;
          transition: 0.3s ease;
        }

        /* MAIN CONTENT */
        .main-content {
          flex: 1;
          min-height: 100vh;
          width: 100%;
          overflow-x: hidden;
        }

        /* MOBILE TOPBAR */
        .mobile-topbar {
          display: none;
          height: 70px;
          padding: 0 16px;
          align-items: center;
          justify-content: space-between;
          position: sticky;
          top: 0;
          z-index: 120;
          background: rgba(2,6,23,0.95);
          backdrop-filter: blur(15px);
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }

        .mobile-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          color: white;
          font-weight: 800;
        }

        .mobile-logo-icon {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg,#2563eb,#7c3aed);
        }

        .menu-toggle {
          width: 46px;
          height: 46px;
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.08);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        /* OVERLAY */
        .overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.6);
          opacity: 0;
          visibility: hidden;
          transition: 0.3s ease;
          z-index: 90;
        }

        .overlay.show {
          opacity: 1;
          visibility: visible;
        }

        /* PAGE ANIMATION */
        .page-content {
          width: 100%;
          min-height: 100vh;
          animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* ===================== RESPONSIVE ===================== */
        @media (max-width: 1024px) {

          .mobile-topbar {
            display: flex;
          }

          .sidebar-wrapper {
            position: fixed;
            top: 0;
            left: -100%;
            width: 280px;
            height: 100vh;
            z-index: 150;
            background: #0f172a;
            box-shadow: 10px 0 40px rgba(0,0,0,0.5);
          }

          .sidebar-wrapper.show {
            left: 0;
          }

          .main-content {
            width: 100%;
          }
        }

        @media (max-width: 600px) {
          .sidebar-wrapper {
            width: 85%;
          }
        }
      `}</style>

      <div className="app-container">

        {/* OVERLAY */}
        <div
          className={`overlay ${mobileSidebar ? "show" : ""}`}
          onClick={() => setMobileSidebar(false)}
        />

        {/* SIDEBAR */}
        <div
          className={`sidebar-wrapper ${mobileSidebar ? "show" : ""}`}
        >
          <Sidebar setPage={handlePage} />
        </div>

        {/* MAIN CONTENT */}
        <div className="main-content">

          {/* MOBILE TOPBAR */}
          <div className="mobile-topbar">
            <div className="mobile-logo">
              <div className="mobile-logo-icon">
                <ShieldCheck size={20} />
              </div>
              Admin Panel
            </div>

            <button
              className="menu-toggle"
              onClick={() => setMobileSidebar(!mobileSidebar)}
            >
              {mobileSidebar ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {/* PAGE */}
          <div className="page-content">
            {page === "dashboard" && <Dashboard />}
            {page === "add" && <AddDriverForm />}
            {page === "manage" && <DriverTable />}
          </div>

        </div>
      </div>
    </>
  );
}

export default App;