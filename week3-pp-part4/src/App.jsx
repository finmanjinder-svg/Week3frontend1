import Movie from './Movie';
import moviesData from './moviesData';
import './Movie.css';
function App() {
  return (
    <div className="App">
      <h1>Movie List</h1>
      <div className="movie-list">
        {moviesData.map((movie) => (
          <Movie key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default App;