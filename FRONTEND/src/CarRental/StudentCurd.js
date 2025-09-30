import React, { useEffect, useState } from "react";
import axios from "axios";

const StudentCurd = () => {
  const [students, setStudents] = useState([]);

  const [studentName, setName] = useState("");
  const [studentEmail, setEmail] = useState("");
  const [studentAddress, setAddress] = useState("");
  const [id, setId] = useState("");

  // Fetch Students
  useEffect(() => {
    axios
      .get("http://localhost:8080/api/students")
      .then((res) => setStudents(res.data))
      .catch((err) => console.log("failure", err));
  }, []);

  // Add Student
  const addStudent = (e) => {
    e.preventDefault();
    axios.post("http://localhost:8080/api/students", {
        studentName,
        studentEmail,
        studentAddress,
      })
      .then(() => {
        alert("Student Added Successfully");
        return axios.get("http://localhost:8080/api/students");
      })
      .then((res) => setStudents(res.data))
      .catch((err) => console.log(err));
  };

  // Delete Student
  const deleteStudent = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      axios.delete(`http://localhost:8080/api/Deleting/${id}`)
        .then(() => {
          alert("Student deleted successfully");
          setStudents((prev) => prev.filter(s => s.id !== id));
        })
        .catch((err) => console.log(err));
    }
  };

  // Edit Student (fetch single)
  const editStudent = (id) => {
    axios.get(`http://localhost:8080/api/Getting/${id}`)
      .then((res) => {
        setName(res.data.studentName);
        setEmail(res.data.studentEmail);
        setAddress(res.data.studentAddress);
        setId(res.data.id);
      })
      .catch((err) => console.log(err));
  };

  // Update Student
  const updateStudent = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:8080/api/Puting/${id}`, {
        id,
        studentName,
        studentEmail,
        studentAddress,
      })
      .then(() => {
        alert("Student Updated Successfully");
        return axios.get("http://localhost:8080/api/students");
      })
      .then((res) => setStudents(res.data))
      .catch((err) => console.log(err));
  };

  return (
    <section>
      <div className="container-fluid p-5 text-center">
        <h1 className="display-6">
          <b>Student CRUD</b>
        </h1>

        {/* Add Student Form */}
        <form onSubmit={addStudent} className="mb-4">
          <div className="row g-2">
            <div className="col">
              <input
                type="text"
                placeholder="Name"
                value={studentName}
                onChange={(e) => setName(e.target.value)}
                className="form-control"
              />
            </div>
            <div className="col">
              <input
                type="email"
                placeholder="Email"
                value={studentEmail}
                onChange={(e) => setEmail(e.target.value)}
                className="form-control"
              />
            </div>
            <div className="col">
              <input
                type="text"
                placeholder="Address"
                value={studentAddress}
                onChange={(e) => setAddress(e.target.value)}
                className="form-control"
              />
            </div>
            <div className="col-auto">
              <button type="submit" className="btn btn-success">
                Add Student
              </button>
            </div>
          </div>
        </form>

        {/* Students Table */}
        <table className="table table-bordered text-center">
          <thead>
            <tr>
              <th>Id</th>
              <th>Student Name</th>
              <th>Email</th>
              <th>Address</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.studentName}</td>
                <td>{s.studentEmail}</td>
                <td>{s.studentAddress}</td>
                <td>
                  <button
                    onClick={() => editStudent(s.id)}
                    className="btn btn-warning btn-sm mx-2"
                    data-bs-toggle="modal"
                    data-bs-target="#updateStudent"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteStudent(s.id)}
                    className="btn btn-danger btn-sm">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Update Modal */}
      <div className="modal" id="updateStudent">
        <div className="modal-dialog modal-md">
          <div className="modal-content">
            <div className="modal-header">
              <h5>Update Student</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>
            <div className="modal-body">
              <form onSubmit={updateStudent}>
                <div className="form-floating mb-3">
                  <input
                    type="text"
                    className="form-control"
                    value={studentName}
                    onChange={(e) => setName(e.target.value)}
                    id="floatingName"
                    placeholder="Student Name"
                  />
                  <label htmlFor="floatingName">Student Name</label>
                </div>

                <div className="form-floating mb-3">
                  <input
                    type="email"
                    className="form-control"
                    value={studentEmail}
                    onChange={(e) => setEmail(e.target.value)}
                    id="floatingEmail"
                    placeholder="Email"
                  />
                  <label htmlFor="floatingEmail">Email</label>
                </div>

                <div className="form-floating mb-3">
                  <input
                    type="text"
                    className="form-control"
                    value={studentAddress}
                    onChange={(e) => setAddress(e.target.value)}
                    id="floatingAddress"
                    placeholder="Address"
                  />
                  <label htmlFor="floatingAddress">Address</label>
                </div>

                <button type="submit" className="btn btn-primary">
                  Update
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudentCurd;