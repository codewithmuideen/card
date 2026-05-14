export const isEmpty = (v) => v === undefined || v === null || String(v).trim() === ''

export const isEmail = (v) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || '').trim())

export const isNumber = (v) => !isEmpty(v) && !isNaN(Number(v)) && Number(v) > 0

export const isCardNumber = (v) => {
  const s = String(v || '').replace(/\s+/g, '')
  return /^\d{13,19}$/.test(s)
}

export const isExpiry = (v) => {
  const s = String(v || '').trim()
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(s)) return false
  const [mm, yy] = s.split('/').map(Number)
  const now = new Date()
  const exp = new Date(2000 + yy, mm - 1, 1)
  exp.setMonth(exp.getMonth() + 1)
  return exp > now
}

export const isCVV = (v) => /^\d{3,4}$/.test(String(v || '').trim())

export const formatCardNumber = (v) =>
  String(v || '').replace(/\D/g, '').slice(0, 19).replace(/(\d{4})(?=\d)/g, '$1 ')

export const formatExpiry = (v) => {
  const digits = String(v || '').replace(/\D/g, '').slice(0, 4)
  if (digits.length < 3) return digits
  return digits.slice(0, 2) + '/' + digits.slice(2)
}

// Retail gift card number — typically 13-19 digits with optional spaces/dashes.
export const isRetailCardNumber = (v) => {
  const s = String(v || '').replace(/[\s-]/g, '')
  return /^\d{13,19}$/.test(s)
}

// PIN — most retail gift card PINs are 4-8 digits.
export const isPin = (v) => /^\d{4,8}$/.test(String(v || '').trim())

// Redemption code — alphanumeric, allows dashes/spaces, 8-25 chars total
// (covers Amazon, Steam, Apple, Google Play, Xbox, PSN, etc.)
export const isRedemptionCode = (v) => {
  const s = String(v || '').replace(/[\s-]/g, '').toUpperCase()
  return /^[A-Z0-9]{8,25}$/.test(s)
}

// Format helpers (live as the user types)
export const formatDigits = (v, max) =>
  String(v || '').replace(/\D/g, '').slice(0, max)

export const formatCode = (v, max = 25) =>
  String(v || '').toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, max)
