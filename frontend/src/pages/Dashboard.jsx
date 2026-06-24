import { useEffect, useState } from "react";

function StudentDashboard() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/students")
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Student Dashboard 🎓</h1>

      <h2>Registered Students</h2>

      {students.length === 0 ? (
        <p>No students found</p>
      ) : (
        students.map((student) => (
          <div
            key={student._id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              margin: "10px 0",
              borderRadius: "5px",
            }}
          >
            <p><b>Name:</b> {student.name}</p>
            <p><b>Email:</b> {student.email}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default StudentDashboard;