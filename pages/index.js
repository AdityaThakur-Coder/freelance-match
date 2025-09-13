import { useEffect, useState } from "react";
import JobList from "../components/JobList";

export default function Home() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch("/api/jobs")
      .then((res) => res.json())
      .then((data) => setJobs(data));
  }, []);

  return (
    <div>
      <h2>🔍 Available Freelance Jobs</h2>
      <JobList jobs={jobs} />
    </div>
  );
}
