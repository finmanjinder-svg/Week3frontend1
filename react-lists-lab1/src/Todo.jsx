import React from 'react';

function Todo({ todo }) {
  return (
    <div className="todo">
      <h2 className="todo-task">{todo.task}</h2>
      <p><strong>Completed:</strong> {todo.completed}</p>
    </div>
  );
}

export default Todo;