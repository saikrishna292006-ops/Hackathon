const express = require("express");
const cors = require("cors");

const { processVoiceIntent } = require("./main.cjs");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Voice Order API Running");
});

app.post("/voice-intent", async (req, res) => {
  try {
    const { transcript, conversation_history, menu_items } = req.body;

    const result = await processVoiceIntent(
      transcript,
      conversation_history,
      menu_items
    );

    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      intent: "error",
      confidence: 0,
      response_text: "Sorry, I could not process that request."
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});