import { useEffect, useState } from "react";
import API from "../api/axios";
import { toast } from "react-hot-toast";
import {
  Search,
  Trash2,
  ShieldCheck,
  MapPin,
  FileBadge,
  User,
  Car,
  AlertTriangle,
} from "lucide-react";

const DriverTable = () => {
  const [drivers, setDrivers] = useState([]);
  const [search, setSearch] = useState("");
  const [loadingId, setLoadingId] = useState(null);

const fetchDrivers = async () => {
  const res = await API.get("/admin/all");
  setDrivers(res.data.drivers);
};

const deleteDriver = async (id) => {
  try {
    setLoadingId(id);

    toast.loading("Deleting driver...", { id: "deleteDriver" });

    await API.delete(`/admin/delete/${id}`);

    fetchDrivers();

    toast.success("Driver deleted successfully", {
      id: "deleteDriver",
    });
  } catch (error) {
    console.log(error);

    toast.error("Error deleting driver", {
      id: "deleteDriver",
    });
  } finally {
    setLoadingId(null);
  }
};

  useEffect(() => {
    fetchDrivers();
  }, []);

  const filteredDrivers = drivers.filter((d) =>
    Object.values(d).some((value) =>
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
          font-family:Inter,sans-serif;
        }

        .table-page{
          min-height:100vh;
          padding:30px;
          background:
            radial-gradient(circle at top left,#1e293b 0%,#0f172a 40%,#020617 100%);
          position:relative;
          overflow:hidden;
        }

        .table-page::before{
          content:"";
          position:absolute;
          width:420px;
          height:420px;
          background:rgba(59,130,246,0.14);
          border-radius:50%;
          top:-180px;
          left:-120px;
          filter:blur(90px);
          animation:float 7s ease-in-out infinite;
        }

        .table-page::after{
          content:"";
          position:absolute;
          width:340px;
          height:340px;
          background:rgba(168,85,247,0.14);
          border-radius:50%;
          bottom:-140px;
          right:-100px;
          filter:blur(90px);
          animation:float2 6s ease-in-out infinite;
        }

        @keyframes float{
          0%{transform:translateY(0px);}
          50%{transform:translateY(20px);}
          100%{transform:translateY(0px);}
        }

        @keyframes float2{
          0%{transform:translateY(0px);}
          50%{transform:translateY(-20px);}
          100%{transform:translateY(0px);}
        }

        .table-container{
          position:relative;
          z-index:2;
          max-width:1400px;
          margin:auto;
          background:rgba(255,255,255,0.06);
          border:1px solid rgba(255,255,255,0.1);
          backdrop-filter:blur(18px);
          border-radius:32px;
          overflow:hidden;
          box-shadow:0 20px 60px rgba(0,0,0,0.35);
          animation:fadeIn .7s ease;
        }

        @keyframes fadeIn{
          from{
            opacity:0;
            transform:translateY(25px);
          }
          to{
            opacity:1;
            transform:translateY(0);
          }
        }

        .table-header{
          padding:28px;
          display:flex;
          justify-content:space-between;
          align-items:center;
          flex-wrap:wrap;
          gap:20px;
          border-bottom:1px solid rgba(255,255,255,0.08);
        }

        .heading-section h2{
          color:white;
          font-size:34px;
          margin:0;
          font-weight:800;
        }

        .heading-section p{
          margin-top:8px;
          color:#cbd5e1;
          font-size:14px;
        }

        .search-box{
          width:340px;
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
          height:56px;
          border:none;
          outline:none;
          border-radius:18px;
          padding:0 18px 0 50px;
          background:rgba(255,255,255,0.08);
          color:white;
          border:1px solid rgba(255,255,255,0.1);
          font-size:15px;
          transition:0.35s ease;
        }

        .search-input:focus{
          border-color:#60a5fa;
          box-shadow:0 0 0 4px rgba(96,165,250,0.15);
          background:rgba(255,255,255,0.1);
        }

        .stats-bar{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(200px,1fr));
          gap:18px;
          padding:24px 28px;
          border-bottom:1px solid rgba(255,255,255,0.08);
        }

        .stat-card{
          background:rgba(255,255,255,0.06);
          border:1px solid rgba(255,255,255,0.08);
          border-radius:24px;
          padding:22px;
          transition:0.35s ease;
        }

        .stat-card:hover{
          transform:translateY(-5px);
          border-color:rgba(96,165,250,0.35);
          box-shadow:0 12px 35px rgba(59,130,246,0.15);
        }

        .stat-icon{
          width:60px;
          height:60px;
          border-radius:18px;
          background:linear-gradient(135deg,#2563eb,#7c3aed);
          display:flex;
          align-items:center;
          justify-content:center;
          color:white;
          margin-bottom:16px;
          box-shadow:0 10px 25px rgba(59,130,246,0.3);
        }

        .stat-title{
          color:#cbd5e1;
          font-size:14px;
          margin-bottom:8px;
        }

        .stat-value{
          color:white;
          font-size:30px;
          font-weight:800;
        }

        .table-wrapper{
          width:100%;
          overflow-x:auto;
        }

        table{
          width:100%;
          border-collapse:collapse;
          min-width:900px;
        }

        thead{
          background:rgba(255,255,255,0.05);
        }

        th{
          padding:20px;
          text-align:left;
          color:#94a3b8;
          font-size:14px;
          font-weight:700;
        }

        td{
          padding:20px;
          color:white;
          border-top:1px solid rgba(255,255,255,0.06);
        }

        tbody tr{
          transition:0.3s ease;
        }

        tbody tr:hover{
          background:rgba(59,130,246,0.08);
        }

        .driver-info{
          display:flex;
          align-items:center;
          gap:14px;
        }

        .avatar{
          width:48px;
          height:48px;
          border-radius:16px;
          background:linear-gradient(135deg,#3b82f6,#8b5cf6);
          display:flex;
          align-items:center;
          justify-content:center;
          color:white;
          font-weight:700;
          box-shadow:0 10px 25px rgba(59,130,246,0.3);
        }

        .driver-name{
          font-weight:700;
          margin-bottom:4px;
        }

        .driver-sub{
          color:#94a3b8;
          font-size:13px;
        }

        .badge{
          display:inline-flex;
          align-items:center;
          gap:6px;
          padding:8px 14px;
          border-radius:999px;
          background:rgba(34,197,94,0.14);
          color:#4ade80;
          font-size:13px;
          font-weight:600;
        }

        .delete-btn{
          border:none;
          outline:none;
          height:44px;
          padding:0 18px;
          border-radius:14px;
          background:linear-gradient(135deg,#ef4444,#dc2626);
          color:white;
          display:flex;
          align-items:center;
          gap:8px;
          cursor:pointer;
          font-weight:600;
          transition:0.35s ease;
          box-shadow:0 10px 25px rgba(239,68,68,0.3);
        }

        .delete-btn:hover{
          transform:translateY(-3px) scale(1.03);
          box-shadow:0 15px 35px rgba(239,68,68,0.4);
        }

        .delete-btn:active{
          transform:scale(.96);
        }

        .delete-btn:disabled{
          opacity:.7;
          cursor:not-allowed;
        }

        .empty-state{
          padding:50px 20px;
          text-align:center;
          color:#cbd5e1;
        }

        .empty-icon{
          width:80px;
          height:80px;
          border-radius:24px;
          background:rgba(239,68,68,0.12);
          display:flex;
          align-items:center;
          justify-content:center;
          margin:auto;
          margin-bottom:18px;
          color:#f87171;
        }

        @media(max-width:768px){
          .table-page{
            padding:18px;
          }

          .table-header{
            padding:22px;
          }

          .heading-section h2{
            font-size:28px;
          }

          .stats-bar{
            grid-template-columns:1fr;
            padding:20px;
          }

          .stat-value{
            font-size:26px;
          }
        }
      `}</style>

      <div className="table-page">
        <div className="table-container">

          {/* HEADER */}
          <div className="table-header">
            <div className="heading-section">
              <h2>Manage Drivers</h2>
              <p>Advanced Driver Verification Management Panel</p>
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
          <div className="stats-bar">
            <div className="stat-card">
              <div className="stat-icon">
                <User size={28} />
              </div>

              <div className="stat-title">Total Drivers</div>
              <div className="stat-value">{drivers.length}</div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <ShieldCheck size={28} />
              </div>

              <div className="stat-title">Verified Drivers</div>
              <div className="stat-value">{drivers.length}</div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <Car size={28} />
              </div>

              <div className="stat-title">Active Vehicles</div>
              <div className="stat-value">{drivers.length}</div>
            </div>
          </div>

          {/* TABLE */}
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Driver</th>
                  <th>CNIC</th>
                  <th>License</th>
                  <th>City</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredDrivers.length > 0 ? (
                  filteredDrivers.map((d) => (
                    <tr key={d._id}>
                      <td>
                        <div className="driver-info">
                          <div className="avatar">
                            {d.driverName?.charAt(0) || "D"}
                          </div>

                          <div>
                            <div className="driver-name">
                              {d.driverName}
                            </div>

                            <div className="driver-sub">
                              Driver Record
                            </div>
                          </div>
                        </div>
                      </td>

                      <td>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                          }}
                        >
                          <FileBadge size={16} />
                          {d.cnic}
                        </div>
                      </td>

                      <td>{d.licenseNumber}</td>

                      <td>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                          }}
                        >
                          <MapPin size={16} />
                          {d.city}
                        </div>
                      </td>

                      <td>
                        <span className="badge">
                          <ShieldCheck size={14} />
                          Verified
                        </span>
                      </td>

                      <td>
                        <button
                          className="delete-btn"
                          onClick={() => deleteDriver(d._id)}
                          disabled={loadingId === d._id}
                        >
                          {loadingId === d._id ? (
                            "Deleting..."
                          ) : (
                            <>
                              <Trash2 size={17} />
                              Delete
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6">
                      <div className="empty-state">
                        <div className="empty-icon">
                          <AlertTriangle size={34} />
                        </div>

                        <h3>No Drivers Found</h3>

                        <p>
                          No matching driver records available in the system.
                        </p>
                      </div>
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

export default DriverTable;