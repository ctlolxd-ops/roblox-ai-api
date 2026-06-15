const express = require("express");
const app = express();

app.get("/build", (req, res) => {
  res.json({
    parts: [
      { x: 0, y: 5, z: 0 },
      { x: 10, y: 5, z: 0 }
    ]
  });
});

const PORT = process.env.PORT || 10000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("Server running on port " + PORT);
});
