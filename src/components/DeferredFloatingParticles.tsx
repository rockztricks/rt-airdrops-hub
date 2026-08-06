import React, { Suspense, lazy } from "react";
import { useDeferredIdle } from "@/hooks/use-deferred-idle";

const FloatingParticles = lazy(() => import("@/components/FloatingParticles"));

/**
 * Loads and mounts the floating particle background only after window load + browser idle.
 */
const DeferredFloatingParticles: React.FC = () => {
  const ready = useDeferredIdle();
  if (!ready) return null;

  return (
    <Suspense fallback={null}>
      <FloatingParticles />
    </Suspense>
  );
};

export default DeferredFloatingParticles;
