import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Counter from '../components/Counter';

/**
 * COUNTER COMPONENT TESTS
 * 
 * These tests demonstrate:
 * - Basic rendering
 * - User interactions (clicks)
 * - State changes
 * - Conditional rendering
 */

describe('Counter Component', () => {
  
  // Test 1: Component renders correctly
  it('should render the counter component with initial value', () => {
    render(<Counter initialValue={0} />);
    

    // Check if the component is rendered
    expect(screen.getByTestId('counter-container')).toBeInTheDocument();
    
    // Check if the heading is present
    expect(screen.getByRole('heading', { name: /counter app/i })).toBeInTheDocument();
    
    // Check if the initial count is displayed
    expect(screen.getByText(/current count:/i)).toBeInTheDocument();
  });

  // Test 2: Initial value is displayed correctly
  it('should display the initial value passed as prop', () => {
    render(<Counter initialValue={5} />);
    
    const countDisplay = screen.getByTestId('count-display');
    expect(countDisplay).toHaveTextContent('5');
  });

  // Test 3: Increment button works
  it('should increment the counter when increment button is clicked', () => {
    render(<Counter initialValue={0} />);
    
    const incrementButton = screen.getByTestId('increment-button');
    const countDisplay = screen.getByTestId('count-display');
    
    // Initial value should be 0
    expect(countDisplay).toHaveTextContent('0');
    
    // Click increment button
    fireEvent.click(incrementButton);
    
    // Value should be 1
    expect(countDisplay).toHaveTextContent('1');
    
    // Click again
    fireEvent.click(incrementButton);
    
    // Value should be 2
    expect(countDisplay).toHaveTextContent('2');
  });

  // Test 4: Decrement button works
  it('should decrement the counter when decrement button is clicked', () => {
    render(<Counter initialValue={5} />);
    
    const decrementButton = screen.getByTestId('decrement-button');
    const countDisplay = screen.getByTestId('count-display');
    
    expect(countDisplay).toHaveTextContent('5');
    
    fireEvent.click(decrementButton);
    expect(countDisplay).toHaveTextContent('4');
    
    fireEvent.click(decrementButton);
    expect(countDisplay).toHaveTextContent('3');
  });

  // Test 5: Reset button works
  it('should reset counter to initial value when reset button is clicked', () => {
    render(<Counter initialValue={10} />);
    
    const incrementButton = screen.getByTestId('increment-button');
    const resetButton = screen.getByTestId('reset-button');
    const countDisplay = screen.getByTestId('count-display');
    
    // Increment multiple times
    fireEvent.click(incrementButton);
    fireEvent.click(incrementButton);
    fireEvent.click(incrementButton);
    
    expect(countDisplay).toHaveTextContent('13');
    
    // Click reset
    fireEvent.click(resetButton);
    
    // Should be back to initial value
    expect(countDisplay).toHaveTextContent('10');
  });

  // Test 6: All buttons are present with correct labels
  it('should have all control buttons with correct aria labels', () => {
    render(<Counter />);
    
    expect(screen.getByLabelText('Increment counter')).toBeInTheDocument();
    expect(screen.getByLabelText('Decrement counter')).toBeInTheDocument();
    expect(screen.getByLabelText('Reset counter')).toBeInTheDocument();
  });

  // Test 7: Warning message appears when count > 10
  it('should show warning message when count exceeds 10', () => {
    render(<Counter initialValue={0} />);
    
    const incrementButton = screen.getByTestId('increment-button');
    
    // Initially, warning should not be visible
    expect(screen.queryByTestId('warning-message')).not.toBeInTheDocument();
    
    // Click increment 11 times
    for (let i = 0; i < 11; i++) {
      fireEvent.click(incrementButton);
    }
    
    // Now warning should be visible
    expect(screen.getByTestId('warning-message')).toBeInTheDocument();
    expect(screen.getByText(/count is getting high!/i)).toBeInTheDocument();
  });

  // Test 8: Warning message disappears when count goes back to ≤ 10
  it('should hide warning message when count returns to 10 or below', () => {
    render(<Counter initialValue={0} />);
    
    const incrementButton = screen.getByTestId('increment-button');
    const decrementButton = screen.getByTestId('decrement-button');
    
    // Increment to 11
    for (let i = 0; i < 11; i++) {
      fireEvent.click(incrementButton);
    }
    
    expect(screen.getByTestId('warning-message')).toBeInTheDocument();
    
    // Decrement back to 10
    fireEvent.click(decrementButton);
    
    // Warning should be gone
    expect(screen.queryByTestId('warning-message')).not.toBeInTheDocument();
  });

  // Test 9: Multiple consecutive operations
  it('should handle multiple operations in sequence', () => {
    render(<Counter initialValue={5} />);
    
    const incrementButton = screen.getByTestId('increment-button');
    const decrementButton = screen.getByTestId('decrement-button');
    const countDisplay = screen.getByTestId('count-display');
    
    fireEvent.click(incrementButton); // 6
    fireEvent.click(incrementButton); // 7
    fireEvent.click(decrementButton); // 6
    fireEvent.click(incrementButton); // 7
    fireEvent.click(incrementButton); // 8
    fireEvent.click(incrementButton); // 9
    
    expect(countDisplay).toHaveTextContent('9');
  });

});
