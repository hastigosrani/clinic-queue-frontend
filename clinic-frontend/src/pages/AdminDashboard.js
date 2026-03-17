
import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [role,setRole]=useState("doctor");

  const getUsers = async () => {
    const res = await API.get("/admin/users");
    setUsers(res.data);
  };

const createUser = async () => {
  if (!name || !email || !password) {
    alert("All fields required");
    return;
  }

  try {
    await API.post("/admin/users", {
      name,
      email,
      password,
      role,
      clinicId: localStorage.getItem("clinicId") // 🔥 ADD THIS
    });

    alert("User Created");

    setName("");
    setEmail("");
    setPassword("");

    getUsers();

  } catch (err) {
    console.log("FULL ERROR:", err.response?.data);

    alert(
      err.response?.data?.message ||
      err.response?.data?.error ||
      "User creation failed"
    );
  }
};

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <>
      <Navbar />

      <div className="container">
        <h2>Create User</h2>

        <input placeholder="Name" onChange={(e)=>setName(e.target.value)}/>
        <input placeholder="Email" onChange={(e)=>setEmail(e.target.value)}/>
        <input placeholder="Password" onChange={(e)=>setPassword(e.target.value)}/>

        <select onChange={(e)=>setRole(e.target.value)}>
          <option value="doctor">Doctor</option>
          <option value="receptionist">Receptionist</option>
          <option value="patient">Patient</option>
        </select>

        <button onClick={createUser}>Create</button>

        <h2>Users</h2>

        {users.map((u) => (
          <div className="card" key={u._id}>
            {u.name} - {u.role}
          </div>
        ))}
      </div>
    </>
  );
}

export default AdminDashboard;