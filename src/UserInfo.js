import React from 'react'
import { useParams, useSearchParams } from 'react-router-dom';
 const data= [
  {
    "id": 1,
    "name": "Aarav Sharma",
    "age": 28,
    "dob": "1997-03-15",
    "email": "aarav.sharma@example.com",
    "phone": "+91 9876543210",
    "address": "Delhi, India",
    "image": "https://randomuser.me/api/portraits/men/75.jpg"
  },
  {
    "id": 2,
    "name": "Emily Johnson",
    "age": 32,
    "dob": "1993-07-22",
    "email": "emily.johnson@example.com",
    "phone": "+1 555-234-6789",
    "address": "New York, USA",
    "image": "https://randomuser.me/api/portraits/women/65.jpg"
  },
  {
    "id": 3,
    "name": "Liam Williams",
    "age": 25,
    "dob": "2000-11-05",
    "email": "liam.williams@example.com",
    "phone": "+44 7700 900123",
    "address": "London, UK",
    "image": "https://randomuser.me/api/portraits/men/45.jpg"
  },
  {
    "id": 4,
    "name": "Sophia Chen",
    "age": 29,
    "dob": "1996-04-18",
    "email": "sophia.chen@example.com",
    "phone": "+61 412 345 678",
    "address": "Sydney, Australia",
    "image": "https://randomuser.me/api/portraits/women/32.jpg"
  },
  {
    "id": 5,
    "name": "David Martinez",
    "age": 35,
    "dob": "1989-01-30",
    "email": "david.martinez@example.com",
    "phone": "+34 612 345 678",
    "address": "Madrid, Spain",
    "image": "https://randomuser.me/api/portraits/men/12.jpg"
  }
]

const UserInfo = () => {

   
    const {iddetails}= useParams();
    console.log("iddetails", iddetails);
    
    const user= data.find((ele)=>
      ele.id===Number(iddetails)
    );
   
    const{name, id,age, dob, image}= user;

  return (

    <div style={{width:"100%", height:"100%", display:"flex", flexDirection:"column", alignItems:"center"}}>
      
      <img src={image} style={{width:"30rem", marginTop:"3rem"}}/>
      <h1>Name: {name}</h1>
      <h2>DOB: {dob}</h2>
      <h3>AGE: {age}</h3>
    </div>
  )
}

export default UserInfo
