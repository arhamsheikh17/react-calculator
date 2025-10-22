// src/App.jsx

import { useState } from 'react';
import './App.css'; // Import the styles

function App() {
  // 'display' holds the string shown on the calculator screen
  const [display, setDisplay] = useState('0');

  // Handles number and operator clicks
  const handleClick = (value) => {
    if (display === '0' && value !== '.') {
      setDisplay(value); // Replace '0' with the new value
    } else if (display === 'Error') {
      setDisplay(value); // Start fresh after an error
    } else {
      setDisplay(display + value); // Append the value
    }
  };

  // Handles the '=' button
  const handleCalculate = () => {
    try {
      // **WARNING:** eval() is used here for simplicity.
      // It is a security risk in production apps.
      // For a school project, it's the most direct way to get a result.
      const result = eval(display);
      setDisplay(String(result));
    } catch (error) {
      // If the expression is invalid (e.g., "5++5")
      setDisplay('Error');
    }
  };

  // Handles the 'AC' (All Clear) button
  const handleClear = () => {
    setDisplay('0');
  };

  // Handles the 'C' (Clear last entry) button
  const handleBackspace = () => {
    if (display.length === 1 || display === 'Error') {
      setDisplay('0');
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  return (
    <div className="calculator">
      <div className="display">{display}</div>

      <div className="buttons">
        {/* Row 1 */}
        <button onClick={handleClear} className="button btn-function">AC</button>
        <button onClick={handleBackspace} className="button btn-function">C</button>
        <button onClick={() => handleClick('%')} className="button btn-operator">%</button>
        <button onClick={() => handleClick('/')} className="button btn-operator">/</button>

        {/* Row 2 */}
        <button onClick={() => handleClick('7')} className="button">7</button>
        <button onClick={() => handleClick('8')} className="button">8</button>
        <button onClick={() => handleClick('9')} className="button">9</button>
        <button onClick={() => handleClick('*')} className="button btn-operator">*</button>

        {/* Row 3 */}
        <button onClick={() => handleClick('4')} className="button">4</button>
        <button onClick={() => handleClick('5')} className="button">5</button>
        <button onClick={() => handleClick('6')} className="button">6</button>
        <button onClick={() => handleClick('-')} className="button btn-operator">-</button>

        {/* Row 4 */}
        <button onClick={() => handleClick('1')} className="button">1</button>
        <button onClick={() => handleClick('2')} className="button">2</button>
        <button onClick={() => handleClick('3')} className="button">3</button>
        <button onClick={() => handleClick('+')} className="button btn-operator">+</button>

        {/* Row 5 */}
        <button onClick={() => handleClick('0')} className="button btn-zero">0</button>
        <button onClick={() => handleClick('.')} className="button">.</button>
        <button onClick={handleCalculate} className="button btn-operator">=</button>
      </div>
    </div>
  );
}

export default App;