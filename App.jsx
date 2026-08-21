import { useState } from "react";
import "./App.css";

function App() {
  const [destination, setDestination] = useState("");

  const handleSearch = () => {
    if (!destination) {
      alert("Please enter a destination");
      return;
    }

    alert(`Searching hotels in ${destination}`);
  };

  return (
    <div className="app">

      <nav className="navbar">
        <h2>Booking.com</h2>

        <div className="nav-links">
          <span>Stays</span>
          <span>Flights</span>
          <span>Car rentals</span>
          <span>Attractions</span>
          <span>Register</span>
          <button>Sign in</button>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>Find your next stay</h1>
          <p>Search hotels, apartments and more.</p>

          <div className="search-box">

            <input
              type="text"
              placeholder="Where are you going?"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />

            <input
              type="date"
            />

            <input
              type="date"
            />

            <select>
              <option>2 adults</option>
              <option>1 adult</option>
              <option>3 adults</option>
              <option>4 adults</option>
            </select>

            <button onClick={handleSearch}>
              Search
            </button>

          </div>
        </div>
      </section>

      <section className="destinations">

        <h2>Popular destinations</h2>

        <div className="cards">

          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da"
               src="https://cf.bstatic.com/xdata/images/hotel/max1024x768/31211348.jpg?k=c469403df80f10e33120c7be42b61d458746716a4e04c62ad4b9afc1c22edc98&o"
              alt="India"
            />
            <h3>India</h3>
            <p>Explore amazing hotels</p>
          </div>

          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34"
              alt="Paris"
            />
            <h3>Paris</h3>
            <p>Romantic stays</p>
          </div>

          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad"
              alt="London"
            />
            <h3>London</h3>
            <p>Discover London</p>
          </div>

          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1540959733332-eab4deabeeaf"
              alt="Tokyo"
            />
            <h3>Tokyo</h3>
            <p>Experience Japan</p>
          </div>

        </div>

      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Booking Clone | React + Vite</p>
      </footer>

    </div>
  );
}

export default App;
