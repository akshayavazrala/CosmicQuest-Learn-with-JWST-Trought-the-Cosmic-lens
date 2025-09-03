const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const port = 3000;

const DATA_FILE = path.join(__dirname, 'spaceExplorerData.json');

app.use(express.json());
app.use(express.static('public')); // Serve frontend files from /public folder

// Load existing data
let gameData = {};
if (fs.existsSync(DATA_FILE)) {
  const raw = fs.readFileSync(DATA_FILE);
  gameData = JSON.parse(raw);
}

function saveData() {
  fs.writeFileSync(DATA_FILE, JSON.stringify(gameData, null, 2));
}

// API to get user data
app.get('/api/user/:username', (req, res) => {
  const username = req.params.username;
  const userData = gameData[username] || null;
  res.json(userData);
});

// API to update user data
app.post('/api/user/:username', (req, res) => {
  const username = req.params.username;
  const newData = req.body;
  if (!username || !newData) {
    return res.status(400).json({ error: 'Invalid data' });
  }

  if (!gameData[username]) {
    gameData[username] = newData;
  } else {
    const user = gameData[username];
    if (newData.totalScore && newData.totalScore > (user.totalScore || 0)) {
      user.totalScore = newData.totalScore;
    }
    if (newData.levelsCompleted && newData.levelsCompleted > (user.levelsCompleted || 0)) {
      user.levelsCompleted = newData.levelsCompleted;
    }
    if (newData.badgesEarned && newData.badgesEarned > (user.badgesEarned || 0)) {
      user.badgesEarned = newData.badgesEarned;
    }
    if (newData.classProgress) {
      user.classProgress = newData.classProgress;
    }
    if (newData.achievements) {
      user.achievements = newData.achievements;
    }
  }
  saveData();
  res.json({ success: true });
});

// API for leaderboard
app.get('/api/leaderboard', (req, res) => {
  const sortedUsers = Object.entries(gameData)
    .map(([username, data]) => ({ username, ...data }))
    .sort((a, b) => b.totalScore - a.totalScore)
    .slice(0, 10);
  res.json(sortedUsers);
});

app.listen(port, () => {
  console.log(`Space Explorer server running on http://localhost:${port}`);
});
