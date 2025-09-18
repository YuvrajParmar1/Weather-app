import { useState } from "react";

function Searchbar({ fetchWeather }) {
  const [city, setCity] = useState();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      fetchWeather(city);
      setCity("");
    }
  };

  return (
    <form className="flex" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="flex-1 p-2 border border-gray-300 rounded-l-lg outline-none border-r-0"
      />
      <button
        type="submit"
        className="p-2 bg-blue-600 border cursor-pointer hover:bg-blue-700 border-l-0 rounded-r-lg"
      >
        Search
      </button>
    </form>
  );
}

export default Searchbar;
