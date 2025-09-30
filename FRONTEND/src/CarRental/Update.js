import axios from "axios";
import React, { useState } from "react";

const Update = () => {
  const [studentName, setName] = useState("");
  const [studentEmail, setEmail] = useState("");
  const [studentAddress, setAddress] = useState("");

  
  const submitHandler=(e)=>{
    e.preventDefault();
      
    axios.put('http://localhost:8080/api/students/id',
      {
        studentName,
        studentEmail,
        studentAddress,
      }
    )
    .then((res)=>{alert("student information update successfully")})
    .catch((err)=>{console.error(err)
  })
  }

  return (
    <div>
      <h2>Update Student</h2>
      <form onSubmit={submitHandler}>
        
        <input
          type="text"
          placeholder="Student Name"
          value={studentName}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Student Email"
          value={studentEmail}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="address"
          placeholder="Student Address"
          value={studentAddress}
          onChange={(e) => setAddress(e.target.value)}
          required
        />
        <button type="submit"onClick={submitHandler}>Update</button>
      </form>
    </div>
  );
};

export default Update;