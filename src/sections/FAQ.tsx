import { useState } from 'react';
import SectionHeader from '@/components/SectionHeader';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'كيف يتم تأمين بياناتي داخل النظام؟',
    answer:
      'نستخدم تشفير AES-4096 على جميع الطبقات، بالإضافة إلى بروتوكولات handshake متقدمة وعُقد موزعة مشفرة. بياناتك لا تغادر جهازك دون أن تكون محمية بأقوى دروع رقمية متاحة.',
  },
  {
    question: 'هل يمكنني الترقية بين الباقات في أي وقت؟',
    answer:
      'بالتأكيد. الترقية فورية ولا تتطلب إعادة تشغيل. بمجرد تفعيل البروتوكول الجديد، تُفتح جميع القدرات فوراً دون أي انقطاع في الخدمة.',
  },
  {
    question: 'ما هو زمن الاستجابة المضمون؟',
    answer:
      'نضمن زمن استجابة أقل من 1 مللي ثانية للباقات المدفوعة. شبكتنا الموزعة عالمياً تضمن أن تكون أقرب عقدة دائماً على بعد مسافة قصيرة.',
  },
  {
    question: 'هل هناك حدود لعدد الطلبات؟',
    answer:
      'الباقة المجانية تحتوي على حد أقصى 10,000 طلب يومياً. الباقات المدفوعة تأتي بحدود عالية جداً تلبي احتياجات المؤسسات الضخمة.',
  },
  {
    question: 'هل يدعم النظام اللغة العربية بشكل كامل؟',
    answer:
      'نعم. الواجهة والواجهة البرمجية ولوحة التحكم كلها مدعومة بالعربية. لغتك هي لغة النظام.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative py-24 md:py-32 border-t border-cyber-border">
      <div className="absolute inset-0 circuit-bg opacity-20" aria-hidden="true" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="الأسئلة"
          title="بروتوكولات شائعة"
          description="إجابات على الأسئلة المتكررة. إذا لم تجد ما تبحث عنه، اتصل بنا عبر القناة المشفرة."
        />

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="border border-cyber-border bg-cyber-card cyber-chamfer-sm overflow-hidden transition-all duration-200 hover:border-cyber-accent/50"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-start cyber-focus"
                >
                  <span className="font-orbitron text-sm md:text-base font-bold uppercase tracking-wide text-cyber-foreground pr-4">
                    <span className="text-cyber-accent mr-2">&gt;</span>
                    {faq.question}
                  </span>
                  <span className="flex-shrink-0 text-cyber-accent">
                    {isOpen ? (
                      <Minus className="w-5 h-5" strokeWidth={1.5} />
                    ) : (
                      <Plus className="w-5 h-5" strokeWidth={1.5} />
                    )}
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-5 pb-5 border-t border-cyber-border/50">
                    <p className="pt-4 text-cyber-mutedForeground leading-relaxed tracking-wide font-mono text-sm">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
