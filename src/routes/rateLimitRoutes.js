const express = require("express");
const { handleRateLimitCheck, handleBucketStatus } = require("../controllers/rateLimitController");

const router = express.Router();

router.get("/check", handleRateLimitCheck);
router.get("/status", handleBucketStatus);

module.exports = router;