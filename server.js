const express = require("express");
const app = express();

app.use(express.json({ limit: "10mb" }));
app.use(express.static("public"));

app.post("/submit", (req, res) => {
  const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress;
  console.log({
    ip,
    ...req.body
  });
  res.sendStatus(200);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
