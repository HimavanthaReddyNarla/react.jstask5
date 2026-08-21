import { useState } from 'react'
import './App.css'

const initialForm = {
  firstName: '', lastName: '', email: '', mobile: '', password: '',
  confirmPassword: '', dateOfBirth: '', gender: '', address: '', city: '', postalCode: '',
}

function validate(form) {
  const nextErrors = {}
  const namePattern = /^[A-Za-z ]+$/
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const mobilePattern = /^\d{10}$/
  const postalPattern = /^\d{5,6}$/

  if (!form.firstName.trim()) nextErrors.firstName = 'First name is required.'
  else if (form.firstName.trim().length < 2 || !namePattern.test(form.firstName)) nextErrors.firstName = 'Use at least 2 letters.'
  if (!form.lastName.trim()) nextErrors.lastName = 'Last name is required.'
  else if (form.lastName.trim().length < 2 || !namePattern.test(form.lastName)) nextErrors.lastName = 'Use at least 2 letters.'
  if (!emailPattern.test(form.email)) nextErrors.email = 'Enter a valid email address.'
  if (!mobilePattern.test(form.mobile)) nextErrors.mobile = 'Enter exactly 10 digits.'
  if (form.password.length < 8 || !/[A-Z]/.test(form.password) || !/\d/.test(form.password)) nextErrors.password = 'Use 8+ characters, one uppercase letter, and one number.'
  if (form.confirmPassword !== form.password || !form.confirmPassword) nextErrors.confirmPassword = 'Passwords must match.'
  if (!form.dateOfBirth) nextErrors.dateOfBirth = 'Date of birth is required.'
  else {
    const age = (Date.now() - new Date(form.dateOfBirth).getTime()) / (365.25 * 24 * 60 * 60 * 1000)
    if (age < 18 || age > 100) nextErrors.dateOfBirth = 'You must be between 18 and 100 years old.'
  }
  if (!form.gender) nextErrors.gender = 'Select a gender.'
  if (form.address.trim().length < 10) nextErrors.address = 'Address must be at least 10 characters.'
  if (!form.city.trim() || !namePattern.test(form.city)) nextErrors.city = 'Enter a valid city name.'
  if (!postalPattern.test(form.postalCode)) nextErrors.postalCode = 'Enter a 5 or 6 digit postal code.'
  return nextErrors
}

function Field({ label, name, type = 'text', value, onChange, onBlur, error, hint, children }) {
  return (
    <label className={`field ${error ? 'has-error' : ''}`}>
      <span className="field-label">{label}<span aria-hidden="true"> *</span></span>
      {children || <input name={name} type={type} value={value} onChange={onChange} onBlur={onBlur} aria-invalid={Boolean(error)} />}
      {hint && !error && <span className="hint">{hint}</span>}
      {error && <span className="error" role="alert">{error}</span>}
    </label>
  )
}

function App() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setSubmitted(false)
    if (errors[name]) setErrors((current) => ({ ...current, [name]: validate({ ...form, [name]: value })[name] }))
  }

  const validateField = (event) => {
    const nextErrors = validate(form)
    setErrors((current) => ({ ...current, [event.target.name]: nextErrors[event.target.name] }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) setSubmitted(true)
  }

  return (
    <main className="page-shell">
      <header className="intro">
        <div className="eyebrow"><span className="status-dot" /> Member registration</div>
        <h1>Create your <em>profile</em></h1>
        <p>A few details help us make your experience feel personal from the very first visit.</p>
      </header>
      <section className="form-card">
        <div className="form-heading"><div><span className="step">01 / 01</span><h2>Your details</h2></div><span className="required-note">* Required fields</span></div>
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <Field label="First name" name="firstName" value={form.firstName} onChange={updateField} onBlur={validateField} error={errors.firstName} />
            <Field label="Last name" name="lastName" value={form.lastName} onChange={updateField} onBlur={validateField} error={errors.lastName} />
            <Field label="Email address" name="email" type="email" value={form.email} onChange={updateField} onBlur={validateField} error={errors.email} />
            <Field label="Mobile number" name="mobile" type="tel" value={form.mobile} onChange={updateField} onBlur={validateField} error={errors.mobile} hint="10 digits, no spaces" />
            <Field label="Password" name="password" type="password" value={form.password} onChange={updateField} onBlur={validateField} error={errors.password} hint="8+ chars, uppercase and number" />
            <Field label="Confirm password" name="confirmPassword" type="password" value={form.confirmPassword} onChange={updateField} onBlur={validateField} error={errors.confirmPassword} />
            <Field label="Date of birth" name="dateOfBirth" type="date" value={form.dateOfBirth} onChange={updateField} onBlur={validateField} error={errors.dateOfBirth} />
            <Field label="Gender" name="gender" value={form.gender} onChange={updateField} onBlur={validateField} error={errors.gender}>
              <select name="gender" value={form.gender} onChange={updateField} onBlur={validateField} aria-invalid={Boolean(errors.gender)}><option value="">Choose one</option><option>Female</option><option>Male</option><option>Non-binary</option><option>Prefer not to say</option></select>
            </Field>
            <Field label="Street address" name="address" value={form.address} onChange={updateField} onBlur={validateField} error={errors.address} />
            <Field label="City" name="city" value={form.city} onChange={updateField} onBlur={validateField} error={errors.city} />
            <Field label="Postal code" name="postalCode" value={form.postalCode} onChange={updateField} onBlur={validateField} error={errors.postalCode} />
          </div>
          <div className="form-footer"><span className="privacy-copy">Your information stays private and secure.</span><button type="submit">Complete registration <span aria-hidden="true">→</span></button></div>
          {submitted && <div className="success" role="status"><span>✓</span> Registration complete. Welcome aboard, {form.firstName}!</div>}
        </form>
      </section>
    </main>
  )
}

export default App
