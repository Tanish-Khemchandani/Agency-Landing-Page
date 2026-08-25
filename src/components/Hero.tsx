import { useEffect, useState } from 'react'

const avatarColors = ['#f97316', '#6366f1', '#10b981', '#ef4444']
const avatarLetters = ['A', 'B', 'C', 'D']

export default function Hero() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100)
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="pt-32 pb-16 text-center px-6 bg-white dark:bg-gray-900 relative overflow-hidden min-h-screen flex flex-col items-center justify-center">

      {/* Background blobs */}
      <div className="glow-blob w-96 h-96 bg-indigo-200 dark:bg-indigo-900 opacity-30" style={{ top: '10%', left: '10%' }}></div>
      <div className="glow-blob w-72 h-72 bg-purple-200 dark:bg-purple-900 opacity-20" style={{ bottom: '20%', right: '10%', animationDelay: '2s' }}></div>
      <div className="glow-blob w-56 h-56 bg-blue-200 dark:bg-blue-900 opacity-20" style={{ top: '40%', right: '20%', animationDelay: '4s' }}></div>

      {/* Avatars pill */}
      <div
        className={`inline-flex items-center gap-2 bg-gray-100 dark:bg-gray-800 rounded-full px-4 py-2 mb-6 transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}
        style={{ transitionDelay: '0.1s' }}
      >
        <div className="flex -space-x-2">
          {avatarColors.map((c, i) => (
            <div
              key={i}
              className="w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold"
              style={{ backgroundColor: c }}
            >
              {avatarLetters[i]}
            </div>
          ))}
        </div>
        <span className="text-xs text-gray-600 dark:text-gray-300 font-medium">Trusted by 15k+ people</span>
      </div>

      {/* Headline */}
      <h1
        className={`text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-white leading-tight max-w-3xl mx-auto mb-4 transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        style={{ transitionDelay: '0.25s' }}
      >
        Turning imagination into{' '}
        <span className="text-indigo-500 relative">
          digital
          <span className="absolute -bottom-1 left-0 w-full h-1 bg-indigo-200 rounded-full opacity-60"></span>
        </span>{' '}
        impact.
      </h1>

      {/* Subtext */}
      <p
        className={`text-gray-500 dark:text-gray-400 text-base md:text-lg max-w-md mx-auto mb-8 leading-relaxed transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        style={{ transitionDelay: '0.4s' }}
      >
        Creating meaningful connections and turning big ideas into interactive digital experiences.
      </p>

      {/* CTA Buttons */}
      <div
        className={`flex flex-col sm:flex-row gap-4 mb-12 transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        style={{ transitionDelay: '0.5s' }}
      >
        <button
          onClick={() => scrollTo('contact')}
          className="group flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-7 py-3 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-indigo-200"
        >
          Get started
          <span className="btn-arrow">
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </span>
        </button>
        <button
          onClick={() => scrollTo('work')}
          className="flex items-center justify-center gap-2 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 text-sm font-semibold px-7 py-3 rounded-full transition-all duration-300"
        >
          View our work
        </button>
      </div>

      {/* Hero image */}
      <div
        className={`relative max-w-2xl w-full mx-auto transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'}`}
        style={{ transitionDelay: '0.55s' }}
      >
        <div className="absolute inset-0 bg-indigo-300 opacity-20 blur-3xl rounded-3xl transform scale-105 pointer-events-none"></div>

        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100 dark:border-gray-700">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80"
            alt="Team collaborating"
            className="w-full h-72 md:h-96 object-cover object-top"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.style.display = 'none'
              const fallback = target.nextElementSibling as HTMLElement | null
              if (fallback) fallback.style.display = 'flex'
            }}
          />
          <div className="hidden w-full h-72 md:h-96 bg-gradient-to-br from-indigo-50 to-blue-100 items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg width="36" height="36" fill="none" viewBox="0 0 24 24" stroke="#6366f1" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
              </div>
              <p className="text-gray-500 text-sm">Team at work</p>
            </div>
          </div>
        </div>

        {/* Floating badge - top right */}
        <div
          className="absolute -top-4 -right-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg px-4 py-2 flex items-center gap-2 border border-gray-100 dark:border-gray-700"
          style={{ animation: 'float 4s ease-in-out infinite' }}
        >
          <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#10b981" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
            </svg>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-800 dark:text-white">+127%</p>
            <p className="text-xs text-gray-400">Growth</p>
          </div>
        </div>

        {/* Floating badge - bottom left */}
        <div
          className="absolute -bottom-4 -left-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg px-4 py-2 flex items-center gap-2 border border-gray-100 dark:border-gray-700"
          style={{ animation: 'float 5s ease-in-out infinite', animationDelay: '1.5s' }}
        >
          <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#6366f1" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>
            </svg>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-800 dark:text-white">4.9 Rating</p>
            <p className="text-xs text-gray-400">500+ Reviews</p>
          </div>
        </div>

      </div>
    </section>
  )
}
