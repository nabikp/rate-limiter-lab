const rateLimitConfig = require("../config/rateLimitConfig");

const bucket = {
  capacity: rateLimitConfig.capacity,
  tokens: rateLimitConfig.capacity,
  refillRate: rateLimitConfig.refillRate,
  lastRefillTime: Date.now()
};

function refillBucket() {
  const now = Date.now();
  const secondsPassed = (now - bucket.lastRefillTime) / 1000;

  const tokensToAdd = secondsPassed * bucket.refillRate;

  bucket.tokens = Math.min(bucket.capacity, bucket.tokens + tokensToAdd);
  bucket.lastRefillTime = now;
}

function checkRateLimit() {
    refillBucket();
  
    if (bucket.tokens >= 1) {
      bucket.tokens -= 1;
  
      return {
        allowed: true,
        tokensLeft: bucket.tokens,
        capacity: bucket.capacity,
        retryAfter: 0
      };
    }
  
    //no. of missing token
    const tokensNeeded = 1 - bucket.tokens;
  
    // Seconds until one token becomes available
    const retryAfter = Math.ceil(tokensNeeded / bucket.refillRate);
  
    return {
      allowed: false,
      tokensLeft: bucket.tokens,
      capacity: bucket.capacity,
      retryAfter
    };
  }

function getBucketStatus() {
    refillBucket();
  
    return {
      capacity: bucket.capacity,
      refillRate: bucket.refillRate,
      tokensLeft: bucket.tokens
    };
  }

module.exports = {
  checkRateLimit,
  getBucketStatus
};