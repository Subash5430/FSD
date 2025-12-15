import React, { useState } from "react";

function App() {
  const [number, setNumber] = useState(0);

  // Single click event
  const generateRandomNumber = () => {
    const random = Math.floor(Math.random() * 100) + 1;
    setNumber(random);
  };

  // Double click event
  const resetNumber = () => {
    setNumber(0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>React Event Handling</h1>

      <h2>Number: {number}</h2>

      <button
        onClick={generateRandomNumber}
        onDoubleClick={resetNumber}
        style={{ padding: "10px 20px", fontSize: "16px" }}
      >
        Generate Random Number
      </button>

      <p>👉 Single Click: Generate number</p>
      <p>👉 Double Click: Reset to 0</p>
    </div>
  );
}

export default App;
