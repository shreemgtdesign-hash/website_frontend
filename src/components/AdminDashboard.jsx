import { useCallback, useEffect, useState } from 'react'
import {
  fetchHomeSections,
  getApiBaseUrl,
  updateHeroSlide,
  updateTrustedBrand,
  updateVisionMission,
} from '../services/api'
import './AdminDashboard.css'

const TABS = [
  { id: 'hero', label: 'Hero Slides' },
  { id: 'visionMission', label: 'Vision & Mission' },
  { id: 'brands', label: 'Trusted Brands' },
]

export default function AdminDashboard({
  token,
  homeData,
  onHomeDataUpdated,
  onLogout,
  onSessionExpired,
  onBackToSite,
}) {
  const [activeTab, setActiveTab] = useState('hero')
  const [slides, setSlides] = useState([])
  const [visionMission, setVisionMission] = useState({
    section_title: '',
    section_subtitle: '',
    vision_title: '',
    vision_description: '',
    vision_image_url: '',
    mission_title: '',
    mission_description: '',
    mission_image_url: '',
  })
  const [brands, setBrands] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [savingKey, setSavingKey] = useState('')
  const [statusNotice, setStatusNotice] = useState({ type: '', text: '' })

  const syncFormState = useCallback((data) => {
    if (!data) return
    if (Array.isArray(data.heroSlides)) {
      const sorted = [...data.heroSlides].sort(
        (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)
      )
      setSlides(sorted)
    }
    if (data.visionMission) {
      setVisionMission({
        section_title: data.visionMission.section_title ?? '',
        section_subtitle: data.visionMission.section_subtitle ?? '',
        vision_title: data.visionMission.vision_title ?? '',
        vision_description: data.visionMission.vision_description ?? '',
        vision_image_url: data.visionMission.vision_image_url ?? '',
        mission_title: data.visionMission.mission_title ?? '',
        mission_description: data.visionMission.mission_description ?? '',
        mission_image_url: data.visionMission.mission_image_url ?? '',
      })
    }
    if (Array.isArray(data.trustedBrands?.items)) {
      const sortedBrands = [...data.trustedBrands.items].sort(
        (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)
      )
      setBrands(sortedBrands)
    }
  }, [])

  const loadFromServer = useCallback(async () => {
    setIsLoading(true)
    setStatusNotice({ type: '', text: '' })
    try {
      const data = await fetchHomeSections()
      if (data) {
        syncFormState(data)
        onHomeDataUpdated?.(data)
      }
    } catch (err) {
      setStatusNotice({
        type: 'error',
        text: err.message || 'Could not load website content from backend.',
      })
    } finally {
      setIsLoading(false)
    }
  }, [onHomeDataUpdated, syncFormState])

  useEffect(() => {
    if (homeData) {
      syncFormState(homeData)
    } else {
      loadFromServer()
    }
  }, [homeData, loadFromServer, syncFormState])

  const handleApiError = (err, fallbackMsg) => {
    if (err?.status === 401 || err?.status === 403) {
      onSessionExpired?.('Your admin session expired. Please sign in again.')
      return
    }
    setStatusNotice({ type: 'error', text: err?.message || fallbackMsg })
  }

  const handleSlideChange = (id, field, value) => {
    setSlides((prev) =>
      prev.map((slide) => (slide.id === id ? { ...slide, [field]: value } : slide))
    )
  }

  const handleSaveSlide = async (slide) => {
    setSavingKey(`slide-${slide.id}`)
    setStatusNotice({ type: '', text: '' })
    try {
      await updateHeroSlide(
        slide.id,
        {
          eyebrow: slide.eyebrow ?? '',
          title: slide.title ?? '',
          subtitle: slide.subtitle ?? '',
          image_url: slide.image_url ? slide.image_url.trim() : null,
          primary_btn_text: slide.primary_btn_text ?? '',
          primary_btn_link: slide.primary_btn_link ?? '',
          secondary_btn_text: slide.secondary_btn_text ?? '',
          secondary_btn_link: slide.secondary_btn_link ?? '',
          sort_order: Number(slide.sort_order) || 1,
          is_active: Boolean(slide.is_active),
        },
        token
      )
      const fresh = await fetchHomeSections()
      if (fresh) {
        syncFormState(fresh)
        onHomeDataUpdated?.(fresh)
      }
      setStatusNotice({
        type: 'success',
        text: `Hero Slide #${slide.sort_order} ("${slide.title}") updated successfully.`,
      })
    } catch (err) {
      handleApiError(err, 'Failed to update hero slide.')
    } finally {
      setSavingKey('')
    }
  }

  const handleSaveVisionMission = async (event) => {
    event.preventDefault()
    setSavingKey('vision-mission')
    setStatusNotice({ type: '', text: '' })
    try {
      await updateVisionMission(
        {
          section_title: visionMission.section_title,
          section_subtitle: visionMission.section_subtitle,
          mission_title: visionMission.mission_title,
          mission_description: visionMission.mission_description,
          mission_image_url: visionMission.mission_image_url
            ? visionMission.mission_image_url.trim()
            : null,
          vision_title: visionMission.vision_title,
          vision_description: visionMission.vision_description,
          vision_image_url: visionMission.vision_image_url
            ? visionMission.vision_image_url.trim()
            : null,
        },
        token
      )
      const fresh = await fetchHomeSections()
      if (fresh) {
        syncFormState(fresh)
        onHomeDataUpdated?.(fresh)
      }
      setStatusNotice({
        type: 'success',
        text: 'Vision & Mission section updated successfully.',
      })
    } catch (err) {
      handleApiError(err, 'Failed to update Vision & Mission.')
    } finally {
      setSavingKey('')
    }
  }

  const handleBrandChange = (id, field, value) => {
    setBrands((prev) =>
      prev.map((brand) => (brand.id === id ? { ...brand, [field]: value } : brand))
    )
  }

  const handleSaveBrand = async (brand) => {
    setSavingKey(`brand-${brand.id}`)
    setStatusNotice({ type: '', text: '' })
    try {
      await updateTrustedBrand(
        brand.id,
        {
          name: brand.name ?? '',
          logo_url: brand.logo_url ? brand.logo_url.trim() : null,
          website_url: brand.website_url ? brand.website_url.trim() : null,
          sort_order: Number(brand.sort_order) || 1,
          is_active: Boolean(brand.is_active),
        },
        token
      )
      const fresh = await fetchHomeSections()
      if (fresh) {
        syncFormState(fresh)
        onHomeDataUpdated?.(fresh)
      }
      setStatusNotice({
        type: 'success',
        text: `Brand "${brand.name}" updated successfully.`,
      })
    } catch (err) {
      handleApiError(err, 'Failed to update brand.')
    } finally {
      setSavingKey('')
    }
  }

  return (
    <section className="admin-dashboard" aria-labelledby="admin-dash-heading">
      <div className="admin-dash-container">
        <header className="admin-dash-header">
          <div>
            <span className="admin-dash-eyebrow">API Server: {getApiBaseUrl()}</span>
            <h1 id="admin-dash-heading" className="admin-dash-title">
              Website Content Manager
            </h1>
          </div>

          <div className="admin-dash-actions">
            <button
              type="button"
              className="admin-dash-btn admin-dash-btn--ghost"
              onClick={loadFromServer}
              disabled={isLoading}
            >
              {isLoading ? 'Refreshing...' : 'Refresh Data'}
            </button>
            <button
              type="button"
              className="admin-dash-btn admin-dash-btn--ghost"
              onClick={onBackToSite}
            >
              View Website
            </button>
            <button
              type="button"
              className="admin-dash-btn admin-dash-btn--danger"
              onClick={onLogout}
            >
              Log Out
            </button>
          </div>
        </header>

        {statusNotice.text && (
          <div
            className={`admin-dash-notice admin-dash-notice--${statusNotice.type}`}
            role="status"
          >
            {statusNotice.text}
          </div>
        )}

        <div className="admin-tabs" role="tablist" aria-label="Content sections">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`admin-tab${activeTab === tab.id ? ' is-active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* HERO SLIDES TAB */}
        {activeTab === 'hero' && (
          <div className="admin-cards-grid">
            {slides.length === 0 ? (
              <div className="admin-empty-card">
                No hero slides loaded yet. Ensure your backend is running at{' '}
                <code>{getApiBaseUrl()}</code> and click Refresh Data.
              </div>
            ) : (
              slides.map((slide) => (
                <div key={slide.id} className="admin-editor-card">
                  <div className="admin-editor-card-head">
                    <h2 className="admin-editor-card-title">
                      Slide #{slide.sort_order} — {slide.title || 'Untitled'}
                    </h2>
                    <label className="admin-checkbox-label">
                      <input
                        type="checkbox"
                        checked={Boolean(slide.is_active)}
                        onChange={(e) => handleSlideChange(slide.id, 'is_active', e.target.checked)}
                      />
                      <span>Active</span>
                    </label>
                  </div>

                  <div className="admin-form-grid">
                    <div className="admin-field">
                      <label className="admin-label">Eyebrow</label>
                      <input
                        type="text"
                        className="admin-dash-input"
                        value={slide.eyebrow ?? ''}
                        onChange={(e) => handleSlideChange(slide.id, 'eyebrow', e.target.value)}
                      />
                    </div>
                    <div className="admin-field">
                      <label className="admin-label">Title</label>
                      <input
                        type="text"
                        className="admin-dash-input"
                        value={slide.title ?? ''}
                        onChange={(e) => handleSlideChange(slide.id, 'title', e.target.value)}
                      />
                    </div>
                    <div className="admin-field admin-field--full">
                      <label className="admin-label">Subtitle</label>
                      <textarea
                        rows={2}
                        className="admin-dash-input admin-dash-textarea"
                        value={slide.subtitle ?? ''}
                        onChange={(e) => handleSlideChange(slide.id, 'subtitle', e.target.value)}
                      />
                    </div>
                    <div className="admin-field">
                      <label className="admin-label">Image URL</label>
                      <input
                        type="text"
                        className="admin-dash-input"
                        placeholder="/uploads/hero-1.jpg"
                        value={slide.image_url ?? ''}
                        onChange={(e) => handleSlideChange(slide.id, 'image_url', e.target.value)}
                      />
                    </div>
                    <div className="admin-field">
                      <label className="admin-label">Sort Order</label>
                      <input
                        type="number"
                        min={1}
                        className="admin-dash-input"
                        value={slide.sort_order ?? 1}
                        onChange={(e) => handleSlideChange(slide.id, 'sort_order', e.target.value)}
                      />
                    </div>
                    <div className="admin-field">
                      <label className="admin-label">Primary Button Text</label>
                      <input
                        type="text"
                        className="admin-dash-input"
                        value={slide.primary_btn_text ?? ''}
                        onChange={(e) =>
                          handleSlideChange(slide.id, 'primary_btn_text', e.target.value)
                        }
                      />
                    </div>
                    <div className="admin-field">
                      <label className="admin-label">Primary Button Link</label>
                      <input
                        type="text"
                        className="admin-dash-input"
                        value={slide.primary_btn_link ?? ''}
                        onChange={(e) =>
                          handleSlideChange(slide.id, 'primary_btn_link', e.target.value)
                        }
                      />
                    </div>
                    <div className="admin-field">
                      <label className="admin-label">Secondary Button Text</label>
                      <input
                        type="text"
                        className="admin-dash-input"
                        value={slide.secondary_btn_text ?? ''}
                        onChange={(e) =>
                          handleSlideChange(slide.id, 'secondary_btn_text', e.target.value)
                        }
                      />
                    </div>
                    <div className="admin-field">
                      <label className="admin-label">Secondary Button Link</label>
                      <input
                        type="text"
                        className="admin-dash-input"
                        value={slide.secondary_btn_link ?? ''}
                        onChange={(e) =>
                          handleSlideChange(slide.id, 'secondary_btn_link', e.target.value)
                        }
                      />
                    </div>
                  </div>

                  <div className="admin-editor-card-foot">
                    <button
                      type="button"
                      className="admin-save-btn"
                      disabled={savingKey === `slide-${slide.id}`}
                      onClick={() => handleSaveSlide(slide)}
                    >
                      {savingKey === `slide-${slide.id}` ? 'Saving...' : 'Save Slide'}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* VISION & MISSION TAB */}
        {activeTab === 'visionMission' && (
          <form className="admin-editor-card" onSubmit={handleSaveVisionMission}>
            <div className="admin-editor-card-head">
              <h2 className="admin-editor-card-title">Our Vision &amp; Mission</h2>
            </div>

            <div className="admin-form-grid">
              <div className="admin-field">
                <label className="admin-label">Section Title</label>
                <input
                  type="text"
                  className="admin-dash-input"
                  value={visionMission.section_title}
                  onChange={(e) =>
                    setVisionMission((prev) => ({ ...prev, section_title: e.target.value }))
                  }
                />
              </div>
              <div className="admin-field">
                <label className="admin-label">Section Subtitle</label>
                <input
                  type="text"
                  className="admin-dash-input"
                  value={visionMission.section_subtitle}
                  onChange={(e) =>
                    setVisionMission((prev) => ({ ...prev, section_subtitle: e.target.value }))
                  }
                />
              </div>

              <div className="admin-field">
                <label className="admin-label">Vision Title</label>
                <input
                  type="text"
                  className="admin-dash-input"
                  value={visionMission.vision_title}
                  onChange={(e) =>
                    setVisionMission((prev) => ({ ...prev, vision_title: e.target.value }))
                  }
                />
              </div>
              <div className="admin-field">
                <label className="admin-label">Vision Image URL</label>
                <input
                  type="text"
                  className="admin-dash-input"
                  placeholder="/uploads/vision.jpg"
                  value={visionMission.vision_image_url}
                  onChange={(e) =>
                    setVisionMission((prev) => ({ ...prev, vision_image_url: e.target.value }))
                  }
                />
              </div>
              <div className="admin-field admin-field--full">
                <label className="admin-label">Vision Description</label>
                <textarea
                  rows={3}
                  className="admin-dash-input admin-dash-textarea"
                  value={visionMission.vision_description}
                  onChange={(e) =>
                    setVisionMission((prev) => ({ ...prev, vision_description: e.target.value }))
                  }
                />
              </div>

              <div className="admin-field">
                <label className="admin-label">Mission Title</label>
                <input
                  type="text"
                  className="admin-dash-input"
                  value={visionMission.mission_title}
                  onChange={(e) =>
                    setVisionMission((prev) => ({ ...prev, mission_title: e.target.value }))
                  }
                />
              </div>
              <div className="admin-field">
                <label className="admin-label">Mission Image URL</label>
                <input
                  type="text"
                  className="admin-dash-input"
                  placeholder="/uploads/mission.jpg"
                  value={visionMission.mission_image_url}
                  onChange={(e) =>
                    setVisionMission((prev) => ({ ...prev, mission_image_url: e.target.value }))
                  }
                />
              </div>
              <div className="admin-field admin-field--full">
                <label className="admin-label">Mission Description</label>
                <textarea
                  rows={3}
                  className="admin-dash-input admin-dash-textarea"
                  value={visionMission.mission_description}
                  onChange={(e) =>
                    setVisionMission((prev) => ({ ...prev, mission_description: e.target.value }))
                  }
                />
              </div>
            </div>

            <div className="admin-editor-card-foot">
              <button
                type="submit"
                className="admin-save-btn"
                disabled={savingKey === 'vision-mission'}
              >
                {savingKey === 'vision-mission' ? 'Saving...' : 'Save Vision & Mission'}
              </button>
            </div>
          </form>
        )}

        {/* TRUSTED BRANDS TAB */}
        {activeTab === 'brands' && (
          <div className="admin-cards-grid admin-cards-grid--two">
            {brands.length === 0 ? (
              <div className="admin-empty-card">
                No trusted brands loaded yet. Ensure your backend is running at{' '}
                <code>{getApiBaseUrl()}</code> and click Refresh Data.
              </div>
            ) : (
              brands.map((brand) => (
                <div key={brand.id} className="admin-editor-card">
                  <div className="admin-editor-card-head">
                    <h2 className="admin-editor-card-title">
                      #{brand.sort_order} — {brand.name}
                    </h2>
                    <label className="admin-checkbox-label">
                      <input
                        type="checkbox"
                        checked={Boolean(brand.is_active)}
                        onChange={(e) => handleBrandChange(brand.id, 'is_active', e.target.checked)}
                      />
                      <span>Active</span>
                    </label>
                  </div>

                  <div className="admin-form-grid">
                    <div className="admin-field">
                      <label className="admin-label">Brand Name</label>
                      <input
                        type="text"
                        className="admin-dash-input"
                        value={brand.name ?? ''}
                        onChange={(e) => handleBrandChange(brand.id, 'name', e.target.value)}
                      />
                    </div>
                    <div className="admin-field">
                      <label className="admin-label">Sort Order</label>
                      <input
                        type="number"
                        min={1}
                        className="admin-dash-input"
                        value={brand.sort_order ?? 1}
                        onChange={(e) => handleBrandChange(brand.id, 'sort_order', e.target.value)}
                      />
                    </div>
                    <div className="admin-field admin-field--full">
                      <label className="admin-label">Logo URL</label>
                      <input
                        type="text"
                        className="admin-dash-input"
                        placeholder="/uploads/toshiba.png"
                        value={brand.logo_url ?? ''}
                        onChange={(e) => handleBrandChange(brand.id, 'logo_url', e.target.value)}
                      />
                    </div>
                    <div className="admin-field admin-field--full">
                      <label className="admin-label">Website URL</label>
                      <input
                        type="text"
                        className="admin-dash-input"
                        placeholder="https://www.toshiba.com"
                        value={brand.website_url ?? ''}
                        onChange={(e) => handleBrandChange(brand.id, 'website_url', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="admin-editor-card-foot">
                    <button
                      type="button"
                      className="admin-save-btn"
                      disabled={savingKey === `brand-${brand.id}`}
                      onClick={() => handleSaveBrand(brand)}
                    >
                      {savingKey === `brand-${brand.id}` ? 'Saving...' : 'Save Brand'}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  )
}
