import React from 'react';

const Country = ({countri}) => {
    
    return (
        <div>
            <img src={countri.flags.flags.png} alt={countri.flags.flags.alt} />
            <h2>Country Name :{countri.name.common}</h2>
            <h3>Official Name :{countri.name.official}</h3>
            <p>Population : {countri.population.population}</p>
        </div>
    );
};

export default Country;