import { useEffect, useRef, useState } from "react";

export const useScrollReveal = (threshold = 0.1) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
};

type AnimationType = 
  | "fade-up" 
  | "fade-down" 
  | "fade-left" 
  | "fade-right" 
  | "zoom-in" 
  | "zoom-out"
  | "flip-up"
  | "flip-left"
  | "rotate-in"
  | "blur-in"
  | "slide-rotate";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  animation?: AnimationType;
  duration?: number;
}

const getAnimationStyles = (animation: AnimationType, isVisible: boolean) => {
  const baseTransition = "all cubic-bezier(0.4, 0, 0.2, 1)";
  
  const animations: Record<AnimationType, { initial: React.CSSProperties; final: React.CSSProperties }> = {
    "fade-up": {
      initial: { opacity: 0, transform: "translateY(60px)" },
      final: { opacity: 1, transform: "translateY(0)" },
    },
    "fade-down": {
      initial: { opacity: 0, transform: "translateY(-60px)" },
      final: { opacity: 1, transform: "translateY(0)" },
    },
    "fade-left": {
      initial: { opacity: 0, transform: "translateX(-60px)" },
      final: { opacity: 1, transform: "translateX(0)" },
    },
    "fade-right": {
      initial: { opacity: 0, transform: "translateX(60px)" },
      final: { opacity: 1, transform: "translateX(0)" },
    },
    "zoom-in": {
      initial: { opacity: 0, transform: "scale(0.8)" },
      final: { opacity: 1, transform: "scale(1)" },
    },
    "zoom-out": {
      initial: { opacity: 0, transform: "scale(1.2)" },
      final: { opacity: 1, transform: "scale(1)" },
    },
    "flip-up": {
      initial: { opacity: 0, transform: "perspective(1000px) rotateX(45deg)" },
      final: { opacity: 1, transform: "perspective(1000px) rotateX(0)" },
    },
    "flip-left": {
      initial: { opacity: 0, transform: "perspective(1000px) rotateY(-45deg)" },
      final: { opacity: 1, transform: "perspective(1000px) rotateY(0)" },
    },
    "rotate-in": {
      initial: { opacity: 0, transform: "rotate(-10deg) scale(0.9)" },
      final: { opacity: 1, transform: "rotate(0) scale(1)" },
    },
    "blur-in": {
      initial: { opacity: 0, filter: "blur(10px)", transform: "scale(1.05)" },
      final: { opacity: 1, filter: "blur(0)", transform: "scale(1)" },
    },
    "slide-rotate": {
      initial: { opacity: 0, transform: "translateX(-40px) rotate(-5deg)" },
      final: { opacity: 1, transform: "translateX(0) rotate(0)" },
    },
  };

  const anim = animations[animation];
  return isVisible ? anim.final : anim.initial;
};

export const ScrollReveal = ({ 
  children, 
  className = "", 
  delay = 0, 
  animation = "fade-up",
  duration = 800
}: ScrollRevealProps) => {
  const { ref, isVisible } = useScrollReveal();
  const styles = getAnimationStyles(animation, isVisible);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...styles,
        transition: `all ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};
