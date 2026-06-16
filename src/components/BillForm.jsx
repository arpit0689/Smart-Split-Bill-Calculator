import React from 'react'

export default function BillForm({billAmount,setBillAmount,tax,setTax,tip,setTip,currency}){
  return (
    <div>
      <div className="label">Bill Details</div>
      <div className="form-row">
        <input type="number" placeholder={`Total (${currency})`} value={billAmount} onChange={e=>setBillAmount(e.target.value)} />
        <input type="number" placeholder="Tax %" value={tax} onChange={e=>setTax(e.target.value)} />
        <input type="number" placeholder="Tip %" value={tip} onChange={e=>setTip(e.target.value)} />
      </div>
    </div>
  )
}
