import React, { useState } from 'react';
import './Country.css';

const Country = ({country, handleVisitedCounties, handleVisitedFlag}) => {
    const [visited, setVisited] = useState(false);
//    console.log(country.population.population)
    console.log(handleVisitedCounties)

    const handleVisited = () => {
        setVisited(!visited);
        handleVisitedCounties(country);
    }


    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h3>Name: {country.name.common}</h3>
            <p>Population: {country.population.population}</p>
            <p>Area: {country.area.area} {country.area.area > 300000 ? "Big Country" : "Small Country"}</p>
            <button onClick={handleVisited}>
                {visited ? 'Visited' : 'Not Visited'}
            </button>
            <button onClick={()=>{handleVisitedFlag(country.flags.flags.png)}}>Add Visited Flag:</button>
        </div>
    );
};

export default Country;