import { useState } from 'react'
import creditSamadhaanLogo from './assets/credit-samadhaan-logo.avif'
import EMIResult from './components/EMIResult'
import LoanForm from './components/LoanForm'
import {
  calculateEMI,
  validateLoanInputs,
} from './utils/calculateEMI'
import './App.css'

function App() {
  const [loanAmount, setLoanAmount] = useState('2500000')
  const [interestRate, setInterestRate] = useState('8.5')
  const [loanTerm, setLoanTerm] = useState('20')
  const validationErrors = validateLoanInputs({
    loanAmount,
    interestRate,
    loanTerm,
  })
  const isValid = Object.keys(validationErrors).length === 0
  const result = isValid
    ? calculateEMI(Number(loanAmount), Number(interestRate), Number(loanTerm) * 12)
    : null

  return (
    <main className="app-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Credit Samadhaan home">
          <img className="brand-logo" src={creditSamadhaanLogo} alt="" />
        </a>
        <span className="header-note">Plan your next big step</span>
      </header>

      <section className="calculator-layout" aria-labelledby="page-title">
        <div className="intro">
          <span className="eyebrow">LOAN PLANNER</span>
          <h1 id="page-title">A clearer view of your loan.</h1>
          <p>
            Adjust your loan details and see what your monthly payments could
            look like.
          </p>
          <div className="intro-note">
            <span className="note-icon" aria-hidden="true">
              i
            </span>
            <span>Estimate your repayments before you make a decision.</span>
          </div>
        </div>

        <div className="calculator-card">
          <LoanForm
            loanAmount={loanAmount}
            interestRate={interestRate}
            loanTerm={loanTerm}
            validationErrors={validationErrors}
            onLoanAmountChange={setLoanAmount}
            onInterestRateChange={setInterestRate}
            onLoanTermChange={setLoanTerm}
          />
          <EMIResult
            loanAmount={Number(loanAmount)}
            result={result}
          />
        </div>
      </section>

      <footer className="page-footer">
        <span>Simple estimates. Smarter planning.</span>
        <span>Actual loan terms may vary by lender.</span>
      </footer>
    </main>
  )
}

export default App
