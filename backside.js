import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

app.post("/chat", async (req, res) => {
  const userMsg = req.body.message;

  // Example OpenAI proxy
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: userMsg }]
    })
  });

  const data = await response.json();
  const reply = data.choices?.[0]?.message?.content || "I couldn’t get a response.";

  res.json({ reply });
});

app.listen(3000, () => console.log("✅ Chatbot server running on port 3000"));
