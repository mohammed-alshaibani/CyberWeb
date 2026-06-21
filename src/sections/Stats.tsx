const stats = [
  { value: '99.99%', label: 'وقت التشغيل' },
  { value: '0.4ms', label: 'زمن الاستجابة' },
  { value: '2.4PB', label: 'البيانات المُعالجة' },
  { value: '128K', label: 'العُقد النشطة' },
];

export default function Stats() {
  return (
    <section className="relative py-16 border-y border-cyber-border bg-cyber-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-cyber-border divide-x-reverse">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center py-8 lg:py-0 px-6"
            >
              <span className="font-orbitron text-3xl md:text-4xl font-black text-cyber-accent neon-text">
                {stat.value}
              </span>
              <span className="mt-2 font-tech text-xs uppercase tracking-[0.2em] text-cyber-mutedForeground">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
