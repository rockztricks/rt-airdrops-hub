import React, { useEffect, useState, useMemo } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

interface Particle {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

const particleColors = [
  "bg-blue-400/40",
  "bg-purple-400/40",
  "bg-pink-400/40",
  "bg-emerald-400/40",
  "bg-orange-400/40",
  "bg-cyan-400/40",
];

const FloatingParticles = React.forwardRef<HTMLDivElement>((_, ref) => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const isMobile = useIsMobile();

  // Check for reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  // Generate particles - reduced on mobile for performance
  const particles = useMemo(() => {
    const newParticles: Particle[] = [];
    // Disable on mobile, reduce for accessibility
    const count = prefersReducedMotion || isMobile ? 0 : 30;
    for (let i = 0; i < count; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        size: Math.random() * 6 + 2,
        duration: Math.random() * 15 + 15,
        delay: Math.random() * 10,
        color: particleColors[Math.floor(Math.random() * particleColors.length)],
      });
    }
    return newParticles;
  }, [prefersReducedMotion, isMobile]);

  // Don't render anything if user prefers reduced motion or on mobile
  if (prefersReducedMotion || isMobile) {
    return null;
  }

  return (
    <div ref={ref} className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-blue-500/15 rounded-full blur-[120px] animate-orb-pulse" />
      <div className="absolute top-1/2 -right-32 w-[500px] h-[500px] bg-purple-500/15 rounded-full blur-[120px] animate-orb-pulse animation-delay-1000" />
      <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-pink-500/10 rounded-full blur-[100px] animate-orb-pulse animation-delay-2000" />
      <div className="absolute top-1/3 right-1/4 w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-[90px] animate-orb-pulse animation-delay-3000" />
      <div className="absolute bottom-1/3 right-1/3 w-[300px] h-[300px] bg-emerald-500/8 rounded-full blur-[80px] animate-orb-pulse animation-delay-4000" />

      {/* Floating Particles - Bottom to Top */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className={`absolute rounded-full ${particle.color} animate-float-up`}
          style={{
            left: `${particle.x}%`,
            bottom: "-20px",
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
    </div>
  );
});

FloatingParticles.displayName = "FloatingParticles";

export default FloatingParticles;
