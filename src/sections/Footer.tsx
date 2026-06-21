import { Terminal } from 'lucide-react';

const links = [
  { label: 'البنية', href: '#' },
  { label: 'البروتوكول', href: '#' },
  { label: 'الشبكة', href: '#' },
  { label: 'الدعم', href: '#' },
];

const social = [
  { label: 'GitHub', href: '#' },
  { label: 'Discord', href: '#' },
  { label: 'Matrix', href: '#' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-cyber-border bg-cyber-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Terminal className="w-6 h-6 text-cyber-accent" strokeWidth={1.5} />
              <span className="font-orbitron text-xl font-bold uppercase tracking-widest text-cyber-foreground">
                نيون سبراي
              </span>
            </div>
            <p className="text-cyber-mutedForeground text-sm leading-relaxed max-w-md font-mono tracking-wide">
              بنية تحتية رقمية للمستقبل. نبني الأدوات التي لا تخضع للقيود، ونصنع الأنظمة التي تتحدى الزمن.
            </p>
            <div className="mt-6 font-tech text-xs text-cyber-mutedForeground uppercase tracking-widest">
              <span className="text-cyber-accent">&gt;</span> sys.version 3.0.1 // build_9942
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-orbitron text-sm font-bold uppercase tracking-wider text-cyber-foreground mb-4">
              الروابط
            </h4>
            <ul className="space-y-3">
              {links.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="font-mono text-sm text-cyber-mutedForeground hover:text-cyber-accent transition-colors duration-150 cyber-focus inline-block"
                  >
                    <span className="text-cyber-accent mr-1">&gt;</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-orbitron text-sm font-bold uppercase tracking-wider text-cyber-foreground mb-4">
              القنوات
            </h4>
            <ul className="space-y-3">
              {social.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="font-mono text-sm text-cyber-mutedForeground hover:text-cyber-accentSecondary transition-colors duration-150 cyber-focus inline-block"
                  >
                    <span className="text-cyber-accentSecondary mr-1">#</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-cyber-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-tech text-xs text-cyber-mutedForeground uppercase tracking-widest">
            &copy; 2087 نيون سبراي. جميع البروتوكولات محفوظة.
          </p>
          <div className="flex items-center gap-2 font-tech text-xs text-cyber-mutedForeground">
            <span className="w-2 h-2 bg-cyber-accent rounded-full animate-pulse" />
            جميع الأنظمة تعمل بكامل طاقتها
          </div>
        </div>
      </div>
    </footer>
  );
}
