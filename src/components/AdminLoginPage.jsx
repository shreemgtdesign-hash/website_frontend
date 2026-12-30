import { useState } from 'react'
import { getApiBaseUrl, loginAdmin, setApiBaseUrl } from '../services/api'
import './AdminLoginPage.css'

export default function AdminLoginPage({ initialMessage = '', onLoginSuccess, onCancel }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showServerConfig, setShowServerConfig] = useState(false)
  const [baseUrlInput, setBaseUrlInput] = useState(() => getApiBaseUrl())
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState(initialMessage)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (baseUrlInput.trim()) {
      setApiBaseUrl(baseUrlInput)
    }

    setIsSubmitting(true)
    try {
      const token = await loginAdmin({
        email: email.trim(),
        password,
      })
      onLoginSuccess?.(token)
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="admin-login-page" aria-labelledby="admin-login-heading">
      <div className="admin-login-grid-bg" aria-hidden="true" />
      <div className="admin-login-glow admin-login-glow--left" aria-hidden="true" />
      <div className="admin-login-glow admin-login-glow--right" aria-hidden="true" />

      <div className="admin-login-card">
        <div className="admin-login-header">
          <div className="admin-login-badge">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect
                x="4"
                y="11"
                width="16"
                height="10"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M8 11V7a4 4 0 1 1 8 0v4"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <span>Admin Portal</span>
          </div>
          <h1 id="admin-login-heading" className="admin-login-title">
            Website Content Sign In
          </h1>
          <p className="admin-login-subtitle">
            Authenticate to manage Hero slides, Vision &amp; Mission, and Trusted Brands.
          </p>
        </div>

        {error && (
          <div className="admin-login-error" role="alert">
            {error}
          </div>
        )}

        <form className="admin-login-form" onSubmit={handleSubmit}>
          <div className="admin-field">
            <label htmlFor="admin-email" className="admin-label">
              Email Address
            </label>
            <input
              id="admin-email"
              type="email"
              className="admin-input"
              placeholder="admin@gmail.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="admin-field">
            <label htmlFor="admin-password" className="admin-label">
              Password
            </label>
            <div className="admin-password-wrap">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                className="admin-input admin-input--password"
                placeholder="Enter your password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="admin-password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <div className="admin-server-toggle-row">
            <button
              type="button"
              className="admin-server-toggle"
              onClick={() => setShowServerConfig((prev) => !prev)}
            >
              {showServerConfig ? 'Hide API Server URL' : 'Configure API Server URL'}
            </button>
          </div>

          {showServerConfig && (
            <div className="admin-field">
              <label htmlFor="admin-api-url" className="admin-label">
                Backend Base URL
              </label>
              <input
                id="admin-api-url"
                type="url"
                className="admin-input"
                placeholder="http://localhost:5000"
                value={baseUrlInput}
                onChange={(e) => setBaseUrlInput(e.target.value)}
              />
            </div>
          )}

          <button type="submit" className="admin-submit-btn" disabled={isSubmitting}>
            {isSubmitting ? 'Signing In...' : 'Sign In to Dashboard'}
          </button>
        </form>

        <div className="admin-login-footer">
          <button type="button" className="admin-back-link" onClick={onCancel}>
            ← Back to Website
          </button>
        </div>
      </div>
    </section>
  )
}
