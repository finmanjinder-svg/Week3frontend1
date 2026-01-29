import Country from './Country';
import countriesData from './countriesData';
import './Country.css';
function App() {
  return (
    <div className="App">
      <h1>Country List</h1>
      <div className="country-list">
        {countriesData.map((country) => (
          <Country key={country.id} country={country} />
        ))}
      </div>
    </div>
  );
}

export default App;