import React from 'react';

function User({ user }) {
  return (
    <div className="user">
      <h2 className="user-name">{user.name}</h2>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Role:</strong> {user.role}</p>
    </div>
  );
}

export default User;