import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const API_URL = '';

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await fetch(`${API_URL}/api/users`);
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      console.error('Error fetching users:', err);
    }
  };

  const addUser = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/api/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email }),
      });
      const data = await response.json();
      setUsers([...users, data]);
      setName('');
      setEmail('');
      setStatus('User added successfully!');
    } catch (err) {
      setStatus('Error adding user');
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🚀 Microservices Platform</h1>
        <p>DevOps Portfolio Project</p>
      </header>

      <main className="App-main">
        <section className="form-section">
          <h2>Add User</h2>
          <form onSubmit={addUser}>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Add User</button>
          </form>
          {status && <p className="status">{status}</p>}
        </section>

        <section className="users-section">
          <h2>Users List</h2>
          {users.length === 0 ? (
            <p>No users yet. Add one above!</p>
          ) : (
            <ul>
              {users.map((user) => (
                <li key={user.id}>
                  <strong>{user.name}</strong> — {user.email}
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
