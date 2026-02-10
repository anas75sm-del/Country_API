import React from 'react'
import './Input.css'
import { useState, useEffect, useRef } from 'react';
let info = [];
import { countryInfo } from './countryInfo'

export default function () {
  const [countryy, setcountry] = useState();
  const [countryObj, setObj] = useState(null);
  const inputRef = useRef(null);
  console.log(countryObj);

  const handleClick = async () => {
    const searchTerm = inputRef.current.value;
    const data = await getCountry(searchTerm);
    if (data && data.length > 0) {
      setObj(data[0]);
      console.log("data:", data);
    } else {
      setObj(null); // Clear if not found
      alert("Country not found");
    }
  }


  return (
    <div>
      <label>Country Name : </label>
      <input ref={inputRef} type="text" id="country" placeholder='countryName' />
      <button onClick={handleClick} type="submit">Search</button>
      <div className="country-details">

        {countryObj && (
          <>
            <img src={countryObj != null ? `${countryObj.flags.png}` : null}></img>
            <p>CountryName : {countryObj.name.common}</p>
            <p>Population : {countryObj.population}</p>
            <p>Capital : {countryObj.capital ? countryObj.capital.join(', ') : 'No capitals'}</p>
            <a href={countryObj.maps.googleMaps}>GoogleMap Location</a>

            <h4>Border Countries</h4>
            <div className='borders'>

              {countryObj.borders?.map((border) => {
                console.log("h");
                return <div key={border} className="border" onClick={async () => {
                  const data = await getCountryByCode(border);
                  if (data && data.length > 0) {
                    setObj(data[0]);
                    console.log("data:", data);
                  } else {
                    setObj(null);
                    alert("Country not found");
                  }
                }}>{border}</div>
              })
              }
            </div>
          </>
        )}
      </div>
    </div>
  )
}



async function getCountry(countryy) {
  try {
    var response = await fetch(`https://restcountries.com/v3.1/name/${countryy}?fullText=true`,
      {
        method: "GET",
      })
    var data = await response.json();
    console.log(data);
    return data;
  }
  catch {
    throw new Error("Error in API call")
  }
  finally {
    console.log("API call completed");
  }

}


async function getCountryByCode(countryy) {
  try {
    var response = await fetch(`https://restcountries.com/v3.1/alpha/${countryy}`,
      {
        method: "GET",
      })
    var data = await response.json();
    console.log(data);
    return data;
  }
  catch {
    throw new Error("Error in API call")
  }
  finally {
    console.log("API call completed");
  }

}
