import { useLayoutEffect, useRef, type ChangeEvent } from 'react'

type InputFieldProps = {
  id: string
  label: string
  value: string
  min?: number
  step?: number
  prefix?: string
  suffix?: string
  formatIndianCurrency?: boolean
  error?: string
  onChange: (value: string) => void
}

function formatIndianNumber(value: string) {
  if (value === '') {
    return ''
  }

  const normalizedValue = value.replace(/^0+(?=\d)/, '')

  if (normalizedValue.length <= 3) {
    return normalizedValue
  }

  const ending = normalizedValue.slice(-3)
  const leading = normalizedValue
    .slice(0, -3)
    .replace(/\B(?=(\d{2})+(?!\d))/g, ',')

  return `${leading},${ending}`
}

function countDigits(value: string) {
  return value.replace(/\D/g, '').length
}

function positionAfterDigits(value: string, digitCount: number) {
  if (digitCount === 0) {
    return 0
  }

  let digitsSeen = 0

  for (let index = 0; index < value.length; index += 1) {
    if (/\d/.test(value[index])) {
      digitsSeen += 1
      if (digitsSeen === digitCount) {
        return index + 1
      }
    }
  }

  return value.length
}

function InputField({
  id,
  label,
  value,
  min,
  step = 1,
  prefix,
  suffix,
  formatIndianCurrency = false,
  error,
  onChange,
}: InputFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const pendingCaretPosition = useRef<number | null>(null)
  const displayedValue = formatIndianCurrency
    ? formatIndianNumber(value)
    : value

  useLayoutEffect(() => {
    if (pendingCaretPosition.current !== null) {
      inputRef.current?.setSelectionRange(
        pendingCaretPosition.current,
        pendingCaretPosition.current,
      )
      pendingCaretPosition.current = null
    }
  }, [value])

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value

    if (!formatIndianCurrency) {
      onChange(nextValue)
      return
    }

    const caretPosition = event.currentTarget.selectionStart ?? nextValue.length
    const digitsBeforeCaret = countDigits(nextValue.slice(0, caretPosition))
    const digits = nextValue.replace(/\D/g, '').replace(/^0+(?=\d)/, '')
    pendingCaretPosition.current = positionAfterDigits(
      formatIndianNumber(digits),
      digitsBeforeCaret,
    )
    onChange(digits)
  }

  return (
    <div className="input-field">
      <label htmlFor={id}>{label}</label>
      <div className={`input-control${error ? ' input-control-invalid' : ''}`}>
        {prefix && <span className="input-affix">{prefix}</span>}
        <input
          ref={inputRef}
          id={id}
          type={formatIndianCurrency ? 'text' : 'number'}
          inputMode={formatIndianCurrency ? 'numeric' : 'decimal'}
          value={displayedValue}
          min={formatIndianCurrency ? undefined : min}
          step={formatIndianCurrency ? undefined : step}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={handleChange}
        />
        {suffix && <span className="input-affix">{suffix}</span>}
      </div>
      {error && (
        <p className="input-error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export default InputField
