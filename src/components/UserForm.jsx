import React, { useState } from 'react';

/**
 * UserForm Component - Demonstrates form testing
 * Tests form input, validation, and submission
 */
function UserForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!formData.email.includes('@')) {
      newErrors.email = 'Invalid email format';
    }
    
    if (!formData.age) {
      newErrors.age = 'Age is required';
    } else if (formData.age < 18) {
      newErrors.age = 'Must be 18 or older';
    }
    
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      setErrors({});
      if (onSubmit) {
        onSubmit(formData);
      }
      // Reset form after submission
      setFormData({ name: '', email: '', age: '' });
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div data-testid="user-form-container">
      <h2>User Registration Form</h2>
      {submitted && (
        <div data-testid="success-message" style={{ color: 'green', marginBottom: '10px' }}>
          ✓ Form submitted successfully!
        </div>
      )}
      
      <form onSubmit={handleSubmit} data-testid="user-form">
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            data-testid="name-input"
          />
          {errors.name && (
            <span data-testid="name-error" style={{ color: 'red' }}>
              {errors.name}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            id="email"
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            data-testid="email-input"
          />
          {errors.email && (
            <span data-testid="email-error" style={{ color: 'red' }}>
              {errors.email}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="age">Age:</label>
          <input
            id="age"
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            placeholder="Enter your age"
            data-testid="age-input"
          />
          {errors.age && (
            <span data-testid="age-error" style={{ color: 'red' }}>
              {errors.age}
            </span>
          )}
        </div>

        <button type="submit" data-testid="submit-button">
          Submit
        </button>
      </form>
    </div>
  );
}

export default UserForm;
