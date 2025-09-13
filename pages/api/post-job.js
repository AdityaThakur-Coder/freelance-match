let jobData = [
  { id: 1, title: "React Developer", skills: "React, Next.js", location: "Remote" },
  { id: 2, title: "Node.js Backend Dev", skills: "Node.js, Express", location: "Remote" },
];

export default function handler(req, res) {
  if (req.method === "POST") {
    const { title, skills, location } = req.body;
    const newJob = { id: Date.now(), title, skills, location };
    jobData.push(newJob);
    res.status(200).json(newJob);
  } else {
    res.status(405).json({ error: "Only POST allowed" });
  }
}
