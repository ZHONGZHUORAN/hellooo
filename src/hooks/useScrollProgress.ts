import { useEffect, useCallback } from 'react';
import { usePortfolioStore } from '@/store/usePortfolioStore';

export function useScrollProgress() {
  const { scrollProgress, setScrollProgress } = usePortfolioStore();

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? scrollTop / docHeight : 0;
    setScrollProgress(Math.min(1, Math.max(0, progress)));
  }, [setScrollProgress]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  return scrollProgress;
}
