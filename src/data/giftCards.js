import {
  ShoppingCart, CreditCard, Apple, Smartphone, Gamepad2, Music, Film,
  Coffee, Footprints, ShoppingBag, UtensilsCrossed, Car, Home, Building2,
  Target, Zap, Sparkles, Wallet, Award, Tv, Globe, Briefcase, Layers
} from 'lucide-react'

export const giftCards = [
  { slug: 'amazon',        name: 'Amazon',        rating: 4.8, reviews: '5.2k', starting: 25,  icon: ShoppingCart, color: 'from-amber-500 to-orange-500' },
  { slug: 'amex',          name: 'Amex',          rating: 4.9, reviews: '3.8k', starting: 100, icon: CreditCard,   color: 'from-blue-500 to-indigo-600' },
  { slug: 'apple',         name: 'Apple',         rating: 4.9, reviews: '6.1k', starting: 30,  icon: Apple,        color: 'from-slate-700 to-slate-900' },
  { slug: 'ebay',          name: 'eBay',          rating: 4.5, reviews: '2.9k', starting: 25,  icon: Smartphone,   color: 'from-red-500 to-pink-500' },
  { slug: 'googleplay',    name: 'GooglePlay',    rating: 4.8, reviews: '4.2k', starting: 20,  icon: Gamepad2,     color: 'from-emerald-500 to-teal-500' },
  { slug: 'mastercard',    name: 'Mastercard',    rating: 4.9, reviews: '4.5k', starting: 100, icon: CreditCard,   color: 'from-orange-500 to-red-500' },
  { slug: 'nike',          name: 'Nike',          rating: 4.8, reviews: '5.1k', starting: 40,  icon: Footprints,   color: 'from-sky-500 to-blue-600' },
  { slug: 'starbucks',     name: 'Starbucks',     rating: 4.6, reviews: '3.7k', starting: 10,  icon: Coffee,       color: 'from-green-700 to-emerald-700' },
  { slug: 'adidas',        name: 'Adidas',        rating: 4.7, reviews: '4.8k', starting: 40,  icon: Footprints,   color: 'from-zinc-700 to-zinc-900' },
  { slug: 'mcdonald',      name: 'Mcdonald',      rating: 4.6, reviews: '3.2k', starting: 15,  icon: UtensilsCrossed, color: 'from-yellow-500 to-red-500' },
  { slug: 'spotify',       name: 'Spotify',       rating: 4.7, reviews: '4.9k', starting: 15,  icon: Music,        color: 'from-green-500 to-emerald-600' },
  { slug: 'netflix',       name: 'Netflix',       rating: 4.9, reviews: '5.8k', starting: 20,  icon: Film,         color: 'from-red-600 to-red-800' },
  { slug: 'uber',          name: 'Uber',          rating: 4.7, reviews: '5.3k', starting: 35,  icon: Car,          color: 'from-slate-800 to-black' },
  { slug: 'airbnb',        name: 'Airbnb',        rating: 4.8, reviews: '6.2k', starting: 60,  icon: Home,         color: 'from-rose-500 to-pink-600' },
  { slug: 'nordstrom',     name: 'Nordstrom',     rating: 4.8, reviews: '3.9k', starting: 50,  icon: Building2,    color: 'from-neutral-700 to-neutral-900' },
  { slug: 'playstation',   name: 'Playstation',   rating: 4.8, reviews: '5.7k', starting: 50,  icon: Gamepad2,     color: 'from-blue-700 to-indigo-800' },
  { slug: 'razergold',     name: 'RazerGold',     rating: 4.7, reviews: '3.3k', starting: 20,  icon: Zap,          color: 'from-emerald-500 to-green-700' },
  { slug: 'sephora',       name: 'Sephora',       rating: 4.9, reviews: '5.6k', starting: 30,  icon: Sparkles,     color: 'from-pink-500 to-rose-600' },
  { slug: 'steam',         name: 'Steam',         rating: 4.8, reviews: '6.4k', starting: 30,  icon: Gamepad2,     color: 'from-slate-700 to-indigo-900' },
  { slug: 'tt-visa',       name: 'TT Visa',       rating: 4.9, reviews: '4.1k', starting: 100, icon: CreditCard,   color: 'from-blue-600 to-indigo-700' },
  { slug: 'target',        name: 'Target',        rating: 4.7, reviews: '4.6k', starting: 35,  icon: Target,       color: 'from-red-500 to-red-700' },
  { slug: 'vanilla-visa',  name: 'Vanilla Visa',  rating: 4.9, reviews: '3.5k', starting: 100, icon: CreditCard,   color: 'from-amber-400 to-orange-600' },
  { slug: 'visa-silvery',  name: 'Visa Silvery White', rating: 4.9, reviews: '4.3k', starting: 100, icon: CreditCard, color: 'from-slate-400 to-slate-600' },
  { slug: 'walmart',       name: 'Walmart',       rating: 4.6, reviews: '5.4k', starting: 45,  icon: ShoppingBag,  color: 'from-blue-500 to-yellow-500' },
  { slug: 'walmart-visa',  name: 'Walmart Visa',  rating: 4.9, reviews: '3.6k', starting: 100, icon: CreditCard,   color: 'from-blue-600 to-blue-800' },
  { slug: 'nordstorm',     name: 'Nordstorm',     rating: 4.8, reviews: '4.0k', starting: 50,  icon: Briefcase,    color: 'from-stone-600 to-stone-800' },
  { slug: 'xbox',          name: 'Xbox',          rating: 4.8, reviews: '5.9k', starting: 50,  icon: Target,       color: 'from-green-600 to-green-800' },
]

export const findCardBySlug = (slug) => giftCards.find(c => c.slug === slug)
