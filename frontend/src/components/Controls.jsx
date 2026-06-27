function Controls({ sendRequest }) {
    return (
      <section className="card">
        <h2>Controls</h2>
  
        <button onClick={sendRequest}>
          Send Request
        </button>
      </section>
    );
  }
  
  export default Controls;