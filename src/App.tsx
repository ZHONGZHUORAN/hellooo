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
    <section className="relative w-full h-screen bg-backrooms overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute text-blood-dark font-mono text-xs"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              transform: `rotate(${Math.random() * 360}deg)`,
            }}
          >
            BLEED
          </div>
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-backrooms opacity-50" />

      <div className="relative z-10 flex flex-col items-center justify-center h-full">
        <div className="mb-8">
          <h1 className="text-6xl md:text-8xl font-bold text-blood-red font-[Creepster] tracking-wider animate-pulse">
            BLEED
          </h1>
          <p className="text-center text-gray-500 text-sm font-mono mt-2">
            PORTFOLIO
          </p>
        </div>

        <Eye width={400} height={250} />

        <p className="mt-8 text-gray-600 text-xs font-mono text-center max-w-md">
          Click the eye to reveal...
        </p>
      </div>

      <div className="absolute inset-0 pointer-events-none">
        <BloodStains />
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
        <div className="flex flex-col items-center gap-2">
          <p className="text-gray-500 text-xs font-mono">Scroll down</p>
          <div className="w-px h-12 bg-gradient-to-b from-blood-dark to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}

function FallbackGallery() {
  return (
    <div className="w-full h-screen bg-backrooms flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="grid grid-cols-3 gap-4 p-8">
          {[...Array(9)].map((_, i) => (
            <div
              key={i}
              className="aspect-video bg-gray-800 rounded-lg animate-pulse"
            />
          ))}
        </div>
      </div>
      <div className="relative z-10 text-center">
        <p className="text-gray-500 text-lg font-mono mb-4">
          3D Gallery
        </p>
        <p className="text-gray-600 text-sm font-mono">
          Scroll to continue...
        </p>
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
      <ErrorBoundary fallback={<FallbackGallery />}>
        <PhotoWall />
      </ErrorBoundary>
      <AboutSection />
    </div>
  );
}

export default App;
