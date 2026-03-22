import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import Home from "./components/Home.jsx";
import CountryDetail from "./components/CountryDetail.jsx";
import Footer from "./components/Footer.jsx";
import "./App.css";


function Navigation({ countries, setFiltered }) {
  const navigate = useNavigate();
  const location = useLocation();
  const regions = ["Antarctic", "Americas", "Europe", "Africa", "Asia", "Oceania"];

  const handleFilter = (region) => {
    const result = countries.filter(c => c.region === region);
    setFiltered(result);
    
    if (location.pathname !== "/") {
      navigate("/");
    }
  };

  const handleReset = () => {
    setFiltered(countries);
    navigate("/");
  };

  return (
    <div className="filter-container">
      <button className="nav-btn" onClick={handleReset}>All countries</button>
      {regions.map(r => (
        <button key={r} className="nav-btn" onClick={() => handleFilter(r)}>
          {r}
        </button>
      ))}
    </div>
  );
}

function App() {
  const [countries, setCountries] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    axios.get("https://restcountries.com/v3.1/all?fields=name,flags,region,cca3,population,subregion,unMember,maps,borders")
      .then(res => {
        setCountries(res.data);
        setFiltered(res.data);
      })
      .catch(err => console.error("Məlumat yüklənərkən xəta:", err));
  }, []);

  return (
    <Router>
      <div className="app-container">
        <h1 className="main-title">Countries App</h1>
        
        
        <Navigation countries={countries} setFiltered={setFiltered} />

        <Routes>
          <Route path="/" element={<Home filtered={filtered} />} />
          <Route path="/country/:cca3" element={<CountryDetail allCountries={countries} />} />
        </Routes>
      </div> 


      <Footer />
    </Router>
  );
}

export default App;