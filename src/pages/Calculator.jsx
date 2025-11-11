import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; // ตรวจสอบว่าได้ติดตั้งและนำเข้า Bootstrap

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [prevValue, setPrevValue] = useState(null);
  const [operator, setOperator] = useState(null);

  const handleButtonClick = (value) => {
    if (value === 'C') {
      setDisplay('0');
      setPrevValue(null);
      setOperator(null);
    } else if (['+', '-', '*', '/'].includes(value)) {
      setPrevValue(parseFloat(display));
      setOperator(value);
      setDisplay('0');
    } else if (value === '=') {
      if (prevValue !== null && operator) {
        const current = parseFloat(display);
        let result;
        switch (operator) {
          case '+': result = prevValue + current; break;
          case '-': result = prevValue - current; break;
          case '*': result = prevValue * current; break;
          case '/': result = prevValue / current || 0; break; // ป้องกันการหาร 0
          default: result = current;
        }
        setDisplay(result.toString());
        setPrevValue(null);
        setOperator(null);
      }
    } else {
      setDisplay(display === '0' ? value : display + value);
    }
  };

  return (
    <div className="calculator-container">
      <div className="calculator">
        <div className="screen bg-light text-end p-2 border rounded-top" style={{ minHeight: '60px', fontSize: '1.5rem' }}>
          {display}
        </div>
        <div className="buttons d-grid gap-1 p-2">
          <button className="btn btn-danger" onClick={() => handleButtonClick('C')}>C</button>
          <button className="btn btn-warning" onClick={() => handleButtonClick('/')}>/</button>
          <button className="btn btn-warning" onClick={() => handleButtonClick('*')}>*</button>
          <button className="btn btn-warning" onClick={() => handleButtonClick('-')}>-</button>
          <button className="btn btn-warning" onClick={() => handleButtonClick('+')}>+</button>
          <button className="btn btn-primary" onClick={() => handleButtonClick('7')}>7</button>
          <button className="btn btn-primary" onClick={() => handleButtonClick('8')}>8</button>
          <button className="btn btn-primary" onClick={() => handleButtonClick('9')}>9</button>
          <button className="btn btn-primary" onClick={() => handleButtonClick('4')}>4</button>
          <button className="btn btn-primary" onClick={() => handleButtonClick('5')}>5</button>
          <button className="btn btn-primary" onClick={() => handleButtonClick('6')}>6</button>
          <button className="btn btn-primary" onClick={() => handleButtonClick('1')}>1</button>
          <button className="btn btn-primary" onClick={() => handleButtonClick('2')}>2</button>
          <button className="btn btn-primary" onClick={() => handleButtonClick('3')}>3</button>
          <button className="btn btn-primary wide" onClick={() => handleButtonClick('0')}>0</button>
          <button className="btn btn-primary" onClick={() => handleButtonClick('.')}>.</button>
          <button className="btn btn-success" onClick={() => handleButtonClick('=')}>=</button>
        </div>
      </div>
    </div>
  );
};

export default Calculator;