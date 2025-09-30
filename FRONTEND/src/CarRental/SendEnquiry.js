import React, { useState } from "react";
import axios from "axios";

const SendEnquiry = () => {
  const [studentName, setName] = useState("");
  const [studentEmail, setEmail] = useState("");
  const [studentAddress, setAddress] = useState("");

  const submitHandler = (e) => {
    e.preventDefault(); 

    axios
      .post("http://localhost:8080/api/students", {
  
        studentName,
        studentEmail,
        studentAddress,
      })
      .then((res) => {
        alert("Your enquiry has been sent!");
      })
      .catch((err) => {
        console.error(err);
        alert("Something went wrong!");
      });
  };

  return (
    <form onSubmit={submitHandler}>
      <input
        type="text"
        placeholder="Enter Name"
        value={studentName}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="email"
        placeholder="Enter Email"
        value={studentEmail}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="text"
        placeholder="Enter Address"
        value={studentAddress}
        onChange={(e) => setAddress(e.target.value)}
      />

      <button type="submit">Send</button>
    </form>
  );
};

export default SendEnquiry;
