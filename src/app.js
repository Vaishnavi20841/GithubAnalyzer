require("dotenv").config();

const express = require("express");
const cors = require("cors");
require("./config/db");

const githubRoutes = require("./routes/github.routes");
console.log("githubRoutes:", githubRoutes);
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/github", githubRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "GitHub Profile Analyzer API is running 🚀"
    });
});

module.exports = app;