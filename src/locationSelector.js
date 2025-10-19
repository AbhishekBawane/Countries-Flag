import React, { useEffect, useState } from "react";

const LocationSelector = () => {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  // Fetch countries
  useEffect(() => {
    fetch("https://crio-location-selector.onrender.com/countries")
      .then((res) => res.json())
      .then((data) => {
        console.log("Countries fetched:", data);
        setCountries(Array.isArray(data) ? data : []);
      })
      .catch((err) => console.error("Error fetching countries:", err));
  }, []);

  // Fetch states when a country is selected
  useEffect(() => {
    if (!selectedCountry) return;

    const fetchStates = async () => {
      try {
        const res = await fetch(
          `https://crio-location-selector.onrender.com/country=${encodeURIComponent(
            selectedCountry
          )}/states`
        );
        const data = await res.json();
        console.log("States fetched:", data);
        setStates(Array.isArray(data) ? data : []);
        setCities([]);
        setSelectedState("");
        setSelectedCity("");
      } catch (err) {
        console.error("Error fetching states:", err);
      }
    };

    fetchStates();
  }, [selectedCountry]);

  // Fetch cities when a state is selected
  useEffect(() => {
    if (!selectedCountry || !selectedState) return;

    const fetchCities = async () => {
      try {
        const res = await fetch(
          `https://crio-location-selector.onrender.com/country=${encodeURIComponent(
            selectedCountry
          )}/state=${encodeURIComponent(selectedState)}/cities`
        );
        const data = await res.json();
        console.log("Cities fetched:", data);
        setCities(Array.isArray(data) ? data : []);
        setSelectedCity("");
      } catch (err) {
        console.error("Error fetching cities:", err);
      }
    };

    fetchCities();
  }, [selectedCountry, selectedState]);

  return (
    <div style={{ alignItems: "center", margin: "20px auto", fontFamily: "sans-serif" }}>
      <h1 style={{ textAlign: "center" }}>Select Location</h1>

      <div style={{ display: "flex", justifyContent: "space-around", gap: "10px" }}>
        {/* Country Dropdown */}
        <label>
          Select Country:
          <select
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
          >
            <option value="">--Select Country--</option>
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </label>

        {/* State Dropdown */}
        <label>
          Select State:
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            disabled={!selectedCountry}
          >
            <option value="">--Select State--</option>
            {states.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </label>

        {/* City Dropdown */}
        <label>
          Select City:
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            disabled={!selectedState}
          >
            <option value="">--Select City--</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </label>
      </div>

      {selectedCountry && selectedState && selectedCity && (
        <p style={{ marginTop: "20px", fontWeight: "bold", textAlign: "center" }}>
          You selected {selectedCity}, {selectedState}, {selectedCountry}
        </p>
      )}
    </div>
  );
};

export default LocationSelector;
