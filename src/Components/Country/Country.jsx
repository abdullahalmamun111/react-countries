import React, { useState } from 'react';
import './Country.css'
const Country = ({countri}) => {

    const [visited, setVisited] = useState(false)

    const handleVisited = () => {
        // 1st Way
        // if(visited){
        //     setVisited(false)
        // }
        // else{
        //     setVisited(true)
        // }
        // 2nd way
        // setVisited(visited? false:true)
        // 3rd way
        setVisited(!visited)
    }
    
    return (
        <div className={`country ${visited && 'countryVisited'}`}>
            <img src={countri.flags.flags.png} alt={countri.flags.flags.alt} />
            <h2>Country Name :{countri.name.common}</h2>
            <h3>Official Name :{countri.name.official}</h3>
            <p>Population : {countri.population.population}</p>
            <p>Population : {countri.area.area}<br></br> {countri.area.area > 300000 ? 'Big Country':'Small Country'}</p>
            <button onClick={handleVisited}>{visited? 'Visited':'Not Visited'}</button>
        </div>
    );
};

export default Country;