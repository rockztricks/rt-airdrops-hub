import { useState, useEffect } from 'react';
import { X, Cookie } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      const timer = setTimeout(() => setShow(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setShow(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-3 animate-in slide-in-from-bottom duration-500">
      <div className="max-w-5xl mx-auto">
        <div className="glass-card rounded-xl border border-white/10 relative"
          style={{ padding: '12px 20px' }}
        >
          {/* Desktop: single row */}
          <div className="hidden sm:flex items-center gap-4" style={{ minHeight: '32px' }}>
            <div className="flex items-center gap-2 shrink-0">
              <Cookie className="w-4 h-4 text-primary" />
              <span className="text-foreground font-semibold text-sm whitespace-nowrap">We use cookies</span>
            </div>
            <p className="text-muted-foreground text-[13px] flex-1 truncate">
              We use cookies for analytics and essential functions.
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleAccept}
                className="bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all"
                style={{ height: '32px', fontSize: '13px', padding: '0 16px' }}
              >
                Accept All
              </button>
              <button
                onClick={handleDecline}
                className="border border-white/10 text-foreground rounded-lg hover:bg-white/5 transition-all"
                style={{ height: '32px', fontSize: '13px', padding: '0 16px' }}
              >
                Decline
              </button>
              <Link
                to="/privacy-policy"
                className="text-muted-foreground hover:text-foreground transition-all"
                style={{ fontSize: '13px', padding: '0 8px' }}
              >
                Privacy Policy
              </Link>
            </div>
            <button
              onClick={() => setShow(false)}
              className="p-1 hover:bg-white/10 rounded text-muted-foreground hover:text-foreground shrink-0"
              aria-label="Dismiss cookie notice"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile: two rows */}
          <div className="flex sm:hidden flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cookie className="w-4 h-4 text-primary" />
                <span className="text-foreground font-semibold text-sm">We use cookies</span>
              </div>
              <button
                onClick={() => setShow(false)}
                className="p-1 hover:bg-white/10 rounded text-muted-foreground hover:text-foreground"
                aria-label="Dismiss cookie notice"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleAccept}
                className="bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all flex-1"
                style={{ height: '32px', fontSize: '13px' }}
              >
                Accept All
              </button>
              <button
                onClick={handleDecline}
                className="border border-white/10 text-foreground rounded-lg hover:bg-white/5 transition-all flex-1"
                style={{ height: '32px', fontSize: '13px' }}
              >
                Decline
              </button>
              <Link
                to="/privacy-policy"
                className="text-muted-foreground hover:text-foreground transition-all text-center"
                style={{ fontSize: '13px', padding: '0 8px' }}
              >
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
