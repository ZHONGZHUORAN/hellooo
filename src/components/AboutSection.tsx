import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { AuthorDialog } from '@/types';

const aboutText = `
I am a designer with a background in Industrial Design, currently transitioning into software interaction and product design. My work explores the boundaries between physical and digital experiences, creating immersive and thought-provoking pieces that challenge perceptions.

With a passion for both aesthetics and functionality, I strive to create designs that not only look beautiful but also serve a meaningful purpose. Each project represents a journey of exploration and self-discovery.

My portfolio showcases a diverse range of work, from interactive installations to product designs, visual identities to personal artistic expressions. Each piece tells a story, reflecting my ongoing growth and evolution as a designer.

I believe in the power of design to transform experiences and create connections. Through my work, I aim to provoke emotions, spark curiosity, and inspire new ways of seeing the world around us.

The bleeding eye that greets you on this site represents the raw, visceral nature of creation - the pain, the passion, and the relentless drive to express. Each drop of blood is a testament to the creative struggle, a visual metaphor for the sacrifices made in pursuit of artistic vision.

Welcome to my world.
`;

const dialogs: AuthorDialog[] = [
  { id: '1', text: 'Hmm, you made it this far...', delay: 3000, duration: 4000 },
  { id: '2', text: 'Everything bleeds eventually.', delay: 10000, duration: 3000 },
  { id: '3', text: 'Design is pain made visible.', delay: 18000, duration: 4000 },
  { id: '4', text: 'The eyes see what the mind refuses to acknowledge.', delay: 27000, duration: 3500 },
  { id: '5', text: 'You should probably leave now.', delay: 38000, duration: 3000 },
];

function AuthorPortrait() {
  return (
    <div className="relative w-64 h-64 rounded-full overflow-hidden shadow-2xl border-4 border-blood-dark">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-900" />
      
      <svg viewBox="0 0 200 200" className="w-full h-full">
        <circle cx="100" cy="100" r="80" fill="#2a2a2a" />
        
        <ellipse cx="100" cy="110" rx="50" ry="60" fill="#3a3a3a" />
        
        <ellipse cx="75" cy="95" rx="12" ry="15" fill="#1a1a1a" />
        <ellipse cx="125" cy="95" rx="12" ry="15" fill="#1a1a1a" />
        
        <circle cx="75" cy="95" r="5" fill="#ffffff" opacity="0.3" />
        <circle cx="125" cy="95" r="5" fill="#ffffff" opacity="0.3" />
        
        <path 
          d="M 80 130 Q 100 150 120 130" 
          stroke="#8b0000" 
          strokeWidth="3" 
          fill="none"
          strokeLinecap="round"
        />
        
        <path 
          d="M 60 70 Q 100 40 140 70" 
          stroke="#4a4a4a" 
          strokeWidth="8" 
          fill="none"
          strokeLinecap="round"
        />
        
        <path 
          d="M 50 100 Q 30 120 40 140" 
          stroke="#3a3a3a" 
          strokeWidth="20" 
          fill="none"
          strokeLinecap="round"
        />
        <path 
          d="M 150 100 Q 170 120 160 140" 
          stroke="#3a3a3a" 
          strokeWidth="20" 
          fill="none"
          strokeLinecap="round"
        />
        
        <ellipse cx="100" cy="165" rx="30" ry="15" fill="#3a3a3a" />
      </svg>
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
    </div>
  );
}

function DialogBubble({ dialog, onComplete }: { dialog: AuthorDialog; onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, dialog.duration);
    
    return () => clearTimeout(timer);
  }, [dialog.duration, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, x: 50 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.8, x: -50 }}
      className="absolute max-w-xs bg-gray-900 border border-blood-dark rounded-2xl p-4 shadow-lg"
      style={{ top: '-80px', right: '-20px' }}
    >
      <p className="text-sm text-gray-300 font-mono leading-relaxed">
        {dialog.text}
      </p>
      <div className="absolute bottom-0 right-4 translate-y-full">
        <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-gray-900" />
      </div>
    </motion.div>
  );
}

export function AboutSection() {
  const [currentDialog, setCurrentDialog] = useState<AuthorDialog | null>(null);
  const [displayedDialogs, setDisplayedDialogs] = useState<Set<string>>(new Set());

  const handleDialogComplete = useCallback(() => {
    setCurrentDialog(null);
  }, []);

  useEffect(() => {
    dialogs.forEach((dialog) => {
      if (!displayedDialogs.has(dialog.id)) {
        const timer = setTimeout(() => {
          setCurrentDialog(dialog);
          setDisplayedDialogs(prev => new Set([...prev, dialog.id]));
        }, dialog.delay);
        
        return () => clearTimeout(timer);
      }
    });
  }, [displayedDialogs]);

  return (
    <div className="w-full min-h-screen bg-backrooms relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        {[...Array(20)].map((_, i) => (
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

      <div className="container mx-auto px-8 py-16 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="flex-1">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl font-bold text-blood-red mb-8 font-[Creepster]"
            >
              ABOUT ME
            </motion.h2>
            
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-gray-400 font-mono text-sm leading-loose whitespace-pre-line"
            >
              {aboutText}
            </motion.div>
          </div>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <AuthorPortrait />
            </motion.div>
            
            <AnimatePresence>
              {currentDialog && (
                <DialogBubble 
                  dialog={currentDialog} 
                  onComplete={handleDialogComplete}
                />
              )}
            </AnimatePresence>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <p className="text-gray-600 text-sm font-mono">
            Contact: bleed@void.com | {new Date().getFullYear()}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
