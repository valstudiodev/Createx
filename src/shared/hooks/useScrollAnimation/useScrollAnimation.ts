import { useEffect, useState } from "react";

interface UseScrollAnimationProps {
  ref: React.RefObject<HTMLDivElement | null>;
  threshold?: number
  rootMargin?: string
}

function useScrollAnimation({
  ref,
  threshold = 0,
  rootMargin = '0px'
}: UseScrollAnimationProps): boolean {

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const currentDoc = ref.current

    if (!currentDoc) return

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            obs.unobserve(entry.target)
          }
        });
      },
      { threshold, rootMargin }
    )
    observer.observe(currentDoc)

    return () => {
      observer.disconnect()
    }

  }, [ref]);

  return isVisible
}

export default useScrollAnimation;