/**
 * The app's signature visual: a heartbeat/EKG line that draws itself in,
 * then loops a gentle pulse. Used in the header, sidebar and landing hero
 * so the "vital sign" motif ties the whole product together.
 */
export default function PulseLogo({ size = 36, className = '' }) {
  return (
    <div
      className={`relative flex items-center justify-center rounded-xl bg-gradient-to-br from-clinic-600 to-vital-600 shadow-sm shadow-clinic-900/10 ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        width={size * 0.62}
        height={size * 0.62}
        fill="none"
      >
        <path
          d="M4 34h9l4-12 7 22 6-16 4 6h26"
          stroke="white"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="340"
          className="animate-pulse-line"
        />
      </svg>
    </div>
  )
}
