import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { PortfolioItem } from '@/types';

const mockPortfolioItems: PortfolioItem[] = [
  {
    id: '1',
    title: 'Interactive Installation',
    category: 'interaction',
    description: 'An immersive interactive experience',
    thumbnailUrl: 'https://picsum.photos/seed/1/400/300',
    fullImageUrl: 'https://picsum.photos/seed/1/800/600',
    year: 2024,
    tags: ['Interactive', 'Installation'],
  },
  {
    id: '2',
    title: 'Product Design',
    category: 'product',
    description: 'Ergonomic product design',
    thumbnailUrl: 'https://picsum.photos/seed/2/400/300',
    fullImageUrl: 'https://picsum.photos/seed/2/800/600',
    year: 2024,
    tags: ['Product', 'Ergonomic'],
  },
  {
    id: '3',
    title: 'Visual Identity',
    category: 'visual',
    description: 'Brand identity design',
    thumbnailUrl: 'https://picsum.photos/seed/3/400/300',
    fullImageUrl: 'https://picsum.photos/seed/3/800/600',
    year: 2023,
    tags: ['Branding', 'Identity'],
  },
  {
    id: '4',
    title: 'Personal Project',
    category: 'self-expression',
    description: 'Experimental art piece',
    thumbnailUrl: 'https://picsum.photos/seed/4/400/300',
    fullImageUrl: 'https://picsum.photos/seed/4/800/600',
    year: 2024,
    tags: ['Art', 'Experimental'],
  },
  {
    id: '5',
    title: 'UI/UX Design',
    category: 'interaction',
    description: 'Mobile app interface',
    thumbnailUrl: 'https://picsum.photos/seed/5/400/300',
    fullImageUrl: 'https://picsum.photos/seed/5/800/600',
    year: 2024,
    tags: ['UI', 'UX', 'Mobile'],
  },
  {
    id: '6',
    title: 'Furniture Design',
    category: 'product',
    description: 'Sustainable furniture',
    thumbnailUrl: 'https://picsum.photos/seed/6/400/300',
    fullImageUrl: 'https://picsum.photos/seed/6/800/600',
    year: 2023,
    tags: ['Furniture', 'Sustainable'],
  },
];

function GalleryItem({ item, index }: { item: PortfolioItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const baseDelay = index * 0.15;
  const x = useTransform(scrollYProgress, [0, baseDelay, baseDelay + 0.6, baseDelay + 0.8, 1], ['150%', '150%', '0%', '-50%', '-200%']);
  const opacity = useTransform(scrollYProgress, [baseDelay, baseDelay + 0.1, baseDelay + 0.5, baseDelay + 0.7, 1], [0, 1, 1, 0.5, 0]);
  const scale = useTransform(scrollYProgress, [baseDelay, baseDelay + 0.15, baseDelay + 0.5, baseDelay + 0.7, 1], [0.6, 1, 1, 0.9, 0.5]);

  return (
    <motion.div
      ref={ref}
      className="absolute top-1/2 -translate-y-1/2"
      style={{
        x,
        opacity,
        scale,
      }}
    >
      <div className="relative group cursor-pointer">
        <div className="relative overflow-hidden">
          <img
            src={item.thumbnailUrl}
            alt={item.title}
            className="w-80 h-60 object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute inset-0 border-2 border-transparent group-hover:border-blood-red transition-colors duration-300" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-white font-bold text-lg mb-1">{item.title}</h3>
          <p className="text-gray-400 text-sm">{item.category.toUpperCase()}</p>
        </div>
      </div>
    </motion.div>
  );
}

export function PhotoWall() {
  return (
    <section className="w-full h-screen bg-backrooms relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-backrooms via-transparent to-backrooms z-10" />
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-full h-full overflow-hidden">
            {mockPortfolioItems.map((item, index) => (
              <GalleryItem
                key={item.id}
                item={item}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center z-20">
        <p className="text-gray-600 text-xs font-mono">Scroll to explore...</p>
      </div>
    </section>
  );
}
