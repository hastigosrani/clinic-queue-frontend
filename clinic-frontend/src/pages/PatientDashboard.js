import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

function PatientDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [date,setDate]=useState("");
  const [slot,setSlot]=useState("");

  const getAppointments = async () => {
    const res = await API.get("/appointments/my");
    setAppointments(res.data);
  };

const book = async () => {
  if (!date || !slot) {
    alert("Please select date and time slot");
    return;
  }

  try {
    await API.post("/appointments", {
      appointmentDate: date,
      timeSlot: slot
    });

    alert("Appointment Booked Successfully");
    getAppointments();

  } catch (err) {
    console.log(err.response?.data);
    alert(
      err.response?.data?.error ||
      err.response?.data?.message ||
      "Booking failed"
    );
  }
};

  useEffect(()=>{
    getAppointments();
  },[])

  return (
    <>
      <Navbar />

      <div className="container">
        <h2>Book Appointment</h2>

        <input type="date" onChange={(e)=>setDate(e.target.value)}/>
        <select onChange={(e) => setSlot(e.target.value)}>
            <option value="">Select Time Slot</option>
            <option value="09:00-09:30">09:00 AM - 09:30 AM</option>
            <option value="09:30-10:00">09:30 AM - 10:00 AM</option>
            <option value="10:00-10:30">10:00 AM - 10:30 AM</option>
            <option value="10:30-11:00">10:30 AM - 11:00 AM</option>
            <option value="11:00-11:30">11:00 AM - 11:30 AM</option>
            <option value="11:30-12:00">11:30 AM - 12:00 PM</option>
            <option value="12:00-12:30">12:00 PM - 12:30 PM</option>
            <option value="02:00-02:30">02:00 PM - 02:30 PM</option>
            <option value="02:30-03:00">02:30 PM - 03:00 PM</option>
            <option value="03:00-03:30">03:00 PM - 03:30 PM</option>
            <option value="03:30-04:00">03:30 PM - 04:00 PM</option>
            </select>

        <button onClick={book} disabled={!date || !slot}>Book</button>

        <h2>My Appointments</h2>

        {appointments.map((a)=>(
          <div className="card" key={a._id}>
                <h3>{a.appointmentDate}</h3>
                <p><b>Time:</b> {a.timeSlot}</p>
                <p><b>Status:</b> {a.status}</p>
                <p><b>Token:</b> {a.queue?.token || "N/A"}</p>
                <p className={a.status}><b>Status:</b> {a.status}</p>
            </div>
        ))}
      </div>
    </>
  );
}

export default PatientDashboard;