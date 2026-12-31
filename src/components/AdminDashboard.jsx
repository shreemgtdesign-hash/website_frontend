import { useCallback, useEffect, useState } from 'react'
import {
  fetchHomeSections,
  getApiBaseUrl,
  updateHeroSlide,
  updateTrustedBrand,
  updateVisionMission,
} from '../services/api'

const TABS = [
  { id: 'hero', label: 'Hero Slides' },
  { id: 'visionMission', label: 'Vision & Mission' },
  { id: 'brands', label: 'Trusted Brands' },
]

const CARD_CLASS =
  'rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-page)] p-[24px] shadow-[0_10px_28px_rgba(15,23,42,0.05)]'
const CARD_HEAD_CLASS =
  'mb-[18px] flex items-center justify-between gap-[16px] border-b border-[var(--border-subtle)] pb-[14px]'
const LABEL_CLASS = 'text-[12.5px] font-semibold text-[var(--text-muted)]'
const DASH_INPUT_CLASS =
  'w-full rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-section-light)] px-[12px] py-[10px] font-sans text-[14px] text-[var(--text-primary)] outline-none transition-[border-color,box-shadow] duration-200 focus:border-[var(--brand-blue)] focus:shadow-[0_0_0_3px_rgba(10,88,130,0.14)]'
