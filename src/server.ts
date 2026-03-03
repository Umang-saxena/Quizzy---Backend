import express from "express";

const app = express();
const PORT = 5000;

app.get("/health", (req, res) => {
    res.send("Health Route Alive 🚀");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});