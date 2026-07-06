const express = require("express");
const router = express.Router();

const githubController = require("../controllers/github.controller");

console.log(githubController);

router.get("/analyze/:username", githubController.analyzeGithubProfile);
router.get("/profiles", githubController.getAllProfiles);
router.get("/profiles/:username", githubController.getProfileByUsername);

module.exports = router;