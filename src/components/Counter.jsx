import React, { useState } from 'react';

/**
 * Counter Component - A simple component to demonstrate React Testing
 * This component has a counter that can be incremented and decremented
 */
function Counter({ initialValue = 0 }) {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(initialValue);

  return (
    <div data-testid="counter-container">
      <h1>Counter App</h1>
      <p data-testid="count-display">
        Current Count: <span>{count}</span>
      </p>
      
      <div data-testid="button-group">
        <button 
          onClick={increment} 
          data-testid="increment-button"
          aria-label="Increment counter"
        >
          Increment
        </button>
        
        <button 
          onClick={decrement} 
          data-testid="decrement-button"
          aria-label="Decrement counter"
        >
          Decrement
        </button>
        
        <button 
          onClick={reset} 
          data-testid="reset-button"
          aria-label="Reset counter"
        >
          Reset
        </button>
      </div>

      {count > 10 && (
        <p data-testid="warning-message" style={{ color: 'red' }}>
          Count is getting high!
        </p>
      )}
    </div>
  );
}

export default Counter;
