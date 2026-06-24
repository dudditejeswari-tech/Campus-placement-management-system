import "./CompanyDashboard.css";

function CompanyDashboard() {
  return (
    <div className="company-container">
      <h1>Company Dashboard 🏢</h1>
      <button onClick={() => window.location.href = "/dashboard"}>
  Go to Student Dashboard
</button>

      <div className="card">
        <h2>Post a Job</h2>

        <input type="text" placeholder="Job Title" />
        <input type="text" placeholder="Company Name" />
        <input type="text" placeholder="Salary" />

        <button>Post Job</button>
      </div>

      <div className="card">
        <h2>Posted Jobs</h2>
        <p>No jobs posted yet.</p>
      </div>
    </div>
  );
}

export default CompanyDashboard;