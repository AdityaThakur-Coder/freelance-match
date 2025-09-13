import { useState } from "react";

export default function JobForm() {
  const [title, setTitle] = useState("");
  const [skills, setSkills] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("/api/post-job", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, skills, location }),
    });

    alert("Job Posted!");
    setTitle("");
    setSkills("");
    setLocation("");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Job Title" required />
      <input value={skills} onChange={(e) => setSkills(e.target.value)} placeholder="Skills (comma-separated)" required />
      <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location (Remote / City)" required />
      <button type="submit">Post Job</button>
    </form>
  );
}
