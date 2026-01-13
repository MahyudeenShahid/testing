import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import TodoList from '../components/TodoList';

/**
 * TODO LIST COMPONENT TESTS
 * 
 * These tests demonstrate:
 * - List rendering
 * - Dynamic content
 * - Conditional rendering
 * - Complex user interactions
 * - Data manipulation
 */

describe('TodoList Component', () => {
  
  // Test 1: Component renders with empty state
  it('should render empty state message initially', () => {
    render(<TodoList />);
    
    expect(screen.getByTestId('todo-list-container')).toBeInTheDocument();
    expect(screen.getByTestId('empty-message')).toBeInTheDocument();
    expect(screen.getByText(/no todos yet/i)).toBeInTheDocument();
  });

  // Test 2: Input field and button are present
  it('should have input field and add button', () => {
    render(<TodoList />);
    
    expect(screen.getByTestId('todo-input')).toBeInTheDocument();
    expect(screen.getByTestId('add-todo-button')).toBeInTheDocument();
  });

  // Test 3: Add single todo
  it('should add a todo when add button is clicked', async () => {
    render(<TodoList />);
    const user = userEvent.setup();
    
    const input = screen.getByTestId('todo-input');
    const addButton = screen.getByTestId('add-todo-button');
    
    await user.type(input, 'Buy groceries');
    await user.click(addButton);
    
    // Empty message should be gone
    expect(screen.queryByTestId('empty-message')).not.toBeInTheDocument();
    
    // Todo should be in the list
    expect(screen.getByText('Buy groceries')).toBeInTheDocument();
  });

  // Test 4: Input is cleared after adding todo
  it('should clear input field after adding todo', async () => {
    render(<TodoList />);
    const user = userEvent.setup();
    
    const input = screen.getByTestId('todo-input');
    
    await user.type(input, 'Learn React');
    await user.click(screen.getByTestId('add-todo-button'));
    
    // Input should be cleared
    expect(input).toHaveValue('');
  });

  // Test 5: Add multiple todos
  it('should add multiple todos to the list', async () => {
    render(<TodoList />);
    const user = userEvent.setup();
    
    const input = screen.getByTestId('todo-input');
    const addButton = screen.getByTestId('add-todo-button');
    
    const todos = ['Buy groceries', 'Learn React', 'Exercise'];
    
    for (const todo of todos) {
      await user.type(input, todo);
      await user.click(addButton);
    }
    
    // All todos should be in the document
    todos.forEach(todo => {
      expect(screen.getByText(todo)).toBeInTheDocument();
    });
  });

  // Test 6: Todos count is displayed
  it('should display correct todo count', async () => {
    render(<TodoList />);
    const user = userEvent.setup();
    
    const input = screen.getByTestId('todo-input');
    const addButton = screen.getByTestId('add-todo-button');
    
    await user.type(input, 'Todo 1');
    await user.click(addButton);
    await user.type(input, 'Todo 2');
    await user.click(addButton);
    
    expect(screen.getByTestId('todo-stats')).toHaveTextContent('0 of 2 completed');
  });

  // Test 7: Toggle todo completion
  it('should mark todo as completed when checkbox is clicked', async () => {
    render(<TodoList />);
    const user = userEvent.setup();
    
    const input = screen.getByTestId('todo-input');
    await user.type(input, 'Test todo');
    await user.click(screen.getByTestId('add-todo-button'));
    
    // Get the checkbox for the todo
    const checkbox = screen.getByRole('checkbox', { name: /test todo/i });
    
    // Initially unchecked
    expect(checkbox).not.toBeChecked();
    
    // Click to complete
    await user.click(checkbox);
    expect(checkbox).toBeChecked();
    
    // Check stats updated
    expect(screen.getByTestId('todo-stats')).toHaveTextContent('1 of 1 completed');
  });

  // Test 8: Completed todos show visual indication
  it('should apply strikethrough style to completed todos', async () => {
    render(<TodoList />);
    const user = userEvent.setup();
    
    const input = screen.getByTestId('todo-input');
    await user.type(input, 'Complete this');
    await user.click(screen.getByTestId('add-todo-button'));
    
    const todoText = screen.getByText('Complete this');
    const liElement = todoText.closest('li');
    
    // Check initial style
    expect(liElement).toHaveStyle('text-decoration: none');
    
    // Click checkbox
    const checkbox = screen.getByRole('checkbox', { name: /complete this/i });
    await user.click(checkbox);
    
    // Check completed style
    expect(liElement).toHaveStyle('text-decoration: line-through');
  });

  // Test 9: Delete todo
  it('should delete todo when delete button is clicked', async () => {
    render(<TodoList />);
    const user = userEvent.setup();
    
    const input = screen.getByTestId('todo-input');
    await user.type(input, 'Delete me');
    await user.click(screen.getByTestId('add-todo-button'));
    
    expect(screen.getByText('Delete me')).toBeInTheDocument();
    
    const deleteButton = screen.getByRole('button', { name: /delete delete me/i });
    await user.click(deleteButton);
    
    // Todo should be removed
    expect(screen.queryByText('Delete me')).not.toBeInTheDocument();
  });

  // Test 10: Delete removes item from list
  it('should return to empty state when all todos are deleted', async () => {
    render(<TodoList />);
    const user = userEvent.setup();
    
    const input = screen.getByTestId('todo-input');
    await user.type(input, 'Only todo');
    await user.click(screen.getByTestId('add-todo-button'));
    
    const deleteButton = screen.getByRole('button', { name: /delete only todo/i });
    await user.click(deleteButton);
    
    // Empty message should reappear
    expect(screen.getByTestId('empty-message')).toBeInTheDocument();
  });

  // Test 11: Add todo using Enter key
  it('should add todo when Enter key is pressed', async () => {
    render(<TodoList />);
    const user = userEvent.setup();
    
    const input = screen.getByTestId('todo-input');
    
    await user.type(input, 'Enter key test{Enter}');
    
    expect(screen.getByText('Enter key test')).toBeInTheDocument();
    expect(input).toHaveValue(''); // Input should be cleared
  });

  // Test 12: Cannot add empty todo
  it('should not add todo with only whitespace', async () => {
    render(<TodoList />);
    const user = userEvent.setup();
    
    const input = screen.getByTestId('todo-input');
    const addButton = screen.getByTestId('add-todo-button');
    
    await user.type(input, '   ');
    await user.click(addButton);
    
    // Empty message should still be visible
    expect(screen.getByTestId('empty-message')).toBeInTheDocument();
  });

  // Test 13: Complex workflow
  it('should handle complex workflow with multiple operations', async () => {
    render(<TodoList />);
    const user = userEvent.setup();
    
    const input = screen.getByTestId('todo-input');
    
    // Add 3 todos
    await user.type(input, 'Todo 1');
    await user.click(screen.getByTestId('add-todo-button'));
    await user.type(input, 'Todo 2');
    await user.click(screen.getByTestId('add-todo-button'));
    await user.type(input, 'Todo 3');
    await user.click(screen.getByTestId('add-todo-button'));
    
    // Check stats
    expect(screen.getByTestId('todo-stats')).toHaveTextContent('0 of 3 completed');
    
    // Complete first and third
    const checkboxes = screen.getAllByRole('checkbox');
    await user.click(checkboxes[0]);
    await user.click(checkboxes[2]);
    
    // Check stats updated
    expect(screen.getByTestId('todo-stats')).toHaveTextContent('2 of 3 completed');
    
    // Delete second todo
    const deleteButtons = screen.getAllByRole('button', { name: /delete/i });
    await user.click(deleteButtons[1]); // Second delete button
    
    // Should have 2 todos left
    expect(screen.getByTestId('todo-stats')).toHaveTextContent('2 of 2 completed');
  });

});
