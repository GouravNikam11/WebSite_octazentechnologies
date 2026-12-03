import { useLayoutEffect, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const scrollToTop = () => {
  // Instant jump on route change so smooth CSS doesn't animate long page distances
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
};

const ScrollToTop = () => {
  const { pathname, search, hash, key } = useLocation();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  // Run before paint so pages don't flash mid-content after navigation.
  useLayoutEffect(() => {
    const isInPageAnchor = Boolean(hash) && !hash.startsWith('#/');

    if (isInPageAnchor) {
      const id = hash.replace(/^#/, '');
      const el = id ? document.getElementById(id) : null;
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }

    scrollToTop();
  }, [pathname, search, hash, key]);

  // One short follow-up for late layout (images/fonts) without fighting user scroll.
  useEffect(() => {
    const isInPageAnchor = Boolean(hash) && !hash.startsWith('#/');
    if (isInPageAnchor) return;

    const t = window.setTimeout(scrollToTop, 0);
    return () => window.clearTimeout(t);
  }, [pathname, search, hash, key]);

  return null;
};

export default ScrollToTop;
