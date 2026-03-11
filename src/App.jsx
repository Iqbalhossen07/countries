import React, { Suspense } from 'react'
import './App.css'
import Countries from './components/Countries/Countries'

const countriesData = () => {
 return fetch(
    "https://restcountries.com/v3.1/all?fields=name,flags,capital,population,region")
  .then(res=>res.json())
}


function App() {
  const countriesPromise = countriesData();
  return (
    <Suspense fallback={<p>waiting for message...</p>}>
      <Countries countriesPromise={countriesPromise} />
    </Suspense>
  );
}

export default App