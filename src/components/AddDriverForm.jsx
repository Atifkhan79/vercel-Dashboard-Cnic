import { useState } from "react";
import API from "../api/axios";
import { toast } from "react-hot-toast";
import {
  User,
  CreditCard,
  FileBadge,
  MapPin,
  Calendar,
  Car,
  Upload,
  ShieldCheck,
} from "lucide-react";

const AddDriverForm = () => {
  const [form, setForm] = useState({
    cnic: "",
    licenseNumber: "",
    driverName: "",
    fatherName: "",
    allowedVehicles: "",
    state: "",
    city: "",
    issueDate: "",
    validFrom: "",
    validTo: "",
  });

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    try {
      setLoading(true);

      const data = new FormData();

      Object.keys(form).forEach((key) => {
        data.append(key, form[key]);
      });

      if (image) {
        data.append("image", image);
      }

      const res = await API.post("/admin/add", data);

      console.log("Response:", res.data);

      toast.success("Driver Added Successfully");

      setForm({
        cnic: "",
        licenseNumber: "",
        driverName: "",
        fatherName: "",
        allowedVehicles: "",
        state: "",
        city: "",
        issueDate: "",
        validFrom: "",
        validTo: "",
      });

      setImage(null);
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Error adding driver");
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: "cnic", icon: <CreditCard size={18} />, type: "text" },
    { name: "licenseNumber", icon: <FileBadge size={18} />, type: "text" },
    { name: "driverName", icon: <User size={18} />, type: "text" },
    { name: "fatherName", icon: <User size={18} />, type: "text" },
    { name: "allowedVehicles", icon: <Car size={18} />, type: "text" },
    { name: "state", icon: <MapPin size={18} />, type: "text" },
    { name: "city", icon: <MapPin size={18} />, type: "text" },
    { name: "issueDate", icon: <Calendar size={18} />, type: "date" },
    { name: "validFrom", icon: <Calendar size={18} />, type: "date" },
    { name: "validTo", icon: <Calendar size={18} />, type: "date" },
  ];

  return (
    <>
      <style>{`
        *{
          box-sizing:border-box;
        }

        .driver-wrapper{
          min-height:100vh;
          width:100%;
          display:flex;
          justify-content:center;
          align-items:center;
          padding:30px 15px;
          background:
            radial-gradient(circle at top left,#1e293b 0%,#0f172a 35%,#020617 100%);
          overflow:hidden;
          position:relative;
          font-family:Inter, sans-serif;
        }

        .driver-wrapper::before{
          content:"";
          position:absolute;
          width:500px;
          height:500px;
          background:rgba(59,130,246,0.15);
          border-radius:50%;
          top:-200px;
          left:-150px;
          filter:blur(80px);
          animation:float 6s ease-in-out infinite;
        }

        .driver-wrapper::after{
          content:"";
          position:absolute;
          width:400px;
          height:400px;
          background:rgba(168,85,247,0.12);
          border-radius:50%;
          bottom:-150px;
          right:-120px;
          filter:blur(80px);
          animation:float2 7s ease-in-out infinite;
        }

        @keyframes float{
          0%{transform:translateY(0px);}
          50%{transform:translateY(30px);}
          100%{transform:translateY(0px);}
        }

        @keyframes float2{
          0%{transform:translateY(0px);}
          50%{transform:translateY(-25px);}
          100%{transform:translateY(0px);}
        }

        .driver-card{
          width:100%;
          max-width:1100px;
          position:relative;
          z-index:2;
          backdrop-filter:blur(18px);
          background:rgba(255,255,255,0.06);
          border:1px solid rgba(255,255,255,0.12);
          border-radius:32px;
          padding:40px;
          box-shadow:
            0 20px 60px rgba(0,0,0,0.45),
            inset 0 1px 1px rgba(255,255,255,0.08);
          animation:fadeIn 0.7s ease;
        }

        @keyframes fadeIn{
          from{
            opacity:0;
            transform:translateY(25px) scale(.97);
          }
          to{
            opacity:1;
            transform:translateY(0) scale(1);
          }
        }

        .driver-header{
          text-align:center;
          margin-bottom:35px;
        }

        .driver-badge{
          width:78px;
          height:78px;
          margin:auto;
          margin-bottom:16px;
          border-radius:24px;
          display:flex;
          align-items:center;
          justify-content:center;
          background:linear-gradient(135deg,#3b82f6,#8b5cf6);
          color:white;
          box-shadow:0 10px 35px rgba(59,130,246,0.45);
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

        .driver-title{
          color:white;
          font-size:34px;
          font-weight:800;
          margin-bottom:10px;
          letter-spacing:.5px;
        }

        .driver-sub{
          color:#cbd5e1;
          font-size:15px;
        }

        .driver-grid{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
          gap:22px;
        }

        .input-group{
          position:relative;
        }

        .input-icon{
          position:absolute;
          top:50%;
          left:16px;
          transform:translateY(-50%);
          color:#94a3b8;
          z-index:2;
          transition:0.3s;
        }

        .driver-input{
          width:100%;
          height:58px;
          border-radius:18px;
          border:1px solid rgba(255,255,255,0.1);
          background:rgba(255,255,255,0.07);
          color:white;
          padding:0 18px 0 48px;
          outline:none;
          font-size:15px;
          transition:0.35s ease;
          backdrop-filter:blur(10px);
        }

        .driver-input::placeholder{
          color:#94a3b8;
          text-transform:capitalize;
        }

        .driver-input:focus{
          border-color:#60a5fa;
          background:rgba(255,255,255,0.12);
          transform:translateY(-2px);
          box-shadow:
            0 0 0 4px rgba(96,165,250,0.15),
            0 10px 25px rgba(59,130,246,0.18);
        }

        .input-group:hover .input-icon{
          color:#60a5fa;
        }

        .upload-box{
          margin-top:28px;
          border:2px dashed rgba(255,255,255,0.18);
          border-radius:24px;
          padding:35px 20px;
          text-align:center;
          transition:0.35s;
          background:rgba(255,255,255,0.04);
        }

        .upload-box:hover{
          border-color:#60a5fa;
          transform:translateY(-3px);
          background:rgba(59,130,246,0.08);
        }

        .upload-label{
          display:flex;
          flex-direction:column;
          align-items:center;
          gap:12px;
          cursor:pointer;
          color:#e2e8f0;
          font-weight:600;
        }

        .upload-icon{
          width:64px;
          height:64px;
          border-radius:20px;
          display:flex;
          align-items:center;
          justify-content:center;
          background:linear-gradient(135deg,#3b82f6,#8b5cf6);
          box-shadow:0 10px 30px rgba(59,130,246,0.35);
        }

        .file-name{
          margin-top:12px;
          color:#93c5fd;
          font-size:14px;
        }

        .submit-btn{
          margin-top:35px;
          width:100%;
          height:62px;
          border:none;
          border-radius:22px;
          background:linear-gradient(135deg,#2563eb,#7c3aed);
          color:white;
          font-size:18px;
          font-weight:700;
          cursor:pointer;
          transition:0.4s ease;
          position:relative;
          overflow:hidden;
          box-shadow:0 15px 35px rgba(59,130,246,0.35);
        }

        .submit-btn::before{
          content:"";
          position:absolute;
          top:0;
          left:-120%;
          width:100%;
          height:100%;
          background:linear-gradient(
            90deg,
            transparent,
            rgba(255,255,255,0.25),
            transparent
          );
          transition:0.7s;
        }

        .submit-btn:hover::before{
          left:120%;
        }

        .submit-btn:hover{
          transform:translateY(-4px) scale(1.01);
          box-shadow:0 18px 40px rgba(99,102,241,0.45);
        }

        .submit-btn:active{
          transform:scale(.98);
        }

        .submit-btn:disabled{
          opacity:0.7;
          cursor:not-allowed;
        }

        @media(max-width:768px){
          .driver-card{
            padding:24px;
            border-radius:24px;
          }

          .driver-title{
            font-size:26px;
          }

          .driver-grid{
            grid-template-columns:1fr;
          }

          .submit-btn{
            height:56px;
            font-size:16px;
          }
        }
      `}</style>

      <div className="driver-wrapper">
        <div className="driver-card">
          <div className="driver-header">
            <div className="driver-badge">
              <ShieldCheck size={36} />
            </div>

            <h2 className="driver-title">Add Driver Record</h2>

            <p className="driver-sub">
              Advanced Driver Verification & License Management System
            </p>
          </div>

          <div className="driver-grid">
            {fields.map((field) => (
              <div className="input-group" key={field.name}>
                <div className="input-icon">{field.icon}</div>

                <input
                  type={field.type}
                  name={field.name}
                  value={form[field.name]}
                  placeholder={field.name}
                  onChange={handleChange}
                  className="driver-input"
                />
              </div>
            ))}
          </div>

          <div className="upload-box">
            <label className="upload-label">
              <div className="upload-icon">
                <Upload size={28} />
              </div>

              Upload Driver Image

              <input
                type="file"
                hidden
                onChange={(e) => setImage(e.target.files[0])}
              />
            </label>

            {image && <div className="file-name">{image.name}</div>}
          </div>

          <button
            onClick={submit}
            disabled={loading}
            className="submit-btn"
          >
            {loading ? "Submitting..." : "Submit Driver"}
          </button>
        </div>
      </div>
    </>
  );
};

export default AddDriverForm;