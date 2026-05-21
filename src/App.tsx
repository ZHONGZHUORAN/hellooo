import { Eye } from '@/components/Eye';
import { BloodStains } from '@/components/BloodStain';
import { PhotoWall } from '@/components/PhotoWall';
import { AboutSection } from '@/components/AboutSection';
import { EffectsLayer } from '@/components/EffectsLayer';
import { CustomCursor } from '@/components/CustomCursor';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { useScrollProgress } from '@/hooks/useScrollProgress';

function WelcomeSection() {
  useScrollProgress();

  return (
    <section className="relative w-full h-screen bg-backrooms overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 opacity-3">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute text-blood-dark font-mono text-xs"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              transform: `rotate(${Math.random() * 360}deg)`,
            }}
          >
            . . .
          </div>
        ))}
      </div>

      <div className="relative z-10">
        <Eye width={300} height={200} />
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center z-20">
        <div className="flex flex-col items-center gap-2">
          <p className="text-gray-600 text-xs font-mono">Scroll down</p>
          <div className="w-px h-12 bg-gradient-to-b from-blood-dark to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}

function FallbackGallery() {
  return (
    <div className="w-full h-screen bg-backrooms relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-gray-500 text-sm font-mono">Scrolling gallery...</div>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-backrooms text-white">
      <CustomCursor />
      <EffectsLayer />
      
      <WelcomeSection />
      <BloodStains />
      <ErrorBoundary fallback={<FallbackGallery />}>
        <PhotoWall />
      </ErrorBoundary>
      <AboutSection />
    </div>
  );
}

export default App;
