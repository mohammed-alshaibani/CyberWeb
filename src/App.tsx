import Scanlines from '@/components/Scanlines';
import Hero from '@/sections/Hero';
import Features from '@/sections/Features';
import Stats from '@/sections/Stats';
import Pricing from '@/sections/Pricing';
import FAQ from '@/sections/FAQ';
import Footer from '@/sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-cyber-background text-cyber-foreground">
      <Scanlines />
      <main>
        <Hero />
        <Features />
        <Stats />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;
