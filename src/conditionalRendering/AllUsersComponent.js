import React, { useState } from 'react';
import { initialUsers } from './users';
import SingleUserComponent from './SingleUserComponent';

const AllUsersComponent = () => {
  const [users, setUsers] = useState([]);

  // Handles adding all users from the data store
  const handleAddAll = () => setUsers(initialUsers);

  // Handles clearing the entire list
  const handleDeleteAll = () => setUsers([]);

  // Handles deleting a single user by ID
  const deleteSingleUser = (id) => {
    setUsers(users.filter(user => user.id !== id));
  };

  return (
    <div style={{ padding: '20px',textAlign:'center' }}>
      {/* 1 & 3: Toggle Button Logic */}
      {users.length === 0 ? (
        <button onClick={handleAddAll} style={{color:'green'}}>Add All Users</button>
      ) : (
        <button onClick={handleDeleteAll}style={{color:'red'}}>Delete All Users</button>
      )}

      {/* 2: Conditional rendering using short-circuiting */}
      {users.length > 0 && (
        <table border="1" style={{ marginTop: '20px', width: '100%', textAlign: 'left',color:'purple' }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <SingleUserComponent 
                key={user.id} 
                user={user} 
                onDelete={() => deleteSingleUser(user.id)} 
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AllUsersComponent;
