import React, { Suspense, lazy } from "react";
import { useDeferredIdle } from "@/hooks/use-deferred-idle";

const ParticleNetwork = lazy(() => import("@/components/ParticleNetwork"));

/**
 * Loads and mounts the canvas particle network only after window load + browser idle.
 */
const DeferredParticleNetwork: React.FC = () => {
  const ready = useDeferredIdle();
  if (!ready) return null;

  return (
    <Suspense fallback={null}>
      <ParticleNetwork />
    </Suspense>
  );
};

export default DeferredParticleNetwork;
