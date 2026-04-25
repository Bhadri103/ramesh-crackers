import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // "document.documentElement.scrollTo" is the magic for scrolling to top
    document.documentElement.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant", // Use "instant" for immediate scroll, or "smooth" for animation
    });
  }, [pathname]); // This effect runs whenever the pathname changes (i.e., route changes)

  return null; // This component doesn't render anything itself
}

export default ScrollToTop;