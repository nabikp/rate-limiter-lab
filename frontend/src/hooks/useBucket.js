import { useEffect, useState } from "react";
import { getBucketStatus, sendRateLimitRequest } from "../services/api";

export function useBucket() {
  const [bucket, setBucket] = useState(null);
  const [logs, setLogs] = useState([]);

  async function refreshBucket() {
    const status = await getBucketStatus();
    setBucket(status);
  }

  async function sendRequest() {
    const response = await sendRateLimitRequest();

    setLogs((previousLogs) => [
      {
        id: Date.now(),
        allowed: response.data.allowed,
        status: response.status,
        message: response.data.message
      },
      ...previousLogs.slice(0, 9)
    ]);

    await refreshBucket();
  }

  useEffect(() => {
    refreshBucket();

    const intervalId = setInterval(refreshBucket, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return {
    bucket,
    logs,
    sendRequest
  };
}
