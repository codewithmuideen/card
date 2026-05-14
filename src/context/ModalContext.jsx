import { createContext, useContext, useState, useCallback, useEffect } from 'react'

const ModalContext = createContext(null)

export function ModalProvider({ children }) {
  const [openModal, setOpenModal] = useState(null) // 'validate' | 'signin' | 'signup' | 'buy' | null
  const [buyCard, setBuyCard] = useState(null) // gift card object for buy modal

  const open = useCallback((name, payload) => {
    if (name === 'buy') setBuyCard(payload || null)
    setOpenModal(name)
  }, [])
  const close = useCallback(() => setOpenModal(null), [])

  useEffect(() => {
    if (openModal) document.body.classList.add('no-scroll')
    else document.body.classList.remove('no-scroll')
    return () => document.body.classList.remove('no-scroll')
  }, [openModal])

  // ESC to close
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [close])

  return (
    <ModalContext.Provider value={{ openModal, open, close, buyCard }}>
      {children}
    </ModalContext.Provider>
  )
}

export const useModal = () => {
  const ctx = useContext(ModalContext)
  if (!ctx) throw new Error('useModal must be used within ModalProvider')
  return ctx
}
