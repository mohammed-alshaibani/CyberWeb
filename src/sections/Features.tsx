import SectionHeader from '@/components/SectionHeader';
import CyberCard from '@/components/CyberCard';
import { Cpu, Lock, Gauge, Satellite, Eye, Radio } from 'lucide-react';

const features = [
  {
    icon: Cpu,
    title: 'معالجة كمومية',
    description: 'أنظمة حوسبة فائقة السرعة تعالج البيانات بوتيرة لا تُقارن مع البنى التقليدية.',
  },
  {
    icon: Lock,
    title: 'تشفير فولاذي',
    description: 'طبقات حماية متعددة تعطل أي محاولة اختراق قبل أن تصل إلى البوابة الأولى.',
  },
  {
    icon: Gauge,
    title: 'استجابة فورية',
    description: 'زمن استجابة يقاس بالميكروثانية. لا تأخير، لا اختناق، لا حدود.',
  },
  {
    icon: Satellite,
    title: 'شبكة عالمية',
    description: 'عُقد موزعة عبر القارات تضمن توفراً مستمراً واتصالاً لا ينقطع.',
  },
  {
    icon: Eye,
    title: 'رؤية ذكية',
    description: 'تحليلات تنبؤية تعطيك رؤية واضحة للمستقبل قبل أن يحدث.',
  },
  {
    icon: Radio,
    title: 'اتصال آمن',
    description: 'قنوات مشفرة من طرف إلى طرف تضمن سرية مطلقة لكل بايت من البيانات.',
  },
];

export default function Features() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 circuit-bg opacity-30" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="القدرات"
          title="أسلحة رقمية متقدمة"
          description="أدوات مصممة للعصر الجديد. لا حدود، لا قيود، لا تنازلات."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <CyberCard
              key={index}
              variant="default"
              className={index === 1 || index === 4 ? 'md:translate-y-4' : ''}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center border border-cyber-border text-cyber-accent hover:text-cyber-accentSecondary hover:border-cyber-accentSecondary hover:shadow-neon-secondary transition-all duration-200">
                  <feature.icon className="w-6 h-6" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-orbitron text-lg font-bold uppercase tracking-wide text-cyber-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-cyber-mutedForeground text-sm leading-relaxed tracking-wide">
                    {feature.description}
                  </p>
                </div>
              </div>
            </CyberCard>
          ))}
        </div>
      </div>
    </section>
  );
}