const SAVE_BTN_CLASS =
  'cursor-pointer rounded-[8px] border-none bg-[var(--brand-blue)] px-[20px] py-[10px] font-sans text-[13.5px] font-semibold text-white transition-[background-color,opacity] duration-200 hover:not-disabled:bg-[var(--brand-blue-hover)] disabled:cursor-not-allowed disabled:opacity-65'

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
    <section
      className="min-h-[calc(100vh-76px)] w-full bg-[linear-gradient(180deg,var(--bg-page)_0%,var(--bg-section-light)_100%)] py-[40px] pb-[80px]"
      aria-labelledby="admin-dash-heading"
    >
      <div className="mx-auto max-w-[1240px] px-[20px] min-[901px]:px-[36px]">
        <header className="mb-[26px] flex flex-wrap items-end justify-between gap-[20px] border-b border-[var(--border-subtle)] pb-[20px]">
          <div>
            <span className="mb-[6px] inline-block text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--brand-blue)]">
              Admin Portal
            </span>
            <h1
              id="admin-dash-heading"
              className="m-0 font-serif text-[clamp(1.75rem,2.8vw,2.35rem)] font-bold text-[var(--text-primary)]"
            >
              Website Content Manager
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-[10px]">
            <button
              type="button"
              className="cursor-pointer rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-page)] px-[16px] py-[9px] font-sans text-[13.5px] font-medium text-[var(--text-primary)] transition-[border-color,background-color,color] duration-200 hover:not-disabled:border-[var(--brand-blue)] hover:not-disabled:text-[var(--brand-blue)]"
              onClick={loadFromServer}
              disabled={isLoading}
            >
              {isLoading ? 'Refreshing...' : 'Refresh Data'}
            </button>
            <button
              type="button"
              className="cursor-pointer rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-page)] px-[16px] py-[9px] font-sans text-[13.5px] font-medium text-[var(--text-primary)] transition-[border-color,background-color,color] duration-200 hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)]"
              onClick={onBackToSite}
            >
              View Website
            </button>
            <button
              type="button"
              className="cursor-pointer rounded-[8px] border border-red-600/35 bg-red-500/[0.08] px-[16px] py-[9px] font-sans text-[13.5px] font-medium text-red-600 transition-colors duration-200 hover:bg-red-500/[0.16] dark:text-red-300"
              onClick={onLogout}
            >
              Log Out
            </button>
          </div>
        </header>

        {statusNotice.text && (
          <div
            className={`mb-[20px] rounded-[10px] border px-[16px] py-[12px] text-[14px] font-medium ${
              statusNotice.type === 'success'
                ? 'border-emerald-500/40 bg-emerald-500/[0.12] text-emerald-700 dark:text-emerald-300'
                : 'border-red-500/40 bg-red-500/[0.12] text-red-700 dark:text-red-300'
            }`}
            role="status"
          >
            {statusNotice.text}
          </div>
        )}

        <div
          className="mb-[26px] inline-flex flex-wrap items-center gap-[8px] rounded-[12px] border border-[var(--border-nav-pill)] bg-[var(--bg-nav-pill)] p-[6px]"
          role="tablist"
          aria-label="Content sections"
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`cursor-pointer rounded-[8px] border-none px-[18px] py-[9px] font-sans text-[13.5px] font-semibold transition-colors duration-200 ${
                activeTab === tab.id
                  ? 'bg-[var(--brand-blue)] text-white'
                  : 'bg-transparent text-[var(--text-nav)]'
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* HERO SLIDES TAB */}
        {activeTab === 'hero' && (
          <div className="flex flex-col gap-[22px]">
            {slides.length === 0 ? (
              <div className="rounded-[12px] border border-dashed border-[var(--border-subtle)] bg-[var(--bg-page)] p-[28px] text-center text-[14.5px] text-[var(--text-muted)]">
                No hero slides loaded yet. Ensure your backend is running at{' '}
                <code>{getApiBaseUrl()}</code> and click Refresh Data.
              </div>
            ) : (
              slides.map((slide) => (
                <div key={slide.id} className={CARD_CLASS}>
                  <div className={CARD_HEAD_CLASS}>
                    <h2 className="m-0 text-[17px] font-bold text-[var(--text-primary)]">
                      Slide #{slide.sort_order} — {slide.title || 'Untitled'}
                    </h2>
                    <label className="inline-flex cursor-pointer items-center gap-[7px] text-[13.5px] font-medium text-[var(--text-primary)]">
                      <input
                        type="checkbox"
                        checked={Boolean(slide.is_active)}
                        onChange={(e) => handleSlideChange(slide.id, 'is_active', e.target.checked)}
                      />
                      <span>Active</span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 gap-[16px] min-[901px]:grid-cols-2">
                    <div className="flex flex-col gap-[6px]">
                      <label className={LABEL_CLASS}>Eyebrow</label>
                      <input
                        type="text"
                        className={DASH_INPUT_CLASS}
                        value={slide.eyebrow ?? ''}
                        onChange={(e) => handleSlideChange(slide.id, 'eyebrow', e.target.value)}
                      />
                    </div>
                    <div className="flex flex-col gap-[6px]">
                      <label className={LABEL_CLASS}>Title</label>
                      <input
                        type="text"
                        className={DASH_INPUT_CLASS}
                        value={slide.title ?? ''}
                        onChange={(e) => handleSlideChange(slide.id, 'title', e.target.value)}
                      />
                    </div>
                    <div className="flex flex-col gap-[6px] min-[901px]:col-span-full">
                      <label className={LABEL_CLASS}>Subtitle</label>
                      <textarea
                        rows={2}
                        className={`${DASH_INPUT_CLASS} min-h-[76px] resize-y`}
                        value={slide.subtitle ?? ''}
                        onChange={(e) => handleSlideChange(slide.id, 'subtitle', e.target.value)}
                      />
                    </div>
                    <div className="flex flex-col gap-[6px]">
                      <label className={LABEL_CLASS}>Image URL</label>
                      <input
                        type="text"
                        className={DASH_INPUT_CLASS}
                        placeholder="/uploads/hero-1.jpg"
                        value={slide.image_url ?? ''}
                        onChange={(e) => handleSlideChange(slide.id, 'image_url', e.target.value)}
                      />
                    </div>
                    <div className="flex flex-col gap-[6px]">
                      <label className={LABEL_CLASS}>Sort Order</label>
                      <input
                        type="number"
                        min={1}
                        className={DASH_INPUT_CLASS}
                        value={slide.sort_order ?? 1}
                        onChange={(e) => handleSlideChange(slide.id, 'sort_order', e.target.value)}
                      />
                    </div>
                    <div className="flex flex-col gap-[6px]">
                      <label className={LABEL_CLASS}>Primary Button Text</label>
                      <input
                        type="text"
                        className={DASH_INPUT_CLASS}
                        value={slide.primary_btn_text ?? ''}
                        onChange={(e) =>
                          handleSlideChange(slide.id, 'primary_btn_text', e.target.value)
                        }
                      />
                    </div>
                    <div className="flex flex-col gap-[6px]">
                      <label className={LABEL_CLASS}>Primary Button Link</label>
                      <input
                        type="text"
                        className={DASH_INPUT_CLASS}
                        value={slide.primary_btn_link ?? ''}
                        onChange={(e) =>
                          handleSlideChange(slide.id, 'primary_btn_link', e.target.value)
                        }
                      />
                    </div>
                    <div className="flex flex-col gap-[6px]">
                      <label className={LABEL_CLASS}>Secondary Button Text</label>
                      <input
                        type="text"
                        className={DASH_INPUT_CLASS}
                        value={slide.secondary_btn_text ?? ''}
                        onChange={(e) =>
                          handleSlideChange(slide.id, 'secondary_btn_text', e.target.value)
                        }
                      />
                    </div>
                    <div className="flex flex-col gap-[6px]">
                      <label className={LABEL_CLASS}>Secondary Button Link</label>
                      <input
                        type="text"
                        className={DASH_INPUT_CLASS}
                        value={slide.secondary_btn_link ?? ''}
                        onChange={(e) =>
                          handleSlideChange(slide.id, 'secondary_btn_link', e.target.value)
                        }
                      />
                    </div>
                  </div>

                  <div className="mt-[20px] flex justify-end">
                    <button
                      type="button"
                      className={SAVE_BTN_CLASS}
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
          <form className={CARD_CLASS} onSubmit={handleSaveVisionMission}>
            <div className={CARD_HEAD_CLASS}>
              <h2 className="m-0 text-[17px] font-bold text-[var(--text-primary)]">
                Our Vision &amp; Mission
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-[16px] min-[901px]:grid-cols-2">
              <div className="flex flex-col gap-[6px]">
                <label className={LABEL_CLASS}>Section Title</label>
                <input
                  type="text"
                  className={DASH_INPUT_CLASS}
                  value={visionMission.section_title}
                  onChange={(e) =>
                    setVisionMission((prev) => ({ ...prev, section_title: e.target.value }))
                  }
                />
              </div>
              <div className="flex flex-col gap-[6px]">
                <label className={LABEL_CLASS}>Section Subtitle</label>
                <input
                  type="text"
                  className={DASH_INPUT_CLASS}
                  value={visionMission.section_subtitle}
                  onChange={(e) =>
                    setVisionMission((prev) => ({ ...prev, section_subtitle: e.target.value }))
                  }
                />
              </div>

              <div className="flex flex-col gap-[6px]">
                <label className={LABEL_CLASS}>Vision Title</label>
                <input
                  type="text"
                  className={DASH_INPUT_CLASS}
                  value={visionMission.vision_title}
                  onChange={(e) =>
                    setVisionMission((prev) => ({ ...prev, vision_title: e.target.value }))
                  }
                />
              </div>
              <div className="flex flex-col gap-[6px]">
                <label className={LABEL_CLASS}>Vision Image URL</label>
                <input
                  type="text"
                  className={DASH_INPUT_CLASS}
                  placeholder="/uploads/vision.jpg"
                  value={visionMission.vision_image_url}
                  onChange={(e) =>
                    setVisionMission((prev) => ({ ...prev, vision_image_url: e.target.value }))
                  }
                />
              </div>
              <div className="flex flex-col gap-[6px] min-[901px]:col-span-full">
                <label className={LABEL_CLASS}>Vision Description</label>
                <textarea
                  rows={3}
                  className={`${DASH_INPUT_CLASS} min-h-[76px] resize-y`}
                  value={visionMission.vision_description}
                  onChange={(e) =>
                    setVisionMission((prev) => ({ ...prev, vision_description: e.target.value }))
                  }
                />
              </div>

              <div className="flex flex-col gap-[6px]">
                <label className={LABEL_CLASS}>Mission Title</label>
                <input
                  type="text"
                  className={DASH_INPUT_CLASS}
                  value={visionMission.mission_title}
                  onChange={(e) =>
                    setVisionMission((prev) => ({ ...prev, mission_title: e.target.value }))
                  }
                />
              </div>
              <div className="flex flex-col gap-[6px]">
                <label className={LABEL_CLASS}>Mission Image URL</label>
                <input
                  type="text"
                  className={DASH_INPUT_CLASS}
                  placeholder="/uploads/mission.jpg"
                  value={visionMission.mission_image_url}
                  onChange={(e) =>
                    setVisionMission((prev) => ({ ...prev, mission_image_url: e.target.value }))
                  }
                />
              </div>
              <div className="flex flex-col gap-[6px] min-[901px]:col-span-full">
                <label className={LABEL_CLASS}>Mission Description</label>
                <textarea
                  rows={3}
                  className={`${DASH_INPUT_CLASS} min-h-[76px] resize-y`}
                  value={visionMission.mission_description}
                  onChange={(e) =>
                    setVisionMission((prev) => ({ ...prev, mission_description: e.target.value }))
                  }
                />
              </div>
            </div>

            <div className="mt-[20px] flex justify-end">
              <button
                type="submit"
                className={SAVE_BTN_CLASS}
                disabled={savingKey === 'vision-mission'}
              >
                {savingKey === 'vision-mission' ? 'Saving...' : 'Save Vision & Mission'}
              </button>
            </div>
          </form>
        )}

        {/* TRUSTED BRANDS TAB */}
        {activeTab === 'brands' && (
          <div className="grid grid-cols-1 gap-[20px] min-[901px]:grid-cols-2">
            {brands.length === 0 ? (
              <div className="col-span-full rounded-[12px] border border-dashed border-[var(--border-subtle)] bg-[var(--bg-page)] p-[28px] text-center text-[14.5px] text-[var(--text-muted)]">
                No trusted brands loaded yet. Ensure your backend is running at{' '}
                <code>{getApiBaseUrl()}</code> and click Refresh Data.
              </div>
            ) : (
              brands.map((brand) => (
                <div key={brand.id} className={CARD_CLASS}>
                  <div className={CARD_HEAD_CLASS}>
                    <h2 className="m-0 text-[17px] font-bold text-[var(--text-primary)]">
                      #{brand.sort_order} — {brand.name}
                    </h2>
                    <label className="inline-flex cursor-pointer items-center gap-[7px] text-[13.5px] font-medium text-[var(--text-primary)]">
                      <input
                        type="checkbox"
                        checked={Boolean(brand.is_active)}
                        onChange={(e) => handleBrandChange(brand.id, 'is_active', e.target.checked)}
                      />
                      <span>Active</span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 gap-[16px] min-[901px]:grid-cols-2">
                    <div className="flex flex-col gap-[6px]">
                      <label className={LABEL_CLASS}>Brand Name</label>
                      <input
                        type="text"
                        className={DASH_INPUT_CLASS}
                        value={brand.name ?? ''}
                        onChange={(e) => handleBrandChange(brand.id, 'name', e.target.value)}
                      />
                    </div>
                    <div className="flex flex-col gap-[6px]">
                      <label className={LABEL_CLASS}>Sort Order</label>
                      <input
                        type="number"
                        min={1}
                        className={DASH_INPUT_CLASS}
                        value={brand.sort_order ?? 1}
                        onChange={(e) => handleBrandChange(brand.id, 'sort_order', e.target.value)}
                      />
                    </div>
                    <div className="flex flex-col gap-[6px] min-[901px]:col-span-full">
                      <label className={LABEL_CLASS}>Logo URL</label>
                      <input
                        type="text"
                        className={DASH_INPUT_CLASS}
                        placeholder="/uploads/toshiba.png"
                        value={brand.logo_url ?? ''}
                        onChange={(e) => handleBrandChange(brand.id, 'logo_url', e.target.value)}
                      />
                    </div>
                    <div className="flex flex-col gap-[6px] min-[901px]:col-span-full">
                      <label className={LABEL_CLASS}>Website URL</label>
                      <input
                        type="text"
                        className={DASH_INPUT_CLASS}
                        placeholder="https://www.toshiba.com"
                        value={brand.website_url ?? ''}
                        onChange={(e) =>
                          handleBrandChange(brand.id, 'website_url', e.target.value)
                        }
                      />
                    </div>
                  </div>

                  <div className="mt-[20px] flex justify-end">
                    <button
                      type="button"
                      className={SAVE_BTN_CLASS}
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
