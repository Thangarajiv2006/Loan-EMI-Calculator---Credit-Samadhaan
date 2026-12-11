import type { EMIBreakdown } from '../utils/calculateEMI'

type EMIResultProps = {
  loanAmount: number
  result: EMIBreakdown | null
}

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

function EMIResult({ loanAmount, result }: EMIResultProps) {
  return (
    <section className="result-panel" aria-live="polite">
      <div className="result-heading">
        <div>
          <span className="section-kicker">YOUR ESTIMATE</span>
          <h2>Monthly payment</h2>
        </div>
        <span className="result-icon" aria-hidden="true">
          ₹
        </span>
      </div>

      {result ? (
        <>
          <p className="monthly-payment">
            {currencyFormatter.format(result.monthlyPayment)}
            <span> / month</span>
          </p>
          <div className="result-divider" />
          <dl className="result-breakdown">
            <div>
              <dt>Principal amount</dt>
              <dd>{currencyFormatter.format(loanAmount)}</dd>
            </div>
            <div>
              <dt>Total interest</dt>
              <dd>{currencyFormatter.format(result.totalInterest)}</dd>
            </div>
            <div className="total-row">
              <dt>Total amount payable</dt>
              <dd>{currencyFormatter.format(result.totalPayment)}</dd>
            </div>
          </dl>
        </>
      ) : (
        <p className="invalid-message">
          Complete the fields above with valid values to see your estimate.
        </p>
      )}
      <p className="result-disclaimer">
        This estimate is for illustration only and does not include fees or
        other charges.
      </p>
    </section>
  )
}

export default EMIResult
