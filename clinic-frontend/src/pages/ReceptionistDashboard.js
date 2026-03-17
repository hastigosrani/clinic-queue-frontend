import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";


function ReceptionistDashboard() {

  const [queue,setQueue]=useState([]);

  const getQueue = async () => {
    const today = new Date().toISOString().split("T")[0];
    const res = await API.get(`/queue?date=${today}`);
    setQueue(res.data);
  };

const updateStatus = async (id, status) => {
  try {
    await API.patch(`/queue/${id}`, {
      status: status.toLowerCase()
    });

    alert("Status updated");
    getQueue();

  } catch (err) {
    console.log(err.response?.data);
    alert(
      err.response?.data?.error ||
      err.response?.data?.message ||
      "Update failed"
    );
  }
};

  useEffect(()=>{
    getQueue();
  },[])

  return (
    <>
    <Navbar/>
    <h2>Clinic Queue Management</h2>
    <div className="container">
      <h2>Today's Queue</h2>

{queue.map((q) => {
  const patientName =
    q.patient?.name ||
    q.appointment?.patient?.name ||
    "Unknown";

  return (
    <div className="card" key={q.id}>
      <p>Token {q.token || q.queueToken || q.tokenNumber || q.queue?.token || "N/A"} - {patientName}</p>
      <p className={q.status}>Status: {q.status}</p>

      {q.status === "waiting" && (
        <button onClick={() => updateStatus(q.id, "in_progress")}>
          Start
        </button>
      )}

      {q.status === "in_progress" && (
        <button onClick={() => updateStatus(q.id, "done")}>
          Done
        </button>
      )}

      {q.status === "done" && (
        <p style={{ color: "green" }}>Completed ✅</p>
      )}
    </div>
  );
})}
    </div>
    </>
  )
}

export default ReceptionistDashboard;