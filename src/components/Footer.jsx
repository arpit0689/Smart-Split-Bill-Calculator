import React from 'react'

export default function Footer(){
  return (
    <footer className="footer">
      <div>Full Name: Arpit Pandey — Email: pandeyarpit1707@gmail.com</div>
      <div style={{marginTop:8}}>
        <button className="btn" onClick={()=>window.open('https://digitalheroesco.com','_blank')}>
          Built for Digital Heroes
        </button>
      </div>
    </footer>
  )
}
