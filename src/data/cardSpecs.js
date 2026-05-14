// Per-card real-world format rules. The Validate Card modal uses these
// to determine the exact length/pattern of each field so it can flag
// wrong card numbers, PINs and redemption codes accurately.
//
// `digits`  → exact number of digits required.
// `len`     → exact total length of an alphanumeric code (after stripping spaces/dashes).
// `range`   → [min, max] for variable-length fields.
// `pattern` → optional explicit regex (matched against stripped uppercase code).

export const cardSpecs = {
  // ── Bank-style prepaid Visa / Mastercard / Amex ──
  'Amex':                { card_number: { digits: 15 }, cvv: { digits: 4 } },
  'Mastercard':          { card_number: { digits: 16 }, cvv: { digits: 3 } },
  'TT Visa':             { card_number: { digits: 16 }, cvv: { digits: 3 } },
  'Vanilla Visa':        { card_number: { digits: 16 }, cvv: { digits: 3 } },
  'Visa Silvery White':  { card_number: { digits: 16 }, cvv: { digits: 3 } },
  'Walmart Visa':        { card_number: { digits: 16 }, cvv: { digits: 3 } },

  // ── Card-number + PIN retail cards ──
  'Nike':       { card_number: { digits: 19 }, card_pin: { digits: 4 } },
  'Adidas':     { card_number: { digits: 19 }, card_pin: { digits: 6 } },
  'Starbucks':  { card_number: { digits: 16 }, card_pin: { digits: 8 } },
  'Sephora':    { card_number: { digits: 16 }, card_pin: { digits: 4 } },
  'Target':     { card_number: { digits: 15 }, card_pin: { digits: 4 } },
  'Walmart':    { card_number: { digits: 16 }, card_pin: { digits: 4 } },
  'Nordstrom':  { card_number: { digits: 16 }, card_pin: { digits: 4 } },
  'Nordstorm':  { card_number: { digits: 16 }, card_pin: { digits: 4 } },
  'Mcdonald':   { card_number: { digits: 16 }, card_pin: { digits: 4 } },

  // ── Single-code redemption ──
  'Amazon':      { redemption_code: { range: [14, 15], pattern: /^[A-Z0-9]{14,15}$/ } },
  'Apple':       { redemption_code: { len: 16,  pattern: /^[A-Z0-9]{16}$/ } },
  'GooglePlay':  { redemption_code: { len: 20,  pattern: /^[A-Z0-9]{20}$/ } },
  'Steam':       { redemption_code: { len: 15,  pattern: /^[A-Z0-9]{15}$/ } },
  'Xbox':        { redemption_code: { len: 25,  pattern: /^[A-Z0-9]{25}$/ } },
  'Playstation': { redemption_code: { len: 12,  pattern: /^[A-Z0-9]{12}$/ } },
  'Netflix':     { redemption_code: { len: 11,  pattern: /^[A-Z0-9]{11}$/ } },
  'Spotify':     { redemption_code: { len: 10,  pattern: /^[A-Z0-9]{10}$/ } },
  'eBay':        { redemption_code: { len: 13,  pattern: /^[A-Z0-9]{13}$/ } },
  'Uber':        { redemption_code: { range: [8, 13],  pattern: /^[A-Z0-9]{8,13}$/ } },
  'Airbnb':      { redemption_code: { range: [10, 15], pattern: /^[A-Z0-9]{10,15}$/ } },
  'RazerGold':   { redemption_code: { digits: 16 } },
}

// Build a human-readable description for placeholder + error message hint.
export function describeSpec(spec) {
  if (!spec) return ''
  if (spec.digits) return `${spec.digits} digits`
  if (spec.len)    return `${spec.len} characters`
  if (spec.range)  return `${spec.range[0]}-${spec.range[1]} characters`
  return ''
}

// Run validation for a specific field on a specific card.
// Returns null if valid, or an error string.
export function validateField(cardName, fieldName, rawValue) {
  const spec = cardSpecs[cardName]?.[fieldName]
  if (!spec) return null

  const stripped = String(rawValue || '').replace(/[\s-]/g, '').toUpperCase()

  if (spec.digits != null) {
    if (!/^\d+$/.test(stripped)) return `${labelFor(fieldName)} must be numeric.`
    if (stripped.length !== spec.digits) return `${labelFor(fieldName)} must be exactly ${spec.digits} digits for this card.`
  }
  if (spec.len != null) {
    if (stripped.length !== spec.len) return `${labelFor(fieldName)} must be exactly ${spec.len} characters for this card.`
  }
  if (spec.range != null) {
    const [min, max] = spec.range
    if (stripped.length < min || stripped.length > max) {
      return `${labelFor(fieldName)} must be between ${min} and ${max} characters for this card.`
    }
  }
  if (spec.pattern && !spec.pattern.test(stripped)) {
    return `${labelFor(fieldName)} format is invalid for this card.`
  }
  return null
}

function labelFor(name) {
  switch (name) {
    case 'card_number':     return 'Card number'
    case 'card_pin':        return 'PIN'
    case 'cvv':             return 'CVV'
    case 'redemption_code': return 'Redemption code'
    default:                return name
  }
}
