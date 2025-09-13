let jobData = [
  { id: 1, title: "React Developer", skills: "React, Next.js", location: "Remote" },
  { id: 2, title: "Node.js Backend Dev", skills: "Node.js, Express", location: "Remote" },
];

export default function handler(req, res) {
  res.status(200).json(jobData);
}
