import React from 'react';

function Student({ student }) {
  return (
    <div className="student">
      <h2 className="student-name">{student.name}</h2>
      <p><strong>Major:</strong> {student.major}</p>
      <p><strong>Year:</strong> {student.year}</p>
    </div>
  );
}

export default Student;