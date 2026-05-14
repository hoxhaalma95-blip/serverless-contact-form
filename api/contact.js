 export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, message } = req.body;

  let spamScore = 0;

  if (!name || !email || !message) spamScore += 2;
  if (message.includes("http")) spamScore += 2;
  if (message.length < 10) spamScore += 1;

  if (spamScore >= 3) {
    return res.status(400).json({ error: "Spam detected 🚫" });
  }

  return res.status(200).json({
    message: "Message sent successfully ✅",
    spamScore
  });
}
