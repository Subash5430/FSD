import React, { useState } from "react";
import TemperatureInput from "./components/TemperatureInput";
import ResultDisplay from "./components/ResultDisplay";

function App() {
  // 🔼 State is lifted to parent
  const [celsius, setCelsius] = useState("");

  // Convert Celsius to Fahrenheit
  const fahrenheit =
    celsius === "" ? "" : (celsius * 9) / 5 + 32;

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Temperature Converter</h1>

      <TemperatureInput
        celsius={celsius}
        setCelsius={setCelsius}
      />

      <ResultDisplay fahrenheit={fahrenheit} />
    </div>
  );
}

export default App;
