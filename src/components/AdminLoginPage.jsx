import { useState } from 'react'
import { loginAdmin } from '../services/api'

const INPUT_CLASS =
  'w-full rounded-[12px] border border-white/15 bg-white/[0.06] py-[12px] pr-[14px] pl-[42px] font-sans text-[14.5px] text-white outline-none transition-[border-color,background-color,box-shadow] duration-200 placeholder:text-slate-300/50 focus:border-sky-400 focus:bg-white/[0.09] focus:shadow-[0_0_0_4px_rgba(56,189,248,0.16)]'

export default function AdminLoginPage({ initialMessage = '', onLoginSuccess, onCancel }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState(initialMessage)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      const token = await loginAdmin({
        email: email.trim(),
        password,
      })
      onLoginSuccess?.(token)
    } catch (err) {
      setError(err.message || 'Invalid email or password. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      className="relative flex min-h-[calc(100vh-76px)] w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_20%_18%,rgba(56,189,248,0.16),transparent_42%),radial-gradient(circle_at_82%_82%,rgba(14,165,233,0.18),transparent_46%),linear-gradient(155deg,#041323_0%,#082744_54%,#0b3b63_100%)] px-[20px] py-[48px]"
      aria-labelledby="admin-login-heading"
    >
      {/* Soft ambient radial highlights */}
      <div
        className="pointer-events-none absolute -top-[140px] -left-[120px] h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(14,165,233,0.34),transparent_70%)] blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-[120px] -bottom-[140px] h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.3),transparent_70%)] blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative z-[1] w-full max-w-[436px] overflow-hidden rounded-[22px] border border-white/15 bg-[rgba(7,26,48,0.78)] shadow-[0_28px_70px_rgba(2,12,24,0.58)] backdrop-blur-[20px]">
        {/* Subtle top gradient bar */}
        <div
          className="h-[3px] w-full bg-gradient-to-r from-sky-400 via-[#0ea5e9] to-cyan-300"
          aria-hidden="true"
        />

        <div className="px-[30px] pt-[34px] pb-[32px] text-slate-50 min-[641px]:px-[36px] min-[641px]:pt-[38px]">
          <div className="mb-[28px] text-center">
            <div className="mx-auto mb-[16px] flex h-[52px] w-[52px] items-center justify-center rounded-[14px] border border-sky-300/25 bg-[linear-gradient(145deg,rgba(56,189,248,0.2),rgba(10,88,130,0.35))] text-sky-300 shadow-[0_8px_22px_rgba(14,165,233,0.2)]">
              <svg
                width="24"
                height="24"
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
                  rx="2.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="M8 11V7a4 4 0 1 1 8 0v4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="16" r="1.4" fill="currentColor" />
              </svg>
            </div>

            <span className="mb-[8px] inline-block text-[11.5px] font-semibold uppercase tracking-[0.14em] text-sky-300">
              Corporate Admin Portal
            </span>
            <h1
              id="admin-login-heading"
              className="m-0 mb-[8px] font-serif text-[29px] font-bold leading-[1.18] tracking-[-0.01em] text-white"
            >
              Welcome Back
            </h1>
            <p className="m-0 text-[14px] leading-[1.55] text-slate-300/85">
              Sign in to manage hero slides, vision &amp; mission, and partner brands.
            </p>
          </div>

          {error && (
            <div
              className="mb-[20px] rounded-[12px] border border-red-400/40 bg-red-500/[0.15] px-[14px] py-[11px] text-[13.5px] leading-[1.45] text-red-200"
              role="alert"
            >
              {error}
            </div>
          )}

          <form className="flex flex-col gap-[18px]" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-[7px]">
              <label htmlFor="admin-email" className="text-[13px] font-semibold text-slate-200">
                Email Address
              </label>
              <div className="relative">
                <span
                  className="pointer-events-none absolute top-1/2 left-[14px] -translate-y-1/2 text-slate-300/65"
                  aria-hidden="true"
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      x="3"
                      y="5"
                      width="18"
                      height="14"
                      rx="2.5"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    />
                    <path
                      d="m4 7 8 6 8-6"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <input
                  id="admin-email"
                  type="email"
                  className={INPUT_CLASS}
                  placeholder="admin@gmail.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-[7px]">
              <label htmlFor="admin-password" className="text-[13px] font-semibold text-slate-200">
                Password
              </label>
              <div className="relative">
                <span
                  className="pointer-events-none absolute top-1/2 left-[14px] -translate-y-1/2 text-slate-300/65"
                  aria-hidden="true"
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      x="5"
                      y="11"
                      width="14"
                      height="9"
                      rx="2"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    />
                    <path
                      d="M8 11V8a4 4 0 1 1 8 0v3"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  className={`${INPUT_CLASS} pr-[68px]`}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="absolute top-1/2 right-[8px] -translate-y-1/2 cursor-pointer rounded-[8px] border border-white/10 bg-white/[0.08] px-[10px] py-[5px] text-[12px] font-medium text-slate-200 transition-colors duration-150 hover:bg-sky-400/20 hover:text-white"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="mt-[4px] inline-flex w-full cursor-pointer items-center justify-center gap-[8px] rounded-[12px] border-none bg-[linear-gradient(135deg,#0ea5e9_0%,#0a5882_100%)] px-[18px] py-[13.5px] font-sans text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(14,165,233,0.28)] transition-[transform,box-shadow,opacity] duration-200 hover:not-disabled:-translate-y-px hover:not-disabled:shadow-[0_14px_30px_rgba(14,165,233,0.38)] disabled:cursor-not-allowed disabled:opacity-65"
              disabled={isSubmitting}
            >
              <span>{isSubmitting ? 'Signing In...' : 'Sign In to Dashboard'}</span>
              {!isSubmitting && <span aria-hidden="true">→</span>}
            </button>
          </form>

          <div className="mt-[24px] border-t border-white/10 pt-[18px] text-center">
            <button
              type="button"
              className="cursor-pointer border-none bg-transparent text-[13.5px] font-medium text-slate-300/90 transition-colors duration-150 hover:text-sky-300"
              onClick={onCancel}
            >
              ← Back to Website
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
