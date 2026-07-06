const githubService = require("../services/github.service");
const db = require("../config/db");
console.log("githubService:", githubService);

exports.analyzeGithubProfile = async (req, res) => {
    try {
        const { username } = req.params;

        const user = await githubService.analyzeProfile(username);

        res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

exports.getAllProfiles = async (req, res) => {
    try {
        const [rows] = await db.promise().query(
            "SELECT * FROM github_profiles"
        );

        res.status(200).json(rows);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.getProfileByUsername = async (req, res) => {
    try {
        const { username } = req.params;

        const [rows] = await db.promise().query(
            "SELECT * FROM github_profiles WHERE username = ?",
            [username]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                message: "Profile not found"
            });
        }

        res.status(200).json(rows[0]);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};