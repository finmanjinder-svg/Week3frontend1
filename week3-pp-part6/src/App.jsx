import Student from './Student';
import studentsData from './studentsData';
import './Student.css';
function App() {
  return (
    <div className="App">
      <h1>Student List</h1>
      <div className="student-list">
        {studentsData.map((student) => (
          <Student key={student.id} student={student} />
        ))}
      </div>
    </div>
  );
}

export default App;