const express = require("express");

const app = express();
const PORT = 3000;

const bucket = {
  capacity: 5,
  tokens: 5,
  refillRate: 1,
  lastRefillTime: Date.now()
};

function refillBucket() {
  const now = Date.now();
  const secondsPassed = (now - bucket.lastRefillTime) / 1000;

  const tokensToAdd = secondsPassed * bucket.refillRate;

  bucket.tokens = Math.min(bucket.capacity, bucket.tokens + tokensToAdd);
  bucket.lastRefillTime = now;
}

app.get("/check", (req, res) => {
  refillBucket();

  if (bucket.tokens >= 1) {
    bucket.tokens -= 1;

    return res.status(200).json({
      allowed: true,
      message: "Request allowed",
      tokensLeft: bucket.tokens
    });
  }

  return res.status(429).json({
    allowed: false,
    message: "Rate limit exceeded",
    tokensLeft: bucket.tokens
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});