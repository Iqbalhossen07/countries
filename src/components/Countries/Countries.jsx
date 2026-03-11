import React, { use } from 'react'
import Country from '../Country/Country';

function Countries({ countriesPromise }) {
    const countiesData = use(countriesPromise);
    return (
      <div>
        {countiesData.map((country) => (
          <Country country={country} />
        ))}
      </div>
    );
}

export default Countries