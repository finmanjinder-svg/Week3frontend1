import React from 'react';

function Job({ job }) {
  return (
    <div className="job">
      <h2 className="job-title">{job.title}</h2>
      <p><strong>Company:</strong> {job.company}</p>
      <p><strong>Location:</strong> {job.location}</p>
    </div>
  );
}

export default Job;