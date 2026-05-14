// Defines the dynamic fields shown for each card type in the Validate Card modal.
// `kind` controls how the form renders. Each card name maps to a schema.

const visaSchema = {
  kind: 'bank',
  fields: [
    { name: 'amount',       label: 'Amount',       type: 'number', placeholder: 'Enter amount', required: true },
    { name: 'currency',     label: 'Currency',     type: 'select', required: true, options: ['USD', 'EUR', 'GBP', 'CAD', 'AUD'] },
    { name: 'card_number',  label: 'Card Number',  type: 'cc',     placeholder: '1234 5678 9012 3456', required: true },
    { name: 'expiry',       label: 'Expiry Date',  type: 'expiry', placeholder: 'MM/YY', required: true },
    { name: 'cvv',          label: 'CVV',          type: 'cvv',    placeholder: '123', required: true },
  ],
}

const redemptionSchema = {
  kind: 'redemption',
  fields: [
    { name: 'amount',          label: 'Amount',         type: 'number', placeholder: 'Enter amount', required: true },
    { name: 'currency',        label: 'Currency',       type: 'select', required: true, options: ['USD', 'EUR', 'GBP', 'CAD', 'AUD'] },
    { name: 'redemption_code', label: 'Redemption Code', type: 'text', placeholder: 'Enter redemption code', required: true },
  ],
}

const pinSchema = {
  kind: 'pin',
  fields: [
    { name: 'amount',   label: 'Amount',   type: 'number', placeholder: 'Enter amount', required: true },
    { name: 'currency', label: 'Currency', type: 'select', required: true, options: ['USD', 'EUR', 'GBP', 'CAD', 'AUD'] },
    { name: 'card_pin', label: 'Card PIN', type: 'text',   placeholder: 'Enter PIN', required: true },
  ],
}

// Visa/Mastercard/Amex style cards use full bank-style fields
const bankCards = ['Amex', 'Mastercard', 'TT Visa', 'Vanilla Visa', 'Visa Silvery White', 'Walmart Visa']

// PIN-based redemption cards
const pinCards = ['Starbucks', 'Mcdonald', 'Sephora']

// Everything else uses redemption-code style
export const cardSchemas = (() => {
  const map = {}
  const names = [
    'Adidas','Airbnb','Amazon','Amex','Apple','eBay','GooglePlay','Mastercard','Mcdonald',
    'Netflix','Nike','Nordstrom','Playstation','RazerGold','Sephora','Spotify','Starbucks',
    'Steam','Target','TT Visa','Uber','Vanilla Visa','Visa Silvery White','Walmart',
    'Walmart Visa','Nordstorm','Xbox'
  ]
  names.forEach(n => {
    if (bankCards.includes(n)) map[n] = visaSchema
    else if (pinCards.includes(n)) map[n] = pinSchema
    else map[n] = redemptionSchema
  })
  return map
})()

export const cardTypeNames = Object.keys(cardSchemas).sort()
