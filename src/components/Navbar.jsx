import { useState } from 'react'

const NAV_LINKS = [
  { label: 'Home', href: '#home', page: 'home' },
  { label: 'About', href: '#about', page: 'home' },
  { label: 'Services', href: '#services', page: 'home' },
  { label: 'Partners', href: '#partners', page: 'partners' },
  { label: 'Careers', href: '#careers', page: 'home' },
  { label: 'Blogs', href: '#blogs', page: 'home' },
  { label: 'Contact', href: '#contact', page: 'home' },
]

function BrandLogo({ onSelectHome }) {
  return (
    <a
      href="#home"
      className="inline-flex shrink-0 items-center gap-[10px] text-[var(--text-primary)] no-underline"
      aria-label="Corporate Home"
      onClick={() => onSelectHome?.('#home')}
    >
      <svg
        className="block h-[38px] w-[34px]"
        viewBox="0 0 44 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Crown */}
        <path
          d="M12 13L10 5L16.5 9.5L22 4L27.5 9.5L34 5L32 13H12Z"
          fill="#0a5882"
          stroke="#0f172a"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Globe base */}
        <circle cx="22" cy="29" r="14" fill="url(#mgtGlobeGrad)" stroke="#0f172a" strokeWidth="1.6" />
        {/* Latitude & longitude lines */}
        <ellipse cx="22" cy="29" rx="6.5" ry="14" stroke="#cbd5e1" strokeWidth="1.1" />
        <path d="M8.5 29H35.5" stroke="#cbd5e1" strokeWidth="1.1" />
        <path d="M10.5 22.5H33.5" stroke="#cbd5e1" strokeWidth="1" />
        <path d="M10.5 35.5H33.5" stroke="#cbd5e1" strokeWidth="1" />
        <defs>
          <linearGradient id="mgtGlobeGrad" x1="10" y1="17" x2="34" y2="41" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38bdf8" />
            <stop offset="0.55" stopColor="#0a5882" />
            <stop offset="1" stopColor="#0f172a" />
          </linearGradient>
        </defs>
      </svg>
      <span className="flex flex-col text-[10.5px] font-bold leading-[1.2] tracking-[0.08em] text-[var(--text-primary)] min-[641px]:text-[14px]">
        <span>CORPORATE</span>
      </span>
    </a>
  )
}

function ArrowUpRightIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 2V4M12 20V22M4.93 4.93L6.34 6.34M17.66 17.66L19.07 19.07M2 12H4M20 12H22M4.93 19.07L6.34 17.66M17.66 6.34L19.07 4.93"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

function ShieldLockIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="4" y="11" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M8 11V7a4 4 0 1 1 8 0v4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function Navbar({
  isDark,
  onToggleTheme,
  activePage,
  onNavigate,
  isAdminLoggedIn,
}) {
  const [activeLink, setActiveLink] = useState(activePage === 'partners' ? 'Partners' : 'Home')

  const currentActive =
    activePage === 'partners' ? 'Partners' : activePage === 'admin' ? '' : activeLink

  const handleLinkClick = (item) => {
    setActiveLink(item.label)
    onNavigate?.(item.page, item.href)
  }

  return (
    <header className="relative z-20 w-full bg-[var(--bg-page)] transition-colors duration-[250ms] ease-in-out">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-[12px] px-[16px] py-[10px] min-[641px]:gap-[24px] min-[641px]:px-[24px] min-[641px]:py-[12px] min-[1025px]:flex-nowrap min-[1025px]:px-[48px] min-[1025px]:py-[14px]">
        <BrandLogo
          onSelectHome={(href) => {
            setActiveLink('Home')
            onNavigate?.('home', href)
          }}
        />

        <nav
          className="order-3 inline-flex w-full items-center justify-center gap-[16px] overflow-x-auto rounded-full border border-[var(--border-nav-pill)] bg-[var(--bg-nav-pill)] px-[18px] py-[8px] min-[1025px]:order-none min-[1025px]:w-auto min-[1025px]:gap-[26px] min-[1025px]:overflow-visible min-[1025px]:px-[28px] min-[1025px]:py-[10px]"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((item) => {
            const isActive = currentActive === item.label
            return (
              <a
                key={item.label}
                href={item.href}
                className={`whitespace-nowrap text-[13.5px] no-underline transition-colors duration-200 hover:text-[var(--brand-blue)] ${
                  isActive
                    ? 'font-semibold text-[var(--brand-blue)]'
                    : 'font-medium text-[var(--text-nav)]'
                }`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleLinkClick(item)}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="inline-flex shrink-0 items-center gap-[14px]">
          <button
            type="button"
            className="inline-flex h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-transparent text-[var(--text-nav)] transition-colors duration-200 hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)]"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>

          <a
            href="#contact"
            className="inline-flex items-center gap-[10px] whitespace-nowrap rounded-[8px] bg-[var(--brand-blue)] px-[12px] py-[8px] text-[12px] font-medium text-white no-underline transition-[background-color,transform] duration-200 hover:bg-[var(--brand-blue-hover)] min-[641px]:px-[20px] min-[641px]:py-[11px] min-[641px]:text-[13.5px]"
            onClick={() => {
              setActiveLink('Contact')
              onNavigate?.('home', '#contact')
            }}
          >
            <span>Get Started</span>
            <ArrowUpRightIcon />
          </a>

          <a
            href="#admin"
            className={`inline-flex items-center gap-[7px] whitespace-nowrap rounded-[8px] border px-[12px] py-[8px] text-[12px] font-medium no-underline transition-colors duration-200 min-[641px]:px-[16px] min-[641px]:py-[10px] min-[641px]:text-[13.5px] ${
              activePage === 'admin'
                ? 'border-[var(--brand-blue)] bg-[rgba(10,88,130,0.08)] text-[var(--brand-blue)]'
                : 'border-[var(--border-subtle)] bg-transparent text-[var(--text-primary)] hover:border-[var(--brand-blue)] hover:bg-[rgba(10,88,130,0.08)] hover:text-[var(--brand-blue)]'
            }`}
            onClick={() => onNavigate?.('admin', '#admin')}
          >
            <ShieldLockIcon />
            <span>{isAdminLoggedIn ? 'Admin Panel' : 'Admin Login'}</span>
          </a>
        </div>
      </div>
    </header>
  )
}
