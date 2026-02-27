import React, { use } from 'react';
import Country from '../Country/Country';
import './Country.css'
const Countries = ({ countriesPromise }) => {
    const countries = use(countriesPromise)
    const allCountries = countries.countries;

    return (
        <div className='mainContainer'>
            <h2>Total Country : {allCountries.length}</h2>
            <div className='countryContainer'>
                {allCountries.map(countri => <Country key={countri.cca3.cca3} countri={countri}></Country>)}
            </div>
        </div>
    );
};

export default Countries;