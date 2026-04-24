import {
  startTransition,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from 'react';

type UseRevealOptions = {
  threshold?: number;
  rootMargin?: string;
};

export function useReveal<T extends HTMLElement>({
  threshold = 0.18,
  rootMargin = '0px 0px -12% 0px',
}: UseRevealOptions = {}) {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const handleIntersect = useEffectEvent(
    (entries: IntersectionObserverEntry[]) => {
      const entry = entries[0];

      if (!entry?.isIntersecting) {
        return;
      }

      startTransition(() => {
        setIsVisible(true);
      });
    },
  );

  useEffect(() => {
    if (isVisible || !ref.current) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        handleIntersect(entries);
      },
      {
        threshold,
        rootMargin,
      },
    );

    observer.observe(ref.current);

    return () => {
      observer.disconnect();
    };
  }, [handleIntersect, isVisible, rootMargin, threshold]);

  return { ref, isVisible };
}

