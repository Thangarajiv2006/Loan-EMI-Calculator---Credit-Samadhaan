export type EMIBreakdown = {
  monthlyPayment: number
  totalPayment: number
  totalInterest: number
}

export type LoanInputValues = {
  loanAmount: string
  interestRate: string
  loanTerm: string
}

export type LoanValidationErrors = Partial<
  Record<keyof LoanInputValues, string>
>

export function validateLoanInputs(
  values: LoanInputValues,
): LoanValidationErrors {
  const errors: LoanValidationErrors = {}
  const amount = Number(values.loanAmount)
  const rate = Number(values.interestRate)
  const term = Number(values.loanTerm)

  if (values.loanAmount.trim() === '') {
    errors.loanAmount = 'Enter a loan amount.'
  } else if (!Number.isFinite(amount)) {
    errors.loanAmount = 'Enter a valid loan amount.'
  } else if (amount <= 0) {
    errors.loanAmount = 'Loan amount must be greater than zero.'
  }

  if (values.interestRate.trim() === '') {
    errors.interestRate = 'Enter an interest rate.'
  } else if (!Number.isFinite(rate)) {
    errors.interestRate = 'Enter a valid interest rate.'
  } else if (rate < 0) {
    errors.interestRate = 'Interest rate cannot be negative.'
  }

  if (values.loanTerm.trim() === '') {
    errors.loanTerm = 'Enter a loan term.'
  } else if (!Number.isFinite(term) || !Number.isFinite(term * 12)) {
    errors.loanTerm = 'Enter a valid loan term.'
  } else if (term <= 0) {
    errors.loanTerm = 'Loan term must be greater than zero.'
  }

  return errors
}

export function calculateEMI(
  principal: number,
  annualInterestRate: number,
  tenureMonths: number,
): EMIBreakdown | null {
  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(annualInterestRate) ||
    !Number.isFinite(tenureMonths) ||
    principal <= 0 ||
    annualInterestRate < 0 ||
    tenureMonths <= 0
  ) {
    return null
  }

  const monthlyRate = annualInterestRate / 12 / 100
  const monthlyPayment =
    monthlyRate === 0
      ? principal / tenureMonths
      : (principal *
          monthlyRate *
          (1 + monthlyRate) ** tenureMonths) /
        ((1 + monthlyRate) ** tenureMonths - 1)
  const totalPayment = monthlyPayment * tenureMonths

  if (!Number.isFinite(monthlyPayment) || !Number.isFinite(totalPayment)) {
    return null
  }

  return {
    monthlyPayment,
    totalPayment,
    totalInterest: Math.max(0, totalPayment - principal),
  }
}
