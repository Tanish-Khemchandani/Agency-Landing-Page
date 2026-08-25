const companies = [
  { name: 'Coinbase', color: '#0052FF', style: 'font-bold' },
  { name: 'Google', color: '#4285F4', style: 'font-bold' },
  { name: 'Rakuten', color: '#BF0000', style: 'font-bold' },
  { name: 'Microsoft', color: '#00A4EF', style: 'font-bold' },
  { name: 'Airbnb', color: '#FF5A5F', style: 'font-bold' },
  { name: 'Zoom', color: '#2D8CFF', style: 'font-bold' },
]

export default function TrustedBy() {
  const doubled = [...companies, ...companies]

  return (
    <section className="py-12 overflow-hidden border-gray-100 bg-gray-50 dark:bg-gray-800 border-y dark:border-gray-700">
      <p className="mb-6 text-xs font-semibold tracking-widest text-center text-gray-400 uppercase reveal">
        Trusted by Leading Companies
      </p>

      <div className="marquee-wrapper">
        <div className="marquee-track">
          {doubled.map((c, i) => (
            <div
              key={i}
              className="flex items-center justify-center mx-10 shrink-0"
            >
              <span
                className={`text-xl tracking-tight ${c.style} transition-all duration-300 hover:opacity-100`}
                style={{ color: c.color, opacity: 0.75 }}
              >
                {c.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
