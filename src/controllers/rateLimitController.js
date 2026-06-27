const {
    checkRateLimit,
    getBucketStatus
  } = require("../services/tokenBucketService");

  function handleBucketStatus(req, res) {
    const status = getBucketStatus();
  
    return res.status(200).json({
      message: "Current bucket status",
      ...status
    });
  }


function handleRateLimitCheck(req, res) {
  const result = checkRateLimit();

  res.setHeader("X-RateLimit-Limit", result.capacity);
  res.setHeader("X-RateLimit-Remaining", Math.floor(result.tokensLeft));
  res.setHeader(
    "X-RateLimit-Reset",
    Math.floor(Date.now() / 1000) + result.retryAfter
  );

  if (result.allowed) {
    return res.status(200).json({
      allowed: true,
      message: "Request allowed",
      tokensLeft: result.tokensLeft
    });
  }

  res.setHeader("Retry-After", result.retryAfter);
  
  return res.status(429).json({
    allowed: false,
    error: "RATE_LIMIT_EXCEEDED",
    message: "Too many requests. Please wait before trying again.",
    tokensLeft: result.tokensLeft
  });
}

module.exports = {
    handleRateLimitCheck,
    handleBucketStatus
  };