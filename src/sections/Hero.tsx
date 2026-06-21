import GlitchText from '@/components/GlitchText';
import CyberButton from '@/components/CyberButton';
import { Terminal, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden gradient-mesh">
      {/* Circuit grid background */}
      <div className="absolute inset-0 circuit-bg opacity-50" aria-hidden="true" />

      {/* Animated scanline beam */}
      <div
        className="absolute left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber-accent/40 to-transparent animate-scanline pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          {/* Text content - 60% */}
          <div className="lg:col-span-3 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-cyber-accent/30 bg-cyber-accent/5 font-tech text-xs uppercase tracking-widest text-cyber-accent">
              <span className="w-2 h-2 bg-cyber-accent animate-pulse" />
              النظام متصل
            </div>

            <GlitchText
              text="المستقبل ليس منتظرا"
              as="h1"
              variant="accent"
              className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight"
            />

            <p className="text-lg md:text-xl text-cyber-mutedForeground max-w-xl leading-relaxed tracking-wide font-mono">
              نبني الأنظمة الرقمية التي لا تخضع للقيود. تقنيات متقدمة، حماية فولاذية، وأداء كالبرق.
              <span className="inline-block w-2 h-5 bg-cyber-accent ml-1 animate-blink align-middle" />
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <CyberButton variant="glitch" size="lg">
                اخترق الحدود
              </CyberButton>
              <CyberButton variant="outline" size="lg">
                استكشف البنية
              </CyberButton>
            </div>

            {/* Terminal-style stats */}
            <div className="flex gap-8 pt-8 border-t border-cyber-border font-tech text-xs uppercase tracking-wider">
              <div>
                <span className="text-cyber-mutedForeground block mb-1">ping</span>
                <span className="text-cyber-accent">0.4ms</span>
              </div>
              <div>
                <span className="text-cyber-mutedForeground block mb-1">uptime</span>
                <span className="text-cyber-accentSecondary">99.99%</span>
              </div>
              <div>
                <span className="text-cyber-mutedForeground block mb-1">nodes</span>
                <span className="text-cyber-accentTertiary">12,847</span>
              </div>
            </div>
          </div>

          {/* HUD Panel - 40% */}
          <div className="lg:col-span-2 hidden lg:block">
            <div className="relative bg-cyber-muted/30 border border-cyber-accent/30 backdrop-blur-sm p-6 cyber-chamfer shadow-neon-sm">
              {/* Corner accents */}
              <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyber-accent" />
              <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyber-accent" />
              <span className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyber-accent" />
              <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyber-accent" />

              <div className="font-tech text-xs uppercase tracking-widest text-cyber-accent mb-4 flex items-center gap-2">
                <Terminal className="w-4 h-4" strokeWidth={1.5} />
                system.status.hud
              </div>

              <div className="space-y-4 font-mono text-sm">
                <div className="flex justify-between border-b border-cyber-border pb-2">
                  <span className="text-cyber-mutedForeground">البروتوكول</span>
                  <span className="text-cyber-accent">v3.0.1-ALPHA</span>
                </div>
                <div className="flex justify-between border-b border-cyber-border pb-2">
                  <span className="text-cyber-mutedForeground">التشفير</span>
                  <span className="text-cyber-accentSecondary">AES-4096</span>
                </div>
                <div className="flex justify-between border-b border-cyber-border pb-2">
                  <span className="text-cyber-mutedForeground">الشبكة</span>
                  <span className="text-cyber-accentTertiary">mesh-enc</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-cyber-mutedForeground">الحالة</span>
                  <span className="flex items-center gap-2 text-cyber-accent">
                    <Zap className="w-3 h-3" strokeWidth={1.5} />
                    نشط
                  </span>
                </div>
              </div>

              <div className="mt-6 p-3 bg-cyber-background/80 border border-cyber-border font-mono text-xs space-y-1">
                <p className="text-cyber-mutedForeground">
                  <span className="text-cyber-accent">&gt;</span> init_secure_channel...
                </p>
                <p className="text-cyber-mutedForeground">
                  <span className="text-cyber-accent">&gt;</span> handshake_complete [OK]
                </p>
                <p className="text-cyber-accentSecondary animate-pulse">
                  <span className="text-cyber-accent">&gt;</span> awaiting_input_
                  <span className="animate-blink">_</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
