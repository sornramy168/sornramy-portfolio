import { useEffect, useState } from "react";

// សម្រាប់តម្រូវការតម្លៃ scrollY ពិតប្រាកដ (កុំប្រើក្នុង App/Navbar ធំ)
export default function useScrollPosition() {
  const [scrollY, setScrollY] = useState(() =>
    typeof window === "undefined" ? 0 : window.scrollY
  );

  useEffect(() => {
    let raf = 0;
    let last = window.scrollY;

    const read = () => {
      raf = 0;
      const y = window.scrollY;
      if (y !== last) {
        last = y;
        setScrollY(y);
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return scrollY;
}

// ✅ សម្រាប់ Navbar — state ផ្លាស់ប្តូរតែពេលឆ្លង threshold ប៉ុណ្ណោះ (ស្ទើរតែគ្មាន re-render)
export function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(() =>
    typeof window === "undefined" ? false : window.scrollY > threshold
  );

  useEffect(() => {
    let raf = 0;
    let last = window.scrollY > threshold;

    const read = () => {
      raf = 0;
      const next = window.scrollY > threshold;
      if (next !== last) {
        last = next;
        setScrolled(next);
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [threshold]);

  return scrolled;
}