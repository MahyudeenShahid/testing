import React, { useState } from 'react';

/**
 * TodoList Component - Demonstrates list rendering and item manipulation
 */
function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  const addTodo = () => {
    if (input.trim()) {
      setTodos([
        ...todos,
        { id: Date.now(), text: input, completed: false }
      ]);
      setInput('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  const completedCount = todos.filter(todo => todo.completed).length;

  return (
    <div data-testid="todo-list-container">
      <h2>My Todo List</h2>
      
      <div data-testid="input-group">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Add a new todo..."
          data-testid="todo-input"
          aria-label="New todo input"
        />
        <button onClick={addTodo} data-testid="add-todo-button">
          Add Todo
        </button>
      </div>

      {todos.length === 0 ? (
        <p data-testid="empty-message">No todos yet. Add one to get started!</p>
      ) : (
        <>
          <p data-testid="todo-stats">
            {completedCount} of {todos.length} completed
          </p>
          <ul data-testid="todo-list">
            {todos.map(todo => (
              <li 
                key={todo.id} 
                data-testid={`todo-item-${todo.id}`}
                style={{ 
                  textDecoration: todo.completed ? 'line-through' : 'none',
                  opacity: todo.completed ? 0.6 : 1
                }}
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  data-testid={`todo-checkbox-${todo.id}`}
                  aria-label={`Toggle ${todo.text}`}
                />
                <span>{todo.text}</span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  data-testid={`delete-button-${todo.id}`}
                  aria-label={`Delete ${todo.text}`}
                  style={{ marginLeft: '10px', color: 'red' }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default TodoList;
