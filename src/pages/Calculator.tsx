import React, { useState } from 'react';

export const Calculator: React.FC = () => {
  const [display, setDisplay] = useState('');

  const handleClick = (value: string) => {
    if (value === 'C') {
      setDisplay('');
    } else if (value === '=') {
      try {
        // eslint-disable-next-line no-eval
        setDisplay(String(eval(display) || ''));
      } catch {
        setDisplay('Error');
      }
    } else {
      setDisplay(display + value);
    }
  };

  const buttons = [
    'C', '/', '*', '-',
    '7', '8', '9', '+',
    '4', '5', '6', '=',
    '1', '2', '3', '0'
  ];

  return (
    <div className="page calculator-page">
      <div className="calculator">
        <input type="text" id="calc-display" value={display} readOnly />
        <div className="calc-keys">
          {buttons.map((btn) => (
            <button
              key={btn}
              className={`calc-btn ${['/', '*', '-', '+', 'C'].includes(btn) ? 'operator' : ''}`}
              onClick={() => handleClick(btn)}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
