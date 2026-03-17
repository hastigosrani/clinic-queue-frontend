import { Link } from "react-router-dom";

function Navbar() {
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    window.location = "/";
  };

  return (
    <div className="navbar">
      <h2>Clinic Queue Management System</h2>

      <div>
        {role === "admin" && <Link to="/admin">Dashboard</Link>}
        {role === "patient" && <Link to="/patient">My Appointments</Link>}
        {role === "receptionist" && <Link to="/reception">Queue</Link>}
        {role === "doctor" && <Link to="/doctor">Doctor Queue</Link>}

        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

export default Navbar;