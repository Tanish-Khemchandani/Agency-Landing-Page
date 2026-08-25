import { useState, useEffect } from 'react'
import tkLogo from '../assets/tk-logo.png'

type SplashStage = 'enter' | 'hold' | 'exit'

interface SplashScreenProps {
  onFinish: () => void
}

export default function SplashScreen({ onFinish }: SplashScreenProps) {
  const [stage, setStage] = useState<SplashStage>('enter')
  const [typed, setTyped] = useState('')
  const fullText = 'Agency.ai'

  useEffect(() => {
    let i = 0
    const typeTimer = setInterval(() => {
      i++
      setTyped(fullText.slice(0, i))
      if (i >= fullText.length) {
        clearInterval(typeTimer)
        setTimeout(() => setStage('hold'), 250)
      }
    }, 70)
    return () => clearInterval(typeTimer)
  }, [])

  useEffect(() => {
    if (stage === 'hold') {
      const holdTimer = setTimeout(() => setStage('exit'), 550)
      return () => clearTimeout(holdTimer)
    }
    if (stage === 'exit') {
      const exitTimer = setTimeout(() => onFinish(), 600)
      return () => clearTimeout(exitTimer)
    }
  }, [stage, onFinish])

  return (
    <div
      style={{ backgroundColor: '#030712' }}
      className={`fixed inset-0 z-[100] flex items-center justify-center transition-opacity duration-500 ease-in-out ${
        stage === 'exit' ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex items-center gap-7">
        <svg
          width="96"
          height="72"
          viewBox="0 0 41 30"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0 animate-[fadeInUp_0.5s_ease-out] drop-shadow-[0_0_24px_rgba(80,68,229,0.5)]"
        >
          <path d="M13.2371 0H31.2418L18.0047 19.62H0L13.2371 0Z" fill="#147AFF" />
          <path
            d="M14.0333 21.4396L8.90625 29.0389H27.765L41.0021 9.41895H27.0832L18.9731 21.4396H14.0333Z"
            fill="#5044E5"
          />
        </svg>

        <span className="text-7xl md:text-8xl font-bold tracking-tight text-white">
          {typed.replace('.ai', '')}
          {typed.includes('.ai') && (
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#147AFF] to-[#5044E5]">
              .ai
            </span>
          )}
          <span className="inline-block w-1 h-16 md:h-20 ml-1.5 bg-indigo-400 align-middle animate-pulse" />
        </span>

        <span
          className={`text-gray-600 text-4xl md:text-5xl font-light select-none transition-opacity duration-300 ${
            stage !== 'enter' ? 'opacity-100' : 'opacity-0'
          }`}
        >
          ×
        </span>

        <img
          src={tkLogo}
          alt="TK logo"
          className={`h-24 md:h-28 w-auto transition-all duration-500 drop-shadow-[0_0_24px_rgba(220,38,38,0.35)] ${
            stage !== 'enter' ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
          }`}
        />
      </div>
    </div>
  )
}
