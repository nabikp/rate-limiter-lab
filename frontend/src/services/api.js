const API_BASE_URL = "http://localhost:3000";

export async function getBucketStatus() {
  const response = await fetch(`${API_BASE_URL}/status`);
  return response.json();
}

export async function sendRateLimitRequest() {
  const response = await fetch(`${API_BASE_URL}/check`);
  const data = await response.json();

  return {
    status: response.status,
    headers: {
      limit: response.headers.get("X-RateLimit-Limit"),
      remaining: response.headers.get("X-RateLimit-Remaining"),
      reset: response.headers.get("X-RateLimit-Reset"),
      retryAfter: response.headers.get("Retry-After")
    },
    data
  };
}