import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initial fetch from API
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        // Adding a few mock users to demonstrate "Size" difference
        const mockUsers = [
          { id: 101, name: "Alice Johnson", email: "alice@romaguera.biz", company: { name: "Romaguera-Crona", catchPhrase: "Expanding", bs: "Growth" } },
          { id: 102, name: "Bob Smith", email: "bob@romaguera.biz", company: { name: "Romaguera-Crona", catchPhrase: "Scaling", bs: "Optimization" } }
        ];
        setUsers([...data, ...mockUsers]);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching users:', err);
        setLoading(false);
      });
  }, []);

  const addUser = (newUser) => {
    // Generate a new ID (mocking backend)
    const userWithId = {
      ...newUser,
      id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1
    };
    setUsers([userWithId, ...users]);
  };

  return (
    <UserContext.Provider value={{ users, loading, addUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUsers = () => useContext(UserContext);
