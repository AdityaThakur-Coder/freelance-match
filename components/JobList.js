export default function JobList({ jobs }) {
  if (jobs.length === 0) return <p>No jobs posted yet.</p>;

  return (
    <div className="card">
      {jobs.map((job) => (
        <div key={job.id} className="job">
          <h3>{job.title}</h3>
          <p><strong>Skills:</strong> {job.skills}</p>
          <p><strong>Location:</strong> {job.location}</p>
        </div>
      ))}
    </div>
  );
}
