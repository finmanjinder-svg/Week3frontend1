import Todo from './Todo';
import todosData from './todosData';
import './Todo.css';
function App() {
  return (
    <div className="App">
      <h1>Todo List</h1>
      <div className="todo-list">
        {todosData.map((todo) => (
          <Todo key={todo.id} todo={todo} />
        ))}
      </div>
    </div>
  );
}

export default App;