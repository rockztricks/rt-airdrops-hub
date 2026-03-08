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
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 animate-in slide-in-from-bottom duration-500">
      <div className="max-w-4xl mx-auto">
        <div className="glass-card rounded-2xl p-6 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex items-start gap-3 flex-1">
            <Cookie className="w-6 h-6 text-primary shrink-0 mt-0.5" />
            <div>
              <h3 className="text-foreground font-semibold mb-1">We use cookies</h3>
              <p className="text-muted-foreground text-sm">
                We use essential cookies to make our site work, and analytics
                cookies to understand how you use it. You can accept all cookies
                or manage your preferences.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleAccept}
              className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all text-sm"
            >
              Accept All
            </button>
            <button
              onClick={handleDecline}
              className="px-6 py-2 border border-white/10 text-foreground rounded-lg hover:bg-white/5 transition-all text-sm"
            >
              Decline
            </button>
            <Link
              to="/privacy"
              className="px-4 py-2 text-muted-foreground hover:text-foreground transition-all text-sm"
            >
              Learn more
            </Link>
          </div>

          <button
            onClick={() => setShow(false)}
            className="absolute top-3 right-3 p-1 hover:bg-white/10 rounded text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
