export default function Spinner({ size = 20, className = '' }) {
  return (
    <span
      className={`inline-block rounded-full border-2 border-white/30 border-t-white animate-spin ${className}`}
      style={{ width: size, height: size }}
      aria-label="Loading"
      role="status"
    />
  )
}
