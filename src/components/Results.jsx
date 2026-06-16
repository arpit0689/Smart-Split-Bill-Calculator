import React from 'react'

const currencySymbols = { USD: '$', EUR: '€', INR: '₹', GBP: '£' }

export default function Results({results,currency,participants,setResults}){
  if(!results) return (
    <div className="card">
      <div className="label">Results</div>
      <div style={{color:'#6b7280'}}>No results yet. Click Calculate.</div>
    </div>
  )

  const copy = async ()=>{
    const lines = []
    lines.push(`Final Total: ${currencySymbols[currency]||''}${results.finalTotal.toFixed(2)}`)
    for(const p of results.computed){
      lines.push(`${p.name||'Participant'}: ${currencySymbols[currency]||''}${p.amount.toFixed(2)}`)
    }
    const text = lines.join('\n')
    await navigator.clipboard.writeText(text)
    alert('Results copied to clipboard')
  }

  const exportText = ()=>{
    const lines = []
    lines.push(`Smart Split Bill Results`)
    lines.push(`Final Total: ${currencySymbols[currency]||''}${results.finalTotal.toFixed(2)}`)
    for(const p of results.computed) lines.push(`${p.name||'Participant'}: ${currencySymbols[currency]||''}${p.amount.toFixed(2)}`)
    const blob = new Blob([lines.join('\n')],{type:'text/plain'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'split-results.txt'; a.click(); URL.revokeObjectURL(url)
  }

  return (
    <div className="card results">
      <div className="label">Results</div>
      <div style={{fontWeight:700,marginBottom:8}}>Final Total: {currencySymbols[currency]||''}{results.finalTotal.toFixed(2)}</div>
      {results.computed.map((p,idx)=> (
        <div className="result-item" key={idx}>
          <div>{p.name||'Participant'}</div>
          <div>{currencySymbols[currency]||''}{parseFloat(p.amount).toFixed(2)}</div>
        </div>
      ))}

      <div style={{display:'flex',gap:8,marginTop:12}}>
        <button className="btn" onClick={copy}>Copy Results</button>
        <button className="btn" onClick={exportText}>Export Text</button>
        <button className="btn" onClick={()=>window.print()}>Export PDF</button>
      </div>
    </div>
  )
}
