const team = [
  { name: 'Hailey Carter', role: 'CEO & Founder', color: '#f97316', delay: 'delay-100' },
  { name: 'James Nelson', role: 'Art Director', color: '#6366f1', delay: 'delay-200' },
  { name: 'Jessica Morgan', role: 'Web Developer', color: '#10b981', delay: 'delay-300' },
  { name: 'Audrey Bennett', role: 'Marketing & Sales', color: '#f43f5e', delay: 'delay-400' },
  { name: 'Emily Fisher', role: 'Content Strategist', color: '#8b5cf6', delay: 'delay-100' },
  { name: 'Ryan Mitchell', role: 'Content Writer', color: '#0ea5e9', delay: 'delay-200' },
  { name: 'Abigail Brooks', role: 'Motion & Branding', color: '#f59e0b', delay: 'delay-300' },
  { name: 'Aiden Taylor', role: 'Social Media', color: '#14b8a6', delay: 'delay-400' },
]

export default function Team() {
  return (
    <section className="py-24 px-6 bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-3 reveal">
            Meet the team
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm reveal delay-100">
            A passionate team of digital experts dedicated to your brand's success.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {team.map((m) => (
            <div
              key={m.name}
              className={`reveal team-card ${m.delay} flex items-center gap-3 p-3 rounded-xl`}
            >
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-sm"
                style={{ backgroundColor: m.color }}
              >
                {m.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white text-sm leading-tight">{m.name}</p>
                <p className="text-gray-400 text-xs mt-0.5">{m.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
