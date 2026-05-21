import { useState } from "react";
import {
  LayoutDashboard,
  UserPlus,
  Users,
  ShieldCheck,
  ChevronRight,
  Sparkles,
} from "lucide-react";

const Sidebar = ({ setPage }) => {
  const [active, setActive] = useState("dashboard");

  const menus = [
    {
      id: "dashboard",
      title: "Dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      id: "add",
      title: "Add Driver",
      icon: <UserPlus size={20} />,
    },
    {
      id: "manage",
      title: "Manage Drivers",
      icon: <Users size={20} />,
    },
  ];

  const handlePage = (page) => {
    setActive(page);
    setPage(page);
  };

  return (
    <>
      <style>{`
        *{
          box-sizing:border-box;
        }

        .sidebar{
          width:280px;
          min-height:100vh;
          padding:24px 18px;
          position:relative;
          overflow:hidden;
          background:
            linear-gradient(
              180deg,
              #0f172a 0%,
              #111827 45%,
              #020617 100%
            );

          border-right:1px solid rgba(255,255,255,0.08);
          display:flex;
          flex-direction:column;
          justify-content:space-between;
          box-shadow:
            10px 0 40px rgba(0,0,0,0.35);
        }

        .sidebar::before{
          content:"";
          position:absolute;
          width:220px;
          height:220px;
          background:rgba(59,130,246,0.18);
          border-radius:50%;
          top:-80px;
          left:-80px;
          filter:blur(70px);
          animation:float 6s ease-in-out infinite;
        }

        .sidebar::after{
          content:"";
          position:absolute;
          width:180px;
          height:180px;
          background:rgba(168,85,247,0.18);
          border-radius:50%;
          bottom:-60px;
          right:-60px;
          filter:blur(70px);
          animation:float2 7s ease-in-out infinite;
        }

        @keyframes float{
          0%{
            transform:translateY(0px);
          }
          50%{
            transform:translateY(20px);
          }
          100%{
            transform:translateY(0px);
          }
        }

        @keyframes float2{
          0%{
            transform:translateY(0px);
          }
          50%{
            transform:translateY(-20px);
          }
          100%{
            transform:translateY(0px);
          }
        }

        .sidebar-content{
          position:relative;
          z-index:2;
        }

        .logo-box{
          display:flex;
          align-items:center;
          gap:14px;
          margin-bottom:40px;
          padding:14px;
          border-radius:24px;
          background:rgba(255,255,255,0.05);
          border:1px solid rgba(255,255,255,0.08);
          backdrop-filter:blur(12px);
        }

        .logo-icon{
          width:58px;
          height:58px;
          border-radius:18px;
          display:flex;
          align-items:center;
          justify-content:center;
          background:linear-gradient(135deg,#2563eb,#7c3aed);
          color:white;
          box-shadow:0 12px 30px rgba(59,130,246,0.35);
          animation:pulse 2s infinite;
        }

        @keyframes pulse{
          0%{
            transform:scale(1);
          }
          50%{
            transform:scale(1.05);
          }
          100%{
            transform:scale(1);
          }
        }

        .logo-title{
          color:white;
          font-size:22px;
          font-weight:800;
          margin-bottom:4px;
        }

        .logo-sub{
          color:#94a3b8;
          font-size:13px;
        }

        .menu-list{
          display:flex;
          flex-direction:column;
          gap:14px;
        }

        .menu-btn{
          width:100%;
          border:none;
          outline:none;
          background:rgba(255,255,255,0.05);
          border:1px solid rgba(255,255,255,0.08);
          color:#e2e8f0;
          height:64px;
          border-radius:22px;
          display:flex;
          align-items:center;
          justify-content:space-between;
          padding:0 18px;
          cursor:pointer;
          transition:0.35s ease;
          backdrop-filter:blur(10px);
          position:relative;
          overflow:hidden;
        }

        .menu-btn::before{
          content:"";
          position:absolute;
          top:0;
          left:-120%;
          width:100%;
          height:100%;
          background:linear-gradient(
            90deg,
            transparent,
            rgba(255,255,255,0.12),
            transparent
          );
          transition:0.7s;
        }

        .menu-btn:hover::before{
          left:120%;
        }

        .menu-btn:hover{
          transform:translateX(6px);
          background:rgba(59,130,246,0.12);
          border-color:rgba(96,165,250,0.35);
          box-shadow:0 12px 28px rgba(59,130,246,0.18);
        }

        .menu-btn.active{
          background:linear-gradient(
            135deg,
            rgba(37,99,235,0.22),
            rgba(124,58,237,0.22)
          );

          border-color:rgba(96,165,250,0.35);
          box-shadow:0 15px 35px rgba(59,130,246,0.25);
        }

        .menu-left{
          display:flex;
          align-items:center;
          gap:14px;
          font-weight:600;
          font-size:15px;
        }

        .menu-icon{
          width:42px;
          height:42px;
          border-radius:14px;
          display:flex;
          align-items:center;
          justify-content:center;
          background:rgba(255,255,255,0.08);
          color:#93c5fd;
          transition:0.3s;
        }

        .menu-btn:hover .menu-icon{
          transform:rotate(-6deg) scale(1.08);
          background:rgba(59,130,246,0.18);
          color:white;
        }

        .menu-arrow{
          color:#94a3b8;
          transition:0.3s;
        }

        .menu-btn:hover .menu-arrow{
          transform:translateX(4px);
          color:white;
        }

        .bottom-card{
          position:relative;
          z-index:2;
          margin-top:30px;
          padding:22px;
          border-radius:28px;
          background:
            linear-gradient(
              135deg,
              rgba(37,99,235,0.2),
              rgba(124,58,237,0.2)
            );

          border:1px solid rgba(255,255,255,0.1);
          backdrop-filter:blur(14px);
          overflow:hidden;
        }

        .bottom-card::before{
          content:"";
          position:absolute;
          width:120px;
          height:120px;
          background:rgba(255,255,255,0.08);
          border-radius:50%;
          top:-40px;
          right:-40px;
        }

        .bottom-icon{
          width:54px;
          height:54px;
          border-radius:18px;
          display:flex;
          align-items:center;
          justify-content:center;
          background:linear-gradient(135deg,#3b82f6,#8b5cf6);
          color:white;
          margin-bottom:16px;
          box-shadow:0 10px 25px rgba(59,130,246,0.3);
        }

        .bottom-title{
          color:white;
          font-size:18px;
          font-weight:700;
          margin-bottom:8px;
        }

        .bottom-text{
          color:#cbd5e1;
          font-size:13px;
          line-height:1.6;
        }

        @media(max-width:900px){
          .sidebar{
            width:100%;
            min-height:auto;
            border-right:none;
            border-bottom:1px solid rgba(255,255,255,0.08);
          }

          .menu-list{
            flex-direction:row;
            flex-wrap:wrap;
          }

          .menu-btn{
            flex:1;
            min-width:180px;
          }
        }

        @media(max-width:600px){
          .sidebar{
            padding:18px;
          }

          .logo-title{
            font-size:18px;
          }

          .menu-btn{
            min-width:100%;
          }
        }
      `}</style>

      <div className="sidebar">

        <div className="sidebar-content">

          {/* LOGO */}
          <div className="logo-box">
            <div className="logo-icon">
              <ShieldCheck size={28} />
            </div>

            <div>
              <div className="logo-title">Admin Panel</div>
              <div className="logo-sub">
                Driver Verification System
              </div>
            </div>
          </div>

          {/* MENUS */}
          <div className="menu-list">
            {menus.map((menu) => (
              <button
                key={menu.id}
                onClick={() => handlePage(menu.id)}
                className={`menu-btn ${
                  active === menu.id ? "active" : ""
                }`}
              >
                <div className="menu-left">
                  <div className="menu-icon">
                    {menu.icon}
                  </div>

                  {menu.title}
                </div>

                <ChevronRight size={18} className="menu-arrow" />
              </button>
            ))}
          </div>
        </div>

        {/* BOTTOM CARD */}
        <div className="bottom-card">
          <div className="bottom-icon">
            <Sparkles size={24} />
          </div>

          <div className="bottom-title">
            Smart Verification
          </div>

          <div className="bottom-text">
            Advanced driver management system with secure verification,
            monitoring and premium dashboard experience.
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;