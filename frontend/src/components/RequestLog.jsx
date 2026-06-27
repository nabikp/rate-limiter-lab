function RequestLog({ logs }) {
    return (
      <section className="card">
        <h2>Recent Requests</h2>
  
        {logs.length === 0 && (
          <p>No requests yet.</p>
        )}
  
        {logs.map((log) => (
          <div
            key={log.id}
            className={
              log.allowed
                ? "allowed"
                : "blocked"
            }
          >
            {log.allowed ? "🟢" : "🔴"} {log.message}
          </div>
        ))}
      </section>
    );
  }
  
  export default RequestLog;