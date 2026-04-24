const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const USERS = {
  "ceo@smarthire.in": { password: "ceo123", role: "CEO", name: "Rajesh Mehta", avatar: "RM" },
  "hr@smarthire.in": { password: "hr123", role: "HR", name: "Priya Sharma", avatar: "PS" },
  "manager@smarthire.in": { password: "mgr123", role: "Senior Manager", name: "Vikram Bose", avatar: "VB" },
};

app.post('/login', (req, res) => {
  const { email, password } = req.body;
  const user = USERS[email];
  if (user && user.password === password) {
    res.json({ success: true, user });
  } else {
    res.json({ success: false, message: 'Invalid credentials' });
  }
});

app.listen(3001, () => {
  console.log('Backend server running on port 3001');
});