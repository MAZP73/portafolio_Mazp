import { useEffect, useState, type RefObject } from "react";

/* Indica si el elemento está en pantalla, para animar solo lo que se ve. */
export function useInView(ref: RefObject<Element | null>, threshold = 0) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return inView;
}
