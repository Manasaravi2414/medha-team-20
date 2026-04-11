// backend/index.js
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// In‑memory data (no DB needed for hackathon)
let problems = [
  {
    id: 1,
    farmer: "Ramulu, Karimnagar",
    crop: "Cotton",
    problem: "Leaves turning yellow",
    type: "text",
    status: "pending",
    solution: "",
  },
  {
    id: 2,
    farmer: "Naraiah, Nizamabad",
    crop: "Rice",
    problem: "Water stagnation in field",
    type: "text",
    status: "pending",
    solution: "",
  },
];

let videos = [
  {
    id: 1,
    title: "How to handle yellow leaves in cotton – Telugu",
    farmer: "Farmer from Nizamabad",
    crop: "Cotton",
    problem: "Yellow leaves",
    rating: 4.8,
    views: 112,
  },
  {
    id: 2,
    title: "Best fertilizer for sandy soil – Hindi",
    farmer: "Farmer from Rajasthan",
    crop: "Wheat",
    problem: "Poor growth",
    rating: 4.5,
    views: 240,
  },
];

// GET all problems (for expert)
app.get("/api/problems", (req, res) => {
  res.json({ problems });
});

// POST solution from expert
app.post("/api/solution/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { solution } = req.body;

  const problem = problems.find(p => p.id === id);
  if (!problem) return res.status(404).json({ error: "Problem not found" });

  problem.status = "solved";
  problem.solution = solution;

  res.json({ success: true, problem });
});

// POST new problem from farmer
app.post("/api/problem", (req, res) => {
  const { farmer, crop, problem, type } = req.body;
  const newProblem = {
    id: problems.length + 1,
    farmer,
    crop,
    problem,
    type,
    status: "pending",
    solution: "",
  };
  problems.push(newProblem);
  res.status(201).json({ problem: newProblem });
});

// GET video reviews (for farmers)
app.get("/api/videos", (req, res) => {
  res.json({ videos });
});

app.listen(5000, () => {
  console.log("Kisaan Mitra backend running on http://localhost:5000");
});