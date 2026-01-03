import { useEffect, useState } from "react";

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

const FloatingParticles = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const newParticles: Particle[] = [];
    for (let i = 0; i < 30; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        size: Math.random() * 6 + 2,
        duration: Math.random() * 15 + 15,
        delay: Math.random() * 10,
        color: particleColors[Math.floor(Math.random() * particleColors.length)],
      });
    }
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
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
};

export default FloatingParticles;
