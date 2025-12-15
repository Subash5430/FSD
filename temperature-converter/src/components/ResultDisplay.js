function ResultDisplay({ fahrenheit }) {
  return (
    <div>
      <h3>Temperature in Fahrenheit</h3>

      <p>
        {fahrenheit === ""
          ? "Enter a value"
          : `${fahrenheit} °F`}
      </p>
    </div>
  );
}

export default ResultDisplay;
