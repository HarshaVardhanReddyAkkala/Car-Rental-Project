import React, { useEffect, useState } from "react";
import axios from "axios";


function GetStudents() {
  const [students, setStudents] = useState([]);
  

  useEffect(() => {
    fetchStudents();
  },[]);
      const fetchStudents =()=>{
    axios
      .get("http://localhost:8080/api/students/id")
      .then((response) => {
        setStudents(response.data);
      })
      .catch((error) => {
        console.error("Error fetching students:", error);
      });
    };

 
  return (
    <div>
      <h2>Students List</h2>
      <table border="1" cellPadding="10" cellSpacing="0" >
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student,index) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.studentName}</td>
              <td>{student.studentEmail}</td>
              <td>{student.studentAddress}</td>
              <td>
                <button type="submit">Update</button>
                <button > Delete</button>
               </td> 
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default GetStudents;
