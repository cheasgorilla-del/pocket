import express from "express";
import fetch from "node-fetch";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/verify", async (req, res) => {
  try {
    const apiKey = process.env.POCKET_API_KEY; // збережи ключ у Railway Variables
    const response = await fetch("https://api.pocketpartners.example/referrals", {
      headers: { Authorization: `Bearer ${apiKey}` }
    });
    const data = await response.json();

    // Просте правило перевірки
    const verified = data.referrals.map(r => ({
      id: r.id,
      email: r.email,
      turnover: r.turnover,
      status: r.email_verified && r.turnover >= 50 ? "qualified" : "pending"
    }));

    res.json({ verified });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Verification failed" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});