import InputField from './InputField'
import type { LoanValidationErrors } from '../utils/calculateEMI'

type LoanFormProps = {
  loanAmount: string
  interestRate: string
  loanTerm: string
  validationErrors: LoanValidationErrors
  onLoanAmountChange: (value: string) => void
  onInterestRateChange: (value: string) => void
  onLoanTermChange: (value: string) => void
}

function LoanForm({
  loanAmount,
  interestRate,
  loanTerm,
  validationErrors,
  onLoanAmountChange,
  onInterestRateChange,
  onLoanTermChange,
}: LoanFormProps) {
  return (
    <section className="loan-form" aria-labelledby="loan-details-title">
      <div className="section-heading">
        <div>
          <span className="section-kicker">YOUR DETAILS</span>
          <h2 id="loan-details-title">Set up your loan</h2>
        </div>
        <span className="step-badge" aria-label="Step 1">
          01
        </span>
      </div>

      <div className="fields">
        <InputField
          id="loan-amount"
          label="Loan amount"
          value={loanAmount}
          prefix="₹"
          formatIndianCurrency
          error={validationErrors.loanAmount}
          onChange={onLoanAmountChange}
        />
        <InputField
          id="interest-rate"
          label="Interest rate"
          value={interestRate}
          step={0.05}
          suffix="% p.a."
          error={validationErrors.interestRate}
          onChange={onInterestRateChange}
        />
        <InputField
          id="loan-term"
          label="Loan term"
          value={loanTerm}
          suffix="years"
          error={validationErrors.loanTerm}
          onChange={onLoanTermChange}
        />
      </div>
    </section>
  )
}

export default LoanForm
