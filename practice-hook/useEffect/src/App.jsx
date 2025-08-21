import React, { useState, useEffect } from 'react';

const UserSearch = () => {
  const [query, setQuery] = useState('');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) {
      setUsers([]);
      return;
    }

    const controller = new AbortController(); // advanced part
    const signal = controller.signal;

    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`https://api.github.com/search/users?q=${query}`, {
          signal,
        });

        if (!response.ok) {
          throw new Error('Network response was not ok');
        }

        const data = await response.json();
        setUsers(data.items);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    const delayDebounce = setTimeout(() => {
      fetchUsers();
    }, 500); // debounce

    return () => {
      controller.abort(); // cleanup for API cancel
      clearTimeout(delayDebounce); // cleanup for debounce
    };
  }, [query]);

  return (
    <div className="p-4">
      <h1>GitHub User Search</h1>
      <input
        type="text"
        value={query}
        placeholder="Search user..."
        onChange={(e) => setQuery(e.target.value)}
      />
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <a href={user.html_url} target="_blank" rel="noreferrer">
              {user.login}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserSearch;
