const express = require("express");
const rateLimitRoutes = require("./routes/rateLimitRoutes");

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Rate Limiter Lab API is running"
  });
});

app.use("/", rateLimitRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});