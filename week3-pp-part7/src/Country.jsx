import React from 'react';

function Country({ country }) {
  return (
    <div className="country">
      <h2 className="country-name">{country.name}</h2>
      <p><strong>Capital:</strong> {country.capital}</p>
      <p><strong>Population:</strong> {country.population}</p>
    </div>
  );
}

export default Country;