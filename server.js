const express = require("express");
const app = express();
const PORT = 3000;

// allow frontend files
app.use(express.static("public"));
app.use(express.json());

// sample recipes (temporary instead of database)
const recipes = [
  { id: 1, name: "Fried Rice", ingredients: ["rice", "oil", "carrots"], steps: "Cook rice, fry ingredients, mix." },
  { id: 2, name: "Chicken Soup", ingredients: ["chicken", "water", "salt"], steps: "Boil chicken, add salt." }
];

// API endpoint
app.get("/api/recipes", (req, res) => {
  res.json(recipes);
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
