import { useState } from 'react'

const services = [
  {
    icon: (
      <svg width="34" height="34" fill="none" viewBox="0 0 24 24" stroke="#6366f1" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"/>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"/>
      </svg>
    ),
    title: 'Advertising',
    desc: 'Data-driven ad campaigns across Google, Meta, and more — designed to maximize ROI and reach the right audience at the right time.',
    delay: 'delay-100',
  },
  {
    icon: (
      <svg width="34" height="34" fill="none" viewBox="0 0 24 24" stroke="#6366f1" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
      </svg>
    ),
    title: 'Content Marketing',
    desc: 'Strategic content that educates, entertains, and converts — from blog posts and newsletters to full-scale inbound marketing funnels.',
    delay: 'delay-200',
  },
  {
    icon: (
      <svg width="34" height="34" fill="none" viewBox="0 0 24 24" stroke="#6366f1" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
      </svg>
    ),
    title: 'Content Writing',
    desc: 'Compelling copy tailored to your brand voice — from landing pages and product descriptions to long-form articles that rank and resonate.',
    delay: 'delay-300',
  },
  {
    icon: (
      <svg width="34" height="34" fill="none" viewBox="0 0 24 24" stroke="#1DA1F2" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/>
      </svg>
    ),
    title: 'Social Media',
    desc: 'End-to-end social media management — strategy, creative content, scheduling, and community engagement that grows your online presence.',
    delay: 'delay-400',
  },
]

export default function Services() {
  const [selectedService, setSelectedService] = useState('Content Marketing')

  return (
    <section id="services" className="py-24 px-6 bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-3 reveal">
            How can we help?
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm max-w-xs mx-auto reveal delay-100">
            From strategy to execution, we craft digital solutions that move your business forward.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          {services.map((s) => (
            <div key={s.title} className={`reveal ${s.delay} h-full`}>
              <button
                onClick={() => setSelectedService(s.title)}
                className={`card-hover rounded-2xl p-6 flex gap-4 w-full h-full cursor-pointer transition-all duration-300 text-left ${selectedService === s.title ? 'service-card-active' : 'border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-indigo-200 dark:hover:border-indigo-800'}`}
              >
                <div className={`w-16 h-16 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${selectedService === s.title ? 'bg-indigo-100' : 'bg-gray-50 dark:bg-gray-700'}`}>
                  {s.icon}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-1.5">{s.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
