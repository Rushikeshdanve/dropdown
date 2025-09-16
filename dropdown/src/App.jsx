import React, { useState } from 'react'

const App = () => {
  const countryData = {
    India: ["Mumbai", "Pune", "Delhi", "Bangalore"],
    USA: ["California", "Texas", "Florida", "Miami"],
    Canada: ["Ontario", "Quebec", "British Columbia"]
  }

  const [country, setCountry] = useState("")
  const [state, setState] = useState("")

  return (
    <div>
      {/* Country Dropdown */}
      <label>Country: </label>
      <select onChange={(e) => setCountry(e.target.value)}>
        <option value="">Select Country</option>
        {Object.keys(countryData).map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      {/* State Dropdown */}
      <label> State: </label>
      <select onChange={(e) => setState(e.target.value)}>
        <option value="">Select State</option>
        {country && countryData[country].map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>

      {/* Output */}
      {country && state && (
        <p>You selected country {country} and state {state}</p>
      )}
    </div>
  )
}

export default App
