// Defines the dynamic fields shown for each card type in the Validate Card modal.
// Each card uses a schema that mirrors how the real card is redeemed.
//
//  - bank        (5 fields): Amount, Currency, Card Number, Expiry, CVV
//                  → Visa/Mastercard/Amex prepaid cards
//  - cardPin     (4 fields): Amount, Currency, Card Number, PIN
//                  → most retail cards (Nike, Adidas, Starbucks, Sephora, Target...)
//  - redemption  (3 fields): Amount, Currency, Redemption Code
//                  → single-code cards (Amazon, Steam, Apple, Google Play...)

const CURRENCIES = ['USD', 'EUR', 'GBP', 'CAD', 'AUD']

const bankSchema = {
  kind: 'bank',
  fields: [
    { name: 'amount',      label: 'Amount',      type: 'number', placeholder: 'Enter amount', required: true },
    { name: 'currency',    label: 'Currency',    type: 'select', required: true, options: CURRENCIES },
    { name: 'card_number', label: 'Card Number', type: 'cc',     placeholder: '1234 5678 9012 3456', required: true },
    { name: 'expiry',      label: 'Expiry Date', type: 'expiry', placeholder: 'MM/YY', required: true },
    { name: 'cvv',         label: 'CVV',         type: 'cvv',    placeholder: '123', required: true },
  ],
}

const cardPinSchema = {
  kind: 'cardPin',
  fields: [
    { name: 'amount',      label: 'Amount',      type: 'number',     placeholder: 'Enter amount', required: true },
    { name: 'currency',    label: 'Currency',    type: 'select',     required: true, options: CURRENCIES },
    { name: 'card_number', label: 'Card Number', type: 'retailCard', placeholder: 'Enter 13-19 digit card number', required: true },
    { name: 'card_pin',    label: 'PIN',         type: 'pin',        placeholder: '4-8 digit PIN', required: true },
  ],
}

const redemptionSchema = {
  kind: 'redemption',
  fields: [
    { name: 'amount',          label: 'Amount',          type: 'number', placeholder: 'Enter amount', required: true },
    { name: 'currency',        label: 'Currency',        type: 'select', required: true, options: CURRENCIES },
    { name: 'redemption_code', label: 'Redemption Code', type: 'code',   placeholder: 'Enter redemption code', required: true },
  ],
}

// Visa/Mastercard/Amex prepaid — full card fields
const bankCards = ['Amex', 'Mastercard', 'TT Visa', 'Vanilla Visa', 'Visa Silvery White', 'Walmart Visa']

// Retail cards that use Card Number + PIN (printed on back of physical card)
const cardPinCards = [
  'Nike', 'Adidas', 'Starbucks', 'Sephora', 'Target', 'Walmart',
  'Nordstrom', 'Nordstorm', 'Mcdonald',
]

// Pure single-code redemption (everything else)
// Amazon, Apple, GooglePlay, Spotify, Netflix, Steam, Xbox, Playstation,
// eBay, Uber, Airbnb, RazerGold
export const cardSchemas = (() => {
  const map = {}
  const names = [
    'Adidas','Airbnb','Amazon','Amex','Apple','eBay','GooglePlay','Mastercard','Mcdonald',
    'Netflix','Nike','Nordstrom','Playstation','RazerGold','Sephora','Spotify','Starbucks',
    'Steam','Target','TT Visa','Uber','Vanilla Visa','Visa Silvery White','Walmart',
    'Walmart Visa','Nordstorm','Xbox',
  ]
  names.forEach((n) => {
    if (bankCards.includes(n)) map[n] = bankSchema
    else if (cardPinCards.includes(n)) map[n] = cardPinSchema
    else map[n] = redemptionSchema
  })
  return map
})()

export const cardTypeNames = Object.keys(cardSchemas).sort()
