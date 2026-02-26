import React, { use } from 'react';
import Country from '../Country/Country';

const Countries = ({ countriesPromise }) => {
    const countries = use(countriesPromise)
    const allCountries = countries.countries;

    return (
        <div>
            <h2>Total Country : {allCountries.length}</h2>
            {allCountries.map(countri => <Country key={countri.cca3.cca3} countri={countri}></Country>)}
        </div>
    );
};

export default Countries;