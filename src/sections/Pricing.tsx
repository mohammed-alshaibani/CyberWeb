import SectionHeader from '@/components/SectionHeader';
import CyberCard from '@/components/CyberCard';
import CyberButton from '@/components/CyberButton';
import { Check, X } from 'lucide-react';

const tiers = [
  {
    name: 'المتسلل',
    price: '0',
    period: 'دائم',
    description: 'للعملاء الذين يريدون اختبار النظام قبل الغوص في الأعماق.',
    features: [
      { text: '5 جيجابايت تخزين', included: true },
      { text: 'واجهة برمجية أساسية', included: true },
      { text: 'دعم المجتمع', included: true },
      { text: 'تشفير قياسي', included: true },
      { text: 'شبكة خاصة', included: false },
      { text: 'دعم على مدار الساعة', included: false },
    ],
    variant: 'default' as const,
    cta: 'ابدأ الآن',
  },
  {
    name: 'الوكيل',
    price: '49',
    period: 'شهرياً',
    description: 'الحزمة المثلى للفرق التي تبني مشاريع ذات نطاق واسع.',
    features: [
      { text: '500 جيجابايت تخزين', included: true },
      { text: 'واجهة برمجية متقدمة', included: true },
      { text: 'أولوية الدعم', included: true },
      { text: 'تشفير عسكري', included: true },
      { text: 'شبكة خاصة', included: true },
      { text: 'دعم على مدار الساعة', included: true },
    ],
    variant: 'holographic' as const,
    cta: 'فعّل البروتوكول',
    highlighted: true,
  },
  {
    name: 'المدير',
    price: '199',
    period: 'شهرياً',
    description: 'تحكم كامل للمؤسسات التي تتطلب بيئة مخصصة وحماية قصوى.',
    features: [
      { text: 'تخزين غير محدود', included: true },
      { text: 'واجهة برمجية مخصصة', included: true },
      { text: 'مدير حساب مخصص', included: true },
      { text: 'تشفير كمومي', included: true },
      { text: 'شبكة خاصة عالمية', included: true },
      { text: 'فريق دعم مخصص', included: true },
    ],
    variant: 'default' as const,
    cta: 'تواصل معنا',
  },
];

export default function Pricing() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="absolute inset-0 gradient-mesh opacity-50" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="الباقات"
          title="اختر بروتوكولك"
          description="ثلاثة مستويات من القوة. اختر ما يناسب مهمتك وارتقِ إلى المستوى التالي."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {tiers.map((tier, index) => (
            <div
              key={index}
              className={tier.highlighted ? 'md:scale-105 md:z-10' : ''}
            >
              <CyberCard variant={tier.variant} className="h-full flex flex-col">
                <div className="mb-6">
                  <h3 className="font-orbitron text-xl font-bold uppercase tracking-wide text-cyber-foreground mb-2">
                    {tier.name}
                  </h3>
                  <p className="text-cyber-mutedForeground text-sm">{tier.description}</p>
                </div>

                <div className="mb-6 pb-6 border-b border-cyber-border">
                  <span className="font-orbitron text-4xl font-black text-cyber-accent">
                    ${tier.price}
                  </span>
                  <span className="font-tech text-xs uppercase tracking-wider text-cyber-mutedForeground mr-2">
                    / {tier.period}
                  </span>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {tier.features.map((feature, fIndex) => (
                    <li
                      key={fIndex}
                      className={`flex items-center gap-3 text-sm font-mono ${
                        feature.included
                          ? 'text-cyber-foreground'
                          : 'text-cyber-mutedForeground line-through'
                      }`}
                    >
                      {feature.included ? (
                        <Check className="w-4 h-4 text-cyber-accent flex-shrink-0" strokeWidth={1.5} />
                      ) : (
                        <X className="w-4 h-4 text-cyber-destructive flex-shrink-0" strokeWidth={1.5} />
                      )}
                      {feature.text}
                    </li>
                  ))}
                </ul>

                <CyberButton
                  variant={tier.highlighted ? 'glitch' : 'default'}
                  className="w-full"
                >
                  {tier.cta}
                </CyberButton>
              </CyberCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
