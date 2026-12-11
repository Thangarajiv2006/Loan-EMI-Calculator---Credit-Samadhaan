# Loan EMI Calculator

A responsive, client-side loan calculator for Credit Samadhaan. Enter a loan
amount, annual interest rate, and loan term to estimate the monthly EMI, total
interest, and total amount payable.

The calculator runs entirely in the browser. Its figures are estimates only;
they are not a loan offer and do not include lender fees or other charges.

## Features

- Calculates EMI using the standard reducing-balance formula.
- Displays the estimated monthly payment, total interest, and total repayment
  in Indian rupees.
- Groups the editable loan amount using Indian digit grouping as you type
  (for example, `500000` displays as `5,00,000`).
- Keeps loan amount editing responsive to insertion, deletion, and pasting.
- Shows field-specific validation messages and hides the calculation while
  inputs are invalid.
- Handles 0% interest without dividing by zero.
- Adapts the layout for smaller screens.
- Starts with example values: ₹25,00,000 principal, 8.5% annual interest, and
  a 20-year term.

## Calculation

The monthly EMI uses the standard reducing-balance formula:

```text
EMI = P * R * (1 + R)^N / ((1 + R)^N - 1)
```

Where:

- `P` is the principal loan amount.
- `R` is the monthly interest rate, calculated as `annual rate / 12 / 100`.
- `N` is the number of monthly installments, calculated as
  `loan term in years * 12`.

When the annual interest rate is 0%, the EMI is calculated separately:

```text
EMI = P / N
```

The total repayment is `EMI * N`; total interest is total repayment minus the
principal. Displayed currency amounts are rounded to the nearest rupee.

## Input validation

| Input | Requirement |
| --- | --- |
| Loan amount | Must be greater than zero; entered as whole rupees. |
| Interest rate | Must be zero or greater. |
| Loan term | Must be greater than zero and is entered in years. |
| Empty or invalid values | Show an inline message and prevent a result from being calculated. |

## Getting started

### Prerequisites

- Node.js and npm.

### Install dependencies

```sh
npm ci
```

### Start the development server

```sh
npm run dev
```

Open the local URL printed by Vite in your browser.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with hot module replacement. |
| `npm run build` | Type-check the project and create a production build in `dist/`. |
| `npm run preview` | Serve the production build locally; run `npm run build` first. |
| `npm run lint` | Run ESLint across the project. |

## Project structure

```text
.
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── credit-samadhaan-logo.avif
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── EMIResult.tsx
│   │   ├── InputField.tsx
│   │   └── LoanForm.tsx
│   ├── utils/
│   │   └── calculateEMI.ts
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

`hero.png`, `react.svg`, `vite.svg`, and the public icon assets are retained
from the original Vite starter. The calculator currently uses the
Credit Samadhaan logo from `src/assets/credit-samadhaan-logo.avif`.

## How the code is organized

- `src/App.tsx` holds the current input values, validates them, and only
  calculates an EMI when all inputs are valid.
- `src/components/LoanForm.tsx` composes the controlled loan inputs.
- `src/components/InputField.tsx` renders the inputs and formats the loan
  amount using Indian digit grouping while preserving normal text editing.
- `src/components/EMIResult.tsx` presents the monthly EMI and repayment
  breakdown using the `en-IN` locale and INR currency formatting.
- `src/utils/calculateEMI.ts` contains the input validation and EMI calculation
  logic.
- `src/main.tsx` mounts the React application; `src/index.css` and
  `src/App.css` provide the global and application styles.

## Technology

- React 19 and TypeScript
- Vite 8
- ESLint with TypeScript and React Hooks rules
- React Compiler enabled through the Vite React/Babel plugin configuration
