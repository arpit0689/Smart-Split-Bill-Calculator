import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import BillForm from './components/BillForm'
import ParticipantList from './components/ParticipantList'
import SplitMode from './components/SplitMode'
import Results from './components/Results'

export default function App() {
  const [billAmount, setBillAmount] = useState('')
  const [tax, setTax] = useState('')
  const [tip, setTip] = useState('')
  const [participants, setParticipants] = useState([])
  const [splitMode, setSplitMode] = useState('equal')
  const [currency, setCurrency] = useState('USD')
  const [results, setResults] = useState(null)
  const [message, setMessage] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem('ssb_participants')
    if (saved) setParticipants(JSON.parse(saved))
    const savedCurrency = localStorage.getItem('ssb_currency')
    if (savedCurrency) setCurrency(savedCurrency)
  }, [])

  useEffect(() => {
    localStorage.setItem('ssb_participants', JSON.stringify(participants))
  }, [participants])

  useEffect(() => {
    localStorage.setItem('ssb_currency', currency)
  }, [currency])

  const addParticipant = (p) => setParticipants((s) => [...s, p])
  const updateParticipant = (id, updates) =>
    setParticipants((s) => s.map((p) => (p.id === id ? { ...p, ...updates } : p)))
  const removeParticipant = (id) => setParticipants((s) => s.filter((p) => p.id !== id))

  const calculate = () => {
    setMessage(null)
    const bill = parseFloat(billAmount)
    const t = parseFloat(tax) || 0
    const tp = parseFloat(tip) || 0
    if (isNaN(bill) || bill <= 0) {
      setMessage('Enter a valid bill amount greater than 0')
      return
    }
    if (participants.length === 0) {
      setMessage('Add at least one participant')
      return
    }
    const taxAmount = (t / 100) * bill
    const tipAmount = (tp / 100) * bill
    const finalTotal = parseFloat((bill + taxAmount + tipAmount).toFixed(2))

    if (splitMode === 'equal') {
      const per = parseFloat((finalTotal / participants.length).toFixed(2))
      const computed = participants.map((p) => ({ ...p, amount: per }))
      setResults({ finalTotal, computed })
      setMessage('Calculation complete')
      return
    }

    // custom mode: participants must provide customAmount or customPercent
    let computed = []
    let totalAssigned = 0
    for (const p of participants) {
      if (p.customAmount !== undefined && p.customAmount !== '') {
        const a = parseFloat(p.customAmount)
        if (isNaN(a) || a < 0) {
          setMessage(`Invalid custom amount for ${p.name || 'participant'}`)
          return
        }
        computed.push({ ...p, amount: parseFloat(a.toFixed(2)) })
        totalAssigned += a
        continue
      }
      if (p.customPercent !== undefined && p.customPercent !== '') {
        const pc = parseFloat(p.customPercent)
        if (isNaN(pc) || pc < 0) {
          setMessage(`Invalid custom percent for ${p.name || 'participant'}`)
          return
        }
        const amt = (pc / 100) * finalTotal
        computed.push({ ...p, amount: parseFloat(amt.toFixed(2)) })
        totalAssigned += amt
        continue
      }
      // default to zero if nothing provided
      computed.push({ ...p, amount: 0 })
    }

    // allow small rounding differences
    if (Math.abs(totalAssigned - finalTotal) > 0.5) {
      setMessage('Custom totals do not match final total. Adjust amounts or percents.')
      return
    }

    // If totals sum up slightly off due to rounding, adjust last participant
    const roundedSum = computed.reduce((s, c) => s + c.amount, 0)
    const diff = parseFloat((finalTotal - roundedSum).toFixed(2))
    if (Math.abs(diff) > 0) {
      computed[computed.length - 1].amount = parseFloat(
        (computed[computed.length - 1].amount + diff).toFixed(2)
      )
    }

    setResults({ finalTotal, computed })
    setMessage('Calculation complete')
  }

  const clearResults = () => {
    setResults(null)
    setMessage(null)
  }

  return (
    <div className="app-root">
      <Header
        darkToggle={() => document.body.classList.toggle('dark')}
        currency={currency}
        setCurrency={setCurrency}
      />
      <main className="container">
        <div className="card">
          <BillForm
            billAmount={billAmount}
            setBillAmount={setBillAmount}
            tax={tax}
            setTax={setTax}
            tip={tip}
            setTip={setTip}
            currency={currency}
          />
          <SplitMode splitMode={splitMode} setSplitMode={setSplitMode} />
          <ParticipantList
            participants={participants}
            addParticipant={addParticipant}
            updateParticipant={updateParticipant}
            removeParticipant={removeParticipant}
            splitMode={splitMode}
          />
          <div className="actions">
            <button className="btn primary" onClick={calculate}>
              Calculate
            </button>
            <button className="btn" onClick={clearResults}>
              Clear
            </button>
          </div>
          {message && <div className="message">{message}</div>}
        </div>

        <Results
          results={results}
          currency={currency}
          participants={participants}
          setResults={setResults}
        />
      </main>
      <Footer />
    </div>
  )
}
