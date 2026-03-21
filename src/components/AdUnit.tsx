import { useEffect, useRef } from "react";

interface AdUnitProps {
  adSlot: string;
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle: unknown[];
  }
}

const AdUnit = ({ adSlot, className = "" }: AdUnitProps) => {
  const adRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (!import.meta.env.PROD || pushed.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      // silently ignore
    }
  }, []);

  if (!import.meta.env.PROD) return null;

  const clientId = import.meta.env.VITE_ADSENSE_CLIENT_ID;
  if (!clientId) return null;

  return (
    <div className={`ad-container w-full overflow-hidden ${className}`} style={{ minHeight: 100 }}>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={clientId}
        data-ad-slot={adSlot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
};

export default AdUnit;
