// Own mark: an equaliser in a rounded square. Deliberately unlike any streaming brand.
export default function Logo({ className = 'size-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="var(--color-accent)" />
      <rect x="8.2" y="13" width="3.6" height="12" rx="1.8" fill="#000" />
      <rect x="14.2" y="7" width="3.6" height="18" rx="1.8" fill="#000" />
      <rect x="20.2" y="10" width="3.6" height="15" rx="1.8" fill="#000" />
    </svg>
  )
}
