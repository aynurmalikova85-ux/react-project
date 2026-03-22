import { useParams, Link } from "react-router-dom";

const CountryDetail = ({ allCountries }) => {
  const { cca3 } = useParams();
  const country = allCountries.find(c => c.cca3 === cca3);

  const getNameByCode = (code) => {
    const found = allCountries.find(c => c.cca3 === code);
    return found ? found.name.common : code;
  };

  if (!country) return <h2>Loading...</h2>;

  return (
    <div className="detail-view">
      <img src={country.flags.svg} alt="Flag" className="flag-img" />
      <h2 className="info-text"><strong>Official name:</strong> {country.name.official}</h2>
      <h3 className="info-text"><strong>Common name:</strong> {country.name.common}</h3>
      <p className="un-member">{country.unMember ? "A member of United Nations" : "Not a member of United Nations"}</p>
      <p className="info-text"><strong>Region:</strong> {country.region}</p>
      <p className="info-text"><strong>Subregion:</strong> {country.subregion}</p>
      <p className="info-text"><strong>Population:</strong> {country.population.toLocaleString()}</p>

      <a href={country.maps.googleMaps} target="_blank" rel="noreferrer">
        <img src="https://cdn-icons-png.flaticon.com/512/854/854878.png" alt="Map" className="map-icon" />
      </a>

      <div>
        <h4>Borders</h4>
        <div className="borders-container">
          {country.borders?.length > 0 ? (
            country.borders.map(border => (
              <Link key={border} to={`/country/${border}`} className="border-link">
                {getNameByCode(border)}
              </Link>
            ))
          ) : (
            <p>There are no borders</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CountryDetail;