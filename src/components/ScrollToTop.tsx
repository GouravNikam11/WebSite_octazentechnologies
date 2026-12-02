import { useLayoutEffect, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const scrollToTop = () => {
  window.scrollTo(0, 0);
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

  // Run before paint so mobile doesn't flash mid-page content.
  useLayoutEffect(() => {
    const isInPageAnchor = Boolean(hash) && !hash.startsWith('#/');

    if (isInPageAnchor) {
      const id = hash.replace(/^#/, '');
      const el = id ? document.getElementById(id) : null;
      if (el) {
        el.scrollIntoView({ behavior: 'auto', block: 'start' });
        return;
      }
    }

    scrollToTop();
  }, [pathname, search, hash, key]);

  useEffect(() => {
    const isInPageAnchor = Boolean(hash) && !hash.startsWith('#/');
    if (isInPageAnchor) return;

    scrollToTop();
    const raf = requestAnimationFrame(scrollToTop);
    const t1 = window.setTimeout(scrollToTop, 50);
    const t2 = window.setTimeout(scrollToTop, 200);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [pathname, search, hash, key]);

  return null;
};

export default ScrollToTop;
