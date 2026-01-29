import React from 'react';

function Movie({ movie }) {
  return (
    <div className="movie">
      <h2 className="movie-title">{movie.title}</h2>
      <p><strong>Director:</strong> {movie.director}</p>
      <p><strong>Year:</strong> {movie.year}</p>
    </div>
  );
}

export default Movie;