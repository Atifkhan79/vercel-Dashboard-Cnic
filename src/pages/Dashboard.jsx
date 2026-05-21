import { useEffect, useState } from "react";
import API from "../api/axios";
import {
  Users,
  ShieldCheck,
  Car,
  Activity,
  Search,
  MapPin,
  BadgeCheck,
} from "lucide-react";

const Dashboard = () => {
  const [drivers, setDrivers] = useState([]);
  const [search, setSearch] = useState("");

  const fetchDrivers = async () => {
    const res = await API.get("/admin/all");
    setDrivers(res.data.drivers);
  };

  useEffect(() => {
    fetchDrivers();
  }, []);

  const filteredDrivers = drivers.filter((driver) =>
    Object.values(driver).some((value) =>
      String(value).toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <>
      <style>{`
        *{
          box-sizing:border-box;
        }

        body{
          margin:0;
          padding:0;
          font-family:Inter,sans-serif;
          
        }

        .dashboard-wrapper{
          height:100%;
          width:100%;
          padding:30px;
          background:
            radial-gradient(circle at top left,#1e293b 0%,#0f172a 40%,#020617 100%);
          position:relative;
          overflow:hidden;
        }

        .dashboard-wrapper::before{
          content:"";
          position:absolute;
          width:450px;
          height:450px;
          background:rgba(59,130,246,0.15);
          border-radius:50%;
          top:-180px;
          left:-120px;
          filter:blur(80px);
          animation:float 7s ease-in-out infinite;
        }

        .dashboard-wrapper::after{
          content:"";
          position:absolute;
          width:350px;
          height:350px;
          background:rgba(168,85,247,0.15);
          border-radius:50%;
          bottom:-140px;
          right:-100px;
          filter:blur(80px);
          animation:float2 6s ease-in-out infinite;
        }

        @keyframes float{
          0%{transform:translateY(0px);}
          50%{transform:translateY(25px);}
          100%{transform:translateY(0px);}
        }

        @keyframes float2{
          0%{transform:translateY(0px);}
          50%{transform:translateY(-20px);}
          100%{transform:translateY(0px);}
        }

        .dashboard-content{
          position:relative;
          z-index:2;
        }

        .top-header{
          display:flex;
          justify-content:space-between;
          align-items:center;
          gap:20px;
          flex-wrap:wrap;
          margin-bottom:30px;
        }

        .title-section h1{
          color:white;
          font-size:38px;
          margin:0;
          font-weight:800;
          letter-spacing:.5px;
        }

        .title-section p{
          color:#cbd5e1;
          margin-top:8px;
          font-size:15px;
        }

        .search-box{
          width:320px;
          max-width:100%;
          position:relative;
        }

        .search-box svg{
          position:absolute;
          left:16px;
          top:50%;
          transform:translateY(-50%);
          color:#94a3b8;
        }

        .search-input{
          width:100%;
          height:54px;
          border:none;
          outline:none;
          border-radius:18px;
          padding:0 18px 0 48px;
          background:rgba(255,255,255,0.08);
          color:white;
          font-size:15px;
          border:1px solid rgba(255,255,255,0.1);
          backdrop-filter:blur(10px);
          transition:0.35s ease;
        }

        .search-input:focus{
          border-color:#60a5fa;
          box-shadow:0 0 0 4px rgba(96,165,250,0.15);
        }

        .cards-grid{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(230px,1fr));
          gap:22px;
          margin-bottom:35px;
        }

        .stat-card{
          position:relative;
          overflow:hidden;
          padding:24px;
          border-radius:28px;
          background:rgba(255,255,255,0.08);
          border:1px solid rgba(255,255,255,0.1);
          backdrop-filter:blur(16px);
          transition:0.35s ease;
          box-shadow:0 12px 30px rgba(0,0,0,0.25);
        }

        .stat-card:hover{
          transform:translateY(-6px) scale(1.02);
          border-color:rgba(96,165,250,0.4);
          box-shadow:0 18px 45px rgba(59,130,246,0.2);
        }

        .stat-icon{
          width:68px;
          height:68px;
          border-radius:22px;
          display:flex;
          align-items:center;
          justify-content:center;
          margin-bottom:18px;
          background:linear-gradient(135deg,#3b82f6,#8b5cf6);
          color:white;
          box-shadow:0 12px 28px rgba(59,130,246,0.35);
        }

        .stat-title{
          color:#cbd5e1;
          font-size:15px;
          margin-bottom:10px;
        }

        .stat-value{
          color:white;
          font-size:34px;
          font-weight:800;
        }

        .table-wrapper{
          border-radius:30px;
          overflow:hidden;
          background:rgba(255,255,255,0.06);
          border:1px solid rgba(255,255,255,0.1);
          backdrop-filter:blur(14px);
          box-shadow:0 15px 40px rgba(0,0,0,0.3);
        }

        .table-header{
          padding:24px;
          border-bottom:1px solid rgba(255,255,255,0.08);
          display:flex;
          justify-content:space-between;
          align-items:center;
          flex-wrap:wrap;
          gap:10px;
        }

        .table-header h2{
          color:white;
          margin:0;
          font-size:24px;
        }

        .table-header p{
          color:#cbd5e1;
          margin:0;
        }

        .driver-table{
          width:100%;
          border-collapse:collapse;
        }

        .driver-table thead{
          background:rgba(255,255,255,0.05);
        }

        .driver-table th{
          padding:18px;
          text-align:left;
          color:#94a3b8;
          font-size:14px;
          font-weight:600;
        }

        .driver-table td{
          padding:18px;
          color:white;
          border-top:1px solid rgba(255,255,255,0.06);
          transition:0.3s;
        }

        .driver-row{
          transition:0.3s ease;
        }

        .driver-row:hover{
          background:rgba(59,130,246,0.08);
        }

        .driver-name{
          display:flex;
          align-items:center;
          gap:12px;
          font-weight:600;
        }

        .avatar{
          width:42px;
          height:42px;
          border-radius:14px;
          background:linear-gradient(135deg,#2563eb,#7c3aed);
          display:flex;
          align-items:center;
          justify-content:center;
          color:white;
          font-weight:700;
          box-shadow:0 8px 18px rgba(59,130,246,0.35);
        }

        .status{
          display:inline-flex;
          align-items:center;
          gap:6px;
          padding:8px 14px;
          border-radius:999px;
          background:rgba(34,197,94,0.15);
          color:#4ade80;
          font-size:13px;
          font-weight:600;
        }

        .empty{
          text-align:center;
          padding:40px;
          color:#cbd5e1;
        }

        @media(max-width:900px){
          .dashboard-wrapper{
            padding:20px;
          }

          .top-header{
            flex-direction:column;
            align-items:flex-start;
          }

          .title-section h1{
            font-size:30px;
          }

          .table-wrapper{
            overflow-x:auto;
          }

          .driver-table{
            min-width:850px;
          }
        }

        @media(max-width:600px){
          .cards-grid{
            grid-template-columns:1fr;
          }

          .title-section h1{
            font-size:25px;
          }

          .stat-value{
            font-size:28px;
          }
        }
      `}</style>

      <div className="dashboard-wrapper">
        <div className="dashboard-content">

          {/* HEADER */}
          <div className="top-header">
            <div className="title-section">
              <h1>Admin Dashboard</h1>
              <p>Advanced Driver Verification & Monitoring System</p>
            </div>

            <div className="search-box">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search drivers..."
                className="search-input"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* STATS */}
          <div className="cards-grid">
            <div className="stat-card">
              <div className="stat-icon">
                <Users size={30} />
              </div>

              <div className="stat-title">Total Drivers</div>
              <div className="stat-value">{drivers.length}</div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <ShieldCheck size={30} />
              </div>

              <div className="stat-title">Verified Records</div>
              <div className="stat-value">{drivers.length}</div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <Car size={30} />
              </div>

              <div className="stat-title">Vehicle Permissions</div>
              <div className="stat-value">{drivers.length}</div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <Activity size={30} />
              </div>

              <div className="stat-title">System Activity</div>
              <div className="stat-value">99%</div>
            </div>
          </div>

          {/* TABLE */}
          <div className="table-wrapper">
            <div className="table-header">
              <div>
                <h2>Drivers List</h2>
                <p>Manage and monitor all registered drivers</p>
              </div>
            </div>

            <table className="driver-table">
              <thead>
                <tr>
                  <th>Driver</th>
                  <th>CNIC</th>
                  <th>License</th>
                  <th>City</th>
                  <th>Vehicles</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredDrivers.length > 0 ? (
                  filteredDrivers.map((driver, index) => (
                    <tr className="driver-row" key={driver._id || index}>
                      <td>
                        <div className="driver-name">
                          <div className="avatar">
                            {driver.driverName?.charAt(0) || "D"}
                          </div>

                          {driver.driverName}
                        </div>
                      </td>

                      <td>{driver.cnic}</td>

                      <td>{driver.licenseNumber}</td>

                      <td>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                          }}
                        >
                          <MapPin size={15} />
                          {driver.city}
                        </div>
                      </td>

                      <td>{driver.allowedVehicles}</td>

                      <td>
                        <span className="status">
                          <BadgeCheck size={14} />
                          Verified
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="empty">
                      No Drivers Found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;