import { useCallback, useEffect, useState } from 'react'
import AdminDashboard from './components/AdminDashboard'
import AdminLoginPage from './components/AdminLoginPage'
import HeroSection from './components/HeroSection'
import Navbar from './components/Navbar'
import PartnersPage from './components/PartnersPage'
import VisionMissionSection from './components/VisionMissionSection'
import { clearStoredToken, fetchHomeSections, getStoredToken } from './services/api'

function getPageFromHash() {
  const { hash } = window.location
  if (hash === '#partners') return 'partners'
  if (hash === '#admin') return 'admin'
  return 'home'
}

function App() {
  const [isDark, setIsDark] = useState(false)
  const [activePage, setActivePage] = useState(() => getPageFromHash())
  const [adminToken, setAdminToken] = useState(() => getStoredToken())
  const [loginMessage, setLoginMessage] = useState('')
  const [homeData, setHomeData] = useState(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(getPageFromHash())
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    let isMounted = true
    fetchHomeSections()
      .then((data) => {
        if (isMounted && data) {
          setHomeData(data)
        }
      })
      .catch(() => {
        // Silently keep local fallback content when backend server is unavailable
      })

    return () => {
      isMounted = false
    }
  }, [])

  const handleNavigate = useCallback((page, href) => {
    setActivePage(page)
    if (page !== 'admin') {
      setLoginMessage('')
    }

    if (page === 'partners' || page === 'admin') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    window.requestAnimationFrame(() => {
      if (!href || href === '#home') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      const targetEl = document.querySelector(href)
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' })
      }
    })
  }, [])

  const handleLoginSuccess = useCallback((token) => {
    setAdminToken(token)
    setLoginMessage('')
    setActivePage('admin')
    window.location.hash = '#admin'
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleLogout = useCallback(() => {
    clearStoredToken()
    setAdminToken('')
    setLoginMessage('')
  }, [])

  const handleSessionExpired = useCallback((message) => {
    clearStoredToken()
    setAdminToken('')
    setLoginMessage(message || 'Session expired. Please sign in again.')
  }, [])

  const handleBackToWebsite = useCallback(() => {
    window.location.hash = '#home'
    handleNavigate('home', '#home')
  }, [handleNavigate])

  return (
    <div className="min-h-screen w-full bg-[var(--bg-page)]">
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        activePage={activePage}
        onNavigate={handleNavigate}
        isAdminLoggedIn={Boolean(adminToken)}
      />
      <main>
        {activePage === 'admin' ? (
          adminToken ? (
            <AdminDashboard
              token={adminToken}
              homeData={homeData}
              onHomeDataUpdated={setHomeData}
              onLogout={handleLogout}
              onSessionExpired={handleSessionExpired}
              onBackToSite={handleBackToWebsite}
            />
          ) : (
            <AdminLoginPage
              initialMessage={loginMessage}
              onLoginSuccess={handleLoginSuccess}
              onCancel={handleBackToWebsite}
            />
          )
        ) : activePage === 'partners' ? (
          <PartnersPage trustedBrands={homeData?.trustedBrands} />
        ) : (
          <>
            <HeroSection slidesData={homeData?.heroSlides} />
            <VisionMissionSection data={homeData?.visionMission} />
          </>
        )}
      </main>
    </div>
  )
}

export default App
