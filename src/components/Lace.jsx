export function Doily({ className = '' }) {
  return <img src="/doily.svg" className={`lace-deco ${className}`} alt="" aria-hidden="true" />
}

export function LaceStrip({ className = '' }) {
  return <img src="/lace-strip.svg" className={`lace-trim ${className}`} alt="" aria-hidden="true" />
}
