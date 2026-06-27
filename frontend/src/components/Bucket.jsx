function Bucket({ bucket }) {
    if (!bucket) {
      return <p>Loading bucket...</p>;
    }
  
    const percentage = (bucket.tokensLeft / bucket.capacity) * 100;
  
    return (
      <section className="card">
        <h2>Token Bucket</h2>
  
        <div className="bucket-visual">
          <div
            className="bucket-fill"
            style={{ width: `${percentage}%` }}
          />
        </div>
  
        <p>
          {bucket.tokensLeft.toFixed(2)} / {bucket.capacity} tokens
        </p>
      </section>
    );
  }
  
  export default Bucket;