import React, { useState, useEffect } from "react";

function App() {
  // useState Hook
  const [count, setCount] = useState(0);

  // useEffect Hook
  useEffect(() => {
    console.log("Counter updated:", count);
  }, [count]); // runs whenever count changes

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>React Hooks Demo</h1>

      <h2>Counter: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}

export default App;
