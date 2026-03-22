import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const CountUp = ({ endValue }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const duration = 1000;
    const increment = endValue / (duration / 5);
    const timer = setInterval(() => {
      start += increment;
      if (start >= endValue) {
        setCount(endValue);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 10);
    return () => clearInterval(timer);
  }, [endValue]);
  return <span>{count.toLocaleString()}</span>;
};

const Home = ({ filtered }) => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' }}>
      {filtered.map(c => (
        <Link key={c.cca3} to={`/country/${c.cca3}`} style={{ textDecoration: 'none', color: 'black' }}>
          <div className="country-card-home">
            <img src={c.flags.svg} alt="flag" />
            <h4>{c.name.common}</h4>
            <p>Population: <CountUp endValue={c.population} /></p>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Home;