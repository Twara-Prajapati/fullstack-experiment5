const express = require("express");
const app = express();

app.use(express.json());

const userRoutes = require("./routes/userRoutes");

app.use("/users", userRoutes);

app.get("/", (req, res) => {
  res.send("API Running...");
});

// global error handler
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});