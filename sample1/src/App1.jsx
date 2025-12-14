import { useState } from "react";
import './App.css'
function App() {
  const arr = ["Vijay", "STR", "Dhanush", "Surya", "Sivakarthikeyan"];
  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((prev) => (prev + 1) % arr.length);
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 < 0 ? arr.length - 1 : prev - 1));
  };

  return (
    <div>
      
      <h1>{arr[index]}</h1>

      <div>
        <button className="leo" onClick={prev}>Previous</button>
        <button className="leo1" onClick={next}>Next</button>
      </div>
      
    </div>
  );
}

export default App;