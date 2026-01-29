import User from './User';
import usersData from './usersData';
import './User.css';
function App() {
  return (
    <div className="App">
      <h1>User List</h1>
      <div className="user-list">
        {usersData.map((user) => (
          <User key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}

export default App;