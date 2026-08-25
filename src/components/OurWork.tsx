const works = [
  {
    title: 'Mobile app marketing',
    desc: 'A full-funnel campaign that drove 40K+ installs in 30 days through targeted social ads and ASO.',
    gradient: 'from-blue-100 via-indigo-100 to-purple-100',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&q=80',
    tag: 'Mobile',
    tagColor: 'bg-blue-100 text-blue-600',
    delay: 'delay-100',
  },
  {
    title: 'Dashboard management',
    desc: 'Built a real-time analytics dashboard that reduced reporting time by 60% for a SaaS startup.',
    gradient: 'from-indigo-100 via-blue-200 to-blue-300',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&q=80',
    tag: 'Analytics',
    tagColor: 'bg-indigo-100 text-indigo-600',
    delay: 'delay-200',
  },
  {
    title: 'Fitness app promotion',
    desc: 'Designed and launched a brand campaign that grew the client\'s Instagram following by 200% in 3 months.',
    gradient: 'from-purple-100 via-pink-100 to-red-100',
    image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=500&q=80',
    tag: 'Health',
    tagColor: 'bg-pink-100 text-pink-600',
    delay: 'delay-300',
  },
]

export default function OurWork() {
  return (
    <section id="work" className="py-24 px-6 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-3 reveal">
            Our latest work
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm max-w-sm mx-auto reveal delay-100">
            Browse our portfolio of immersive digital projects that showcase creativity, performance, and results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {works.map((w) => (
            <div
              key={w.title}
              className={`reveal work-card ${w.delay} rounded-2xl overflow-hidden bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-700 group`}
            >
              <div className={`relative h-48 bg-gradient-to-br ${w.gradient} overflow-hidden`}>
                <img
                  src={w.image}
                  alt={w.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"/>
                <span className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full ${w.tagColor}`}>
                  {w.tag}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 dark:text-white mb-1.5 group-hover:text-indigo-600 transition-colors">{w.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{w.desc}</p>
                <button className="mt-3 text-indigo-500 text-xs font-semibold flex items-center gap-1 group/btn">
                  View project
                  <svg className="transition-transform duration-200 group-hover/btn:translate-x-1" width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
