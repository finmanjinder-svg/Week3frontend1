import Job from './Job';
import jobsData from './jobsData';
import './Job.css';
function App() {
  return (
    <div className="App">
      <h1>Job Listings</h1>
      <div className="job-list">
        {jobsData.map((job) => (
          <Job key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
}

export default App;