// src/App.js
import React, { useState, useEffect } from 'react';
function App() {
  // 1. Lazy-initialize from localStorage (so on first render we grab saved todos)
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');
  // 2. Persist to localStorage whenever `todos` changes
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);
  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setTodos([...todos, trimmed]);
    setInput('');
  };
  const handleDelete = (idx) => {
    setTodos(todos.filter((_, i) => i !== idx));
  };
  return (
    <div style={{ maxWidth: 400, margin: '2rem auto', textAlign: 'center' }}>
      <h1>My Todo List</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Enter a new todo"
          style={{ padding: '0.5rem', width: '70%' }}
        />
        <button type="submit" style={{ padding: '0.5rem', marginLeft: '0.5rem' }}>
          Add
        </button>
      </form>
      <ul style={{ listStyle: 'unordered', padding: 0, marginTop: '1rem' }}>
        {todos.map((todo, i) => (
          <li key={i} style={{ marginBottom: '0.5rem' }}>
            {todo}
            <button onClick={() => handleDelete(i)} style={{ marginLeft: '1rem' }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App;
