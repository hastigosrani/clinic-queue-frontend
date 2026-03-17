import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

function DoctorDashboard(){

const [queue,setQueue]=useState([]);
const [notes,setNotes]=useState("");

const getQueue=async()=>{
const res=await API.get("/doctor/queue");
setQueue(res.data);
}

const addPrescription=async(id)=>{
await API.post(`/prescriptions/${id}`,{
medicines:"Paracetamol",
notes
});
alert("Prescription added")
}

useEffect(()=>{
getQueue();
},[])

return(
<>
<Navbar/>

<div className="container">
<h2>Doctor Queue</h2>

{queue.map(q=>(
<div className="card" key={q._id}>

Token {q.token} - {q.patientName}

<textarea
placeholder="Notes"
onChange={(e)=>setNotes(e.target.value)}
/>

<button onClick={()=>addPrescription(q.appointmentId)}>
Add Prescription
</button>

</div>
))}

</div>
</>
)
}

export default DoctorDashboard;