import express from "express";

const app = express();

const PORT = process.env.PORT || 6123;

app.get("/", (req, res) => {
  res.json({message: "Hello, World!"});
})

app.get("/health", (req, res) => {
  res.status(200).json({message: "ok"});
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
})