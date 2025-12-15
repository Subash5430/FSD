function TemperatureInput({ celsius, setCelsius }) {
  return (
    <div>
      <h3>Enter Temperature (°C)</h3>

      <input
        type="number"
        value={celsius}
        onChange={(e) => setCelsius(e.target.value)}
      />
    </div>
  );
}

export default TemperatureInput;
