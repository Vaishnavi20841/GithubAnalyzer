const axios = require("axios");
const db = require("../config/db");

async function analyzeProfile(username) {
    const response = await axios.get(`https://api.github.com/users/${username}`);

    const user = response.data;

    await db.promise().query(
        `INSERT INTO github_profiles
        (username, name, bio, public_repos, followers, following, profile_url, avatar_url)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
        name = VALUES(name),
        bio = VALUES(bio),
        public_repos = VALUES(public_repos),
        followers = VALUES(followers),
        following = VALUES(following),
        profile_url = VALUES(profile_url),
        avatar_url = VALUES(avatar_url)`,
        [
            user.login,
            user.name,
            user.bio,
            user.public_repos,
            user.followers,
            user.following,
            user.html_url,
            user.avatar_url
        ]
    );

    return user;
}

module.exports = {
    analyzeProfile
};