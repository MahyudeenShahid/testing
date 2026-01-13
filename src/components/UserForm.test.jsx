import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import UserForm from '../components/UserForm';

/**
 * USER FORM COMPONENT TESTS
 * 
 * These tests demonstrate:
 * - Form input handling
 * - Form validation
 * - Error messages
 * - Form submission
 * - Callback functions
 * - userEvent vs fireEvent
 */

describe('UserForm Component', () => {
  
  // Test 1: Form renders correctly
  it('should render the form with all input fields', () => {
    render(<UserForm />);
    
    expect(screen.getByTestId('user-form')).toBeInTheDocument();
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/age/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument();
  });

  // Test 2: Input fields are empty initially
  it('should have empty input fields on initial render', () => {
    render(<UserForm />);
    
    expect(screen.getByTestId('name-input')).toHaveValue('');
    expect(screen.getByTestId('email-input')).toHaveValue('');
    // Age input is a number type, so it might be empty string or null
    const ageInput = screen.getByTestId('age-input');
    expect(ageInput.value === '' || ageInput.value === null).toBe(true);
  });

  // Test 3: Form fields accept user input
  it('should update input values when user types', async () => {
    render(<UserForm />);
    const user = userEvent.setup();
    
    const nameInput = screen.getByTestId('name-input');
    const emailInput = screen.getByTestId('email-input');
    const ageInput = screen.getByTestId('age-input');
    
    await user.type(nameInput, 'John Doe');
    await user.type(emailInput, 'john@example.com');
    await user.type(ageInput, '25');
    
    expect(nameInput).toHaveValue('John Doe');
    expect(emailInput).toHaveValue('john@example.com');
    expect(ageInput.value).toBe('25');
  });

  // Test 4: Validation - empty name error
  it('should show error when name is empty and form is submitted', async () => {
    render(<UserForm />);
    const user = userEvent.setup();
    
    const submitButton = screen.getByTestId('submit-button');
    
    // Try to submit without entering name
    await user.click(submitButton);
    
    expect(screen.getByTestId('name-error')).toBeInTheDocument();
    expect(screen.getByText('Name is required')).toBeInTheDocument();
  });

  // Test 5: Validation - empty email error
  it('should show error when email is empty and form is submitted', async () => {
    render(<UserForm />);
    const user = userEvent.setup();
    
    const nameInput = screen.getByTestId('name-input');
    const submitButton = screen.getByTestId('submit-button');
    
    await user.type(nameInput, 'John Doe');
    await user.click(submitButton);
    
    expect(screen.getByTestId('email-error')).toBeInTheDocument();
    expect(screen.getByText('Email is required')).toBeInTheDocument();
  });

  // Test 6: Validation - invalid email format
  it('should show error for invalid email format', async () => {
    render(<UserForm />);
    const user = userEvent.setup();
    
    const nameInput = screen.getByTestId('name-input');
    const emailInput = screen.getByTestId('email-input');
    const submitButton = screen.getByTestId('submit-button');
    
    await user.type(nameInput, 'John Doe');
    await user.type(emailInput, 'invalid-email');
    await user.type(screen.getByTestId('age-input'), '25');
    await user.click(submitButton);
    
    expect(screen.getByTestId('email-error')).toBeInTheDocument();
    expect(screen.getByText('Invalid email format')).toBeInTheDocument();
  });

  // Test 7: Validation - empty age error
  it('should show error when age is empty and form is submitted', async () => {
    render(<UserForm />);
    const user = userEvent.setup();
    
    const nameInput = screen.getByTestId('name-input');
    const emailInput = screen.getByTestId('email-input');
    const submitButton = screen.getByTestId('submit-button');
    
    await user.type(nameInput, 'John Doe');
    await user.type(emailInput, 'john@example.com');
    await user.click(submitButton);
    
    expect(screen.getByTestId('age-error')).toBeInTheDocument();
    expect(screen.getByText('Age is required')).toBeInTheDocument();
  });

  // Test 8: Validation - age below minimum
  it('should show error when age is below 18', async () => {
    render(<UserForm />);
    const user = userEvent.setup();
    
    const nameInput = screen.getByTestId('name-input');
    const emailInput = screen.getByTestId('email-input');
    const ageInput = screen.getByTestId('age-input');
    const submitButton = screen.getByTestId('submit-button');
    
    await user.type(nameInput, 'John Doe');
    await user.type(emailInput, 'john@example.com');
    await user.type(ageInput, '16');
    await user.click(submitButton);
    
    expect(screen.getByTestId('age-error')).toBeInTheDocument();
    expect(screen.getByText('Must be 18 or older')).toBeInTheDocument();
  });

  // Test 9: Successful form submission with valid data
  it('should submit form successfully with valid data', async () => {
    const mockOnSubmit = vi.fn();
    render(<UserForm onSubmit={mockOnSubmit} />);
    const user = userEvent.setup();
    
    const nameInput = screen.getByTestId('name-input');
    const emailInput = screen.getByTestId('email-input');
    const ageInput = screen.getByTestId('age-input');
    const submitButton = screen.getByTestId('submit-button');
    
    await user.type(nameInput, 'John Doe');
    await user.type(emailInput, 'john@example.com');
    await user.type(ageInput, '25');
    await user.click(submitButton);
    
    // Check if callback was called with correct data
    expect(mockOnSubmit).toHaveBeenCalledWith({
      name: 'John Doe',
      email: 'john@example.com',
      age: '25'
    });
  });

  // Test 10: Success message appears after successful submission
  it('should show success message after valid submission', async () => {
    render(<UserForm />);
    const user = userEvent.setup();
    
    const nameInput = screen.getByTestId('name-input');
    const emailInput = screen.getByTestId('email-input');
    const ageInput = screen.getByTestId('age-input');
    const submitButton = screen.getByTestId('submit-button');
    
    await user.type(nameInput, 'Jane Doe');
    await user.type(emailInput, 'jane@example.com');
    await user.type(ageInput, '30');
    await user.click(submitButton);
    
    expect(screen.getByTestId('success-message')).toBeInTheDocument();
    expect(screen.getByText(/form submitted successfully/i)).toBeInTheDocument();
  });

  // Test 11: Form is cleared after successful submission
  it('should clear form fields after successful submission', async () => {
    render(<UserForm />);
    const user = userEvent.setup();
    
    const nameInput = screen.getByTestId('name-input');
    const emailInput = screen.getByTestId('email-input');
    const ageInput = screen.getByTestId('age-input');
    const submitButton = screen.getByTestId('submit-button');
    
    await user.type(nameInput, 'John Doe');
    await user.type(emailInput, 'john@example.com');
    await user.type(ageInput, '25');
    await user.click(submitButton);
    
    // Fields should be empty after submission
    expect(nameInput).toHaveValue('');
    expect(emailInput).toHaveValue('');
    // For number input, check if it's empty
    expect(ageInput.value === '').toBe(true);
  });

  // Test 12: Multiple validation errors appear together
  it('should show multiple errors when multiple fields are invalid', async () => {
    render(<UserForm />);
    const user = userEvent.setup();
    
    const emailInput = screen.getByTestId('email-input');
    const submitButton = screen.getByTestId('submit-button');
    
    await user.type(emailInput, 'invalid-email');
    await user.click(submitButton);
    
    // Should have errors for name, email (format), and age
    expect(screen.getByTestId('name-error')).toBeInTheDocument();
    expect(screen.getByText('Invalid email format')).toBeInTheDocument();
    expect(screen.getByTestId('age-error')).toBeInTheDocument();
  });

  // Test 13: Errors are cleared on successful submission
  it('should clear all errors after successful submission', async () => {
    render(<UserForm />);
    const user = userEvent.setup();
    
    const nameInput = screen.getByTestId('name-input');
    const submitButton = screen.getByTestId('submit-button');
    
    // First submission with empty form (will have errors)
    await user.click(submitButton);
    expect(screen.getByTestId('name-error')).toBeInTheDocument();
    
    // Fill form and submit successfully
    await user.type(nameInput, 'John Doe');
    await user.type(screen.getByTestId('email-input'), 'john@example.com');
    await user.type(screen.getByTestId('age-input'), '25');
    await user.click(submitButton);
    
    // Errors should be gone after successful submission
    expect(screen.queryByTestId('name-error')).not.toBeInTheDocument();
  });

});
