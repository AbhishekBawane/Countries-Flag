import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch("https://xcountries-backend.labs.crio.do/all");
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        setCountries(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  if (loading) {
    return <h2 className="loading">Loading...</h2>;
  }

  return ( 
    <div className="container">
      {countries.map((country) => (
        <div className="card" key={country.name}>
          <img
            src={country.flag}
            alt={`Flag of ${country.name}`}
            className="flag"
          />
          <p className="country-name">{country.name}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
