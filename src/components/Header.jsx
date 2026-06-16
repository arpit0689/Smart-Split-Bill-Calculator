import React from 'react'

export default function Header({ darkToggle, currency, setCurrency }) {
  return (
    <header className="header">
      <div className="brand">
        Smart Split Bill Calculator
      </div>
      <div style={{display:'flex',gap:8,alignItems:'center'}}>
        <select value={currency} onChange={(e)=>setCurrency(e.target.value)}>
          <option value="USD">USD ($)</option>
          <option value="EUR">EUR (€)</option>
          <option value="INR">INR (₹)</option>
          <option value="GBP">GBP (£)</option>
        </select>
        <button className="btn" onClick={darkToggle}>Toggle Dark</button>
      </div>
    </header>
  )
}
