const TOKEN_STORAGE_KEY = 'mgt_admin_token'
const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'https://mgt-backend-uxfu.onrender.com/api'
).replace(/\/+$/, '')

export function getApiBaseUrl() {
  return API_BASE_URL
}

export function getStoredToken() {
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY) || ''
  } catch {
    return ''
  }
}

export function setStoredToken(token) {
  try {
    if (token) {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, token)
    } else {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY)
    }
  } catch {
    // Ignore storage failures
  }
}

export function clearStoredToken() {
  setStoredToken('')
}

export function resolveAssetUrl(assetPath) {
  if (!assetPath) return ''
  if (/^https?:\/\//i.test(assetPath) || assetPath.startsWith('data:')) {
    return assetPath
  }
  try {
    return new URL(assetPath, `${API_BASE_URL}/`).href
  } catch {
    const normalized = assetPath.startsWith('/') ? assetPath : `/${assetPath}`
    return `${API_BASE_URL}${normalized}`
  }
}

async function apiRequest(path, { method = 'GET', body, token } = {}) {
  const url = `${API_BASE_URL}${path}`
  const headers = {}

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  let response
  try {
    response = await fetch(url, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    const networkError = new Error(
      'Unable to reach the server right now. Please try again in a moment.'
    )
    networkError.isNetworkError = true
    throw networkError
  }

  let data = null
  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok || (data && data.success === false)) {
    const message =
      data?.message || data?.error || `Request failed with status ${response.status}`
    const error = new Error(message)
    error.status = response.status
    throw error
  }

  return data
}

export async function loginAdmin({ email, password }) {
  const res = await apiRequest('/admin/login', {
    method: 'POST',
    body: { email, password },
  })
  if (!res?.token) {
    throw new Error('Authentication succeeded but no token was returned.')
  }
  setStoredToken(res.token)
  return res.token
}

export async function fetchHomeSections() {
  const res = await apiRequest('/home', { method: 'GET' })
  return res?.data || null
}

export async function updateHeroSlide(id, payload, token) {
  return apiRequest(`/home/hero-slides/${id}`, {
    method: 'PUT',
    body: payload,
    token,
  })
}

export async function updateVisionMission(payload, token) {
  return apiRequest('/home/vision-mission', {
    method: 'PUT',
    body: payload,
    token,
  })
}

export async function updateTrustedBrand(id, payload, token) {
  return apiRequest(`/home/trusted-brands/${id}`, {
    method: 'PUT',
    body: payload,
    token,
  })
}
