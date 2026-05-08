import { useState } from "react";
import "./App.css";

function App() {
  const [weight, setWeight] = useState(0);
  const [height, setHeight] = useState(0);
  const [bmi, setBmi] = useState("");
  const [message, setMessage] = useState("");

  const calBmi = (e) => {
    e.preventDefault();

    if (weight <= 0 || height <= 0) {
      alert("Enter valid height and weight");
      return;
    }

    const bmii = (weight / (height * height)) * 703;
    setBmi(bmii.toFixed(1));

    if (bmii < 18.5) {
      setMessage("You are underweight");
    } else if (bmii >= 18.5 && bmii < 25) {
      setMessage("You have a healthy weight");
    } else {
      setMessage("You are overweight");
    }
  };

  const reload = () => {
    window.location.reload();
  };

  return (
    <div className="container">
      <form onSubmit={calBmi}>
        <div>
          <label>Weight (lbs)</label>
          <input
            type="number"
            placeholder="Enter your weight"
            value={weight}
            onChange={(e) => setWeight(Number(e.target.value))}
          />
        </div>

        <div>
          <label>Height (in)</label>
          <input
            type="number"
            placeholder="Enter your height"
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
          />
        </div>

        <div>
          <button className="btn" type="submit">Submit</button>
          <button className="btn btn-outline" type="button" onClick={reload}>Reload</button>
        </div>

        <div className="center">
          <h3>Your BMI is: {bmi}</h3>
          <p>{message}</p>
        </div>
      </form>
    </div>
  );
}

export default App;
