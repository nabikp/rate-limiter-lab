function Stats({ bucket }) {
    if (!bucket) {
      return null;
    }
  
    return (
      <section className="card">
        <h2>Bucket Statistics</h2>
  
        <div className="stats-grid">
          <div>
            <h3>Capacity</h3>
            <p>{bucket.capacity}</p>
          </div>
  
          <div>
            <h3>Current Tokens</h3>
            <p>{bucket.tokensLeft.toFixed(2)}</p>
          </div>
  
          <div>
            <h3>Refill Rate</h3>
            <p>{bucket.refillRate} token/sec</p>
          </div>
        </div>
      </section>
    );
  }
  
  export default Stats;