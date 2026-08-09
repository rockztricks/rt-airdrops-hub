import { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Volume2, VolumeX, Bookmark, RefreshCw, Share2, Send } from "lucide-react";
import NotificationDropdown from "./NotificationDropdown";
import GlobalSearch from "./GlobalSearch";
import { useBookmarks } from "@/hooks/useBookmarks";
import { useAirdrops } from "@/hooks/useAirdrops";
import { toast } from "@/hooks/use-toast";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { bookmarkCount } = useBookmarks();
  const { refetch, isBackgroundRefreshing, lastUpdatedText, isUsingCache } = useAirdrops();
  const [isManualRefreshing, setIsManualRefreshing] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Close menu on backdrop click or escape - handled via effect
  useEffect(() => {
    if (!isMenuOpen) return;
    
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    
    // Prevent body scroll when menu is open
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleEscape);
    
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isMenuOpen]);

  // Native Share API handler
  const handleNativeShare = useCallback(async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'RT Airdrops',
          text: 'Discover the latest crypto airdrops and opportunities!',
          url: window.location.href,
        });
      } catch (err) {
        // User cancelled or error
        if ((err as Error).name !== 'AbortError') {
          // Share failed silently
        }
      }
    } else {
      // Fallback to clipboard
      try {
        await navigator.clipboard.writeText(window.location.href);
        toast({
          title: "Link copied!",
          description: "Share this page with your friends.",
        });
      } catch {
        toast({
          title: "Unable to share",
          description: "Please copy the URL manually.",
          variant: "destructive",
        });
      }
    }
  }, []);

  const handleRefresh = async () => {
    setIsManualRefreshing(true);
    try {
      await refetch();
      toast({
        title: "Data refreshed",
        description: "Airdrops have been updated with the latest data.",
      });
    } catch {
      toast({
        title: "Refresh failed",
        description: "Could not refresh data. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsManualRefreshing(false);
    }
  };


  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Live Airdrops", path: "/#airdrops" },
    { name: "Blog", path: "/blog" },
    { name: "Calendar", path: "/calendar" },
    { name: "About", path: "/about" },
  ];

  const isActive = (path: string) => {
    if (path.includes("#")) {
      return false;
    }
    return location.pathname === path;
  };

  const isRefreshing = isManualRefreshing || isBackgroundRefreshing;

  return (
    <>
    <header 
      className={`fixed top-0 left-0 right-0 transition-all duration-300 ${
        scrolled
          ? "border-b border-transparent"
          : "border-b border-white/5"
      }`}
      style={{
        zIndex: 99998,
        backgroundColor: scrolled ? "rgba(13, 15, 26, 0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
        borderImage: scrolled ? "linear-gradient(90deg, hsl(var(--brand-coral)), hsl(var(--brand-purple))) 1" : "none",
      }}
      role="banner"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg" aria-label="RT Airdrops Home">
            <picture>
              <source srcSet="/rt-logo.webp" type="image/webp" />
              <img src="/rt-logo.png" alt="RT Airdrops" width="44" height="40" fetchPriority="high" className="h-[38px] md:h-[44px] w-auto object-contain group-hover:scale-110 transition-transform duration-300" />
            </picture>
            <span className="text-[18px] md:text-[20px] font-bold text-white">Airdrops</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" role="navigation" aria-label="Main navigation">
            {navLinks.map((link) => {
              const handleClick = (e: React.MouseEvent) => {
                if (link.path.includes("#")) {
                  const hash = link.path.split("#")[1];
                  if (location.pathname === "/") {
                    e.preventDefault();
                    document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
                  } else {
                    e.preventDefault();
                    navigate("/" + "#" + hash);
                    setTimeout(() => {
                      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
                    }, 300);
                  }
                }
              };
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={handleClick}
                  className={`nav-link-underline font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-2 py-1 transition-colors duration-200 ${isActive(link.path) ? "text-white nav-link-active" : "text-white/80 hover:text-white"}`}
                  aria-current={isActive(link.path) ? "page" : undefined}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <GlobalSearch />

            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="hidden sm:flex w-10 h-10 glass-card items-center justify-center hover:bg-white/10 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={soundEnabled ? "Mute sound" : "Enable sound"}
              aria-pressed={soundEnabled}
            >
              {soundEnabled ? (
                <Volume2 className="w-5 h-5 text-muted-foreground hover:text-foreground" aria-hidden="true" />
              ) : (
                <VolumeX className="w-5 h-5 text-muted-foreground hover:text-foreground" aria-hidden="true" />
              )}
            </button>

            <Link
              to="/bookmarks"
              className="hidden sm:flex relative w-10 h-10 glass-card items-center justify-center hover:bg-white/10 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={`Bookmarks${bookmarkCount > 0 ? ` (${bookmarkCount})` : ""}`}
            >
              <Bookmark className="w-5 h-5 text-muted-foreground hover:text-foreground" aria-hidden="true" />
              {bookmarkCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-primary rounded-full text-[10px] font-bold text-primary-foreground flex items-center justify-center">
                  {bookmarkCount > 9 ? "9+" : bookmarkCount}
                </span>
              )}
            </Link>

            <div className="hidden sm:block">
              <NotificationDropdown />
            </div>

            {/* Telegram Button - Desktop */}
            <a
              href="https://t.me/rtairdrops"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:flex items-center gap-1.5 h-8 px-3 rounded-full text-white text-[13px] font-medium transition-all duration-200 hover:brightness-110 hover:shadow-lg"
              style={{ backgroundColor: '#229ED9' }}
              aria-label="Join Telegram"
            >
              <Send className="w-3.5 h-3.5" />
              Join Telegram
            </a>

            {/* Telegram Button - Mobile (icon only) */}
            <a
              href="https://t.me/rtairdrops"
              target="_blank"
              rel="noopener noreferrer"
              className="lg:hidden flex w-10 h-10 items-center justify-center rounded-full text-white"
              style={{ backgroundColor: '#229ED9' }}
              aria-label="Join Telegram"
            >
              <Send className="w-4 h-4" />
            </a>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>
    </header>

    {/* Mobile Menu — portaled to document.body to escape stacking context */}
    {createPortal(
      <>
        {isMenuOpen && (
          <div 
            className="fixed inset-0 lg:hidden"
            style={{ zIndex: 99998, backgroundColor: "rgba(0,0,0,0.6)" }}
            onClick={() => setIsMenuOpen(false)}
            aria-hidden="true"
          />
        )}
        <div 
          id="mobile-menu"
          className={`fixed top-0 left-0 w-full lg:hidden transition-transform duration-300 ease-out ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          style={{
            zIndex: 99999,
            height: "100vh",
            backgroundColor: "rgba(13, 15, 26, 0.98)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            overflowY: "auto",
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          aria-hidden={!isMenuOpen}
        >
          {/* Header with close button */}
          <div className="flex items-center justify-between h-16 md:h-20 px-4 border-b border-white/10">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-1" aria-label="RT Airdrops Home" tabIndex={isMenuOpen ? 0 : -1}>
              <picture>
                <source srcSet="/rt-logo.webp" type="image/webp" />
                <img src="/rt-logo.png" alt="RT Airdrops" width="44" height="40" className="h-[38px] md:h-[44px] w-auto object-contain" />
              </picture>
              <span className="text-[18px] md:text-[20px] font-bold text-white">Airdrops</span>
            </Link>
            <button
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close menu"
              tabIndex={isMenuOpen ? 0 : -1}
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>

          <nav className="px-4 py-6 flex flex-col" role="navigation" aria-label="Mobile navigation">
            <div className="flex flex-col gap-1">
                {navLinks.map((link, index) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`min-h-[48px] py-3 px-4 rounded-xl text-lg transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-[0.98] ${
                      isActive(link.path) 
                        ? "text-white font-semibold" 
                        : "text-muted-foreground active:bg-white/10"
                    }`}
                    onClick={(e) => {
                      setIsMenuOpen(false);
                      if (link.path.includes("#")) {
                        const hash = link.path.split("#")[1];
                        if (location.pathname === "/") {
                          e.preventDefault();
                          setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" }), 100);
                        } else {
                          e.preventDefault();
                          navigate("/" + "#" + hash);
                          setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" }), 400);
                        }
                      }
                    }}
                    aria-current={isActive(link.path) ? "page" : undefined}
                    style={isActive(link.path) ? { backgroundColor: 'hsl(291 63% 42% / 0.3)', animationDelay: `${index * 50}ms` } : { animationDelay: `${index * 50}ms` }}
                    tabIndex={isMenuOpen ? 0 : -1}
                  >
                    {link.name}
                  </Link>
                ))}
            </div>
              
            <div className="flex items-center justify-between py-4 px-4 mt-4 text-sm text-muted-foreground border-t border-white/10">
              {lastUpdatedText && (
                <span className={isUsingCache ? 'text-yellow-500' : ''}>
                  {isUsingCache && '📦 '}
                  {lastUpdatedText}
                </span>
              )}
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="flex items-center gap-2 text-primary min-h-[44px] px-3 active:scale-95 transition-transform"
                tabIndex={isMenuOpen ? 0 : -1}
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                Refresh
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-white/10">
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="min-h-[56px] py-4 glass-card flex flex-col items-center justify-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-95 transition-transform"
                aria-label={soundEnabled ? "Mute sound" : "Enable sound"}
                aria-pressed={soundEnabled}
                tabIndex={isMenuOpen ? 0 : -1}
              >
                {soundEnabled ? <Volume2 className="w-5 h-5" aria-hidden="true" /> : <VolumeX className="w-5 h-5" aria-hidden="true" />}
                <span className="text-xs">Sound</span>
              </button>
              <Link 
                to="/bookmarks"
                onClick={() => setIsMenuOpen(false)}
                className="min-h-[56px] py-4 glass-card flex flex-col items-center justify-center gap-1.5 relative focus:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-95 transition-transform"
                aria-label={`Bookmarks${bookmarkCount > 0 ? ` (${bookmarkCount})` : ""}`}
                tabIndex={isMenuOpen ? 0 : -1}
              >
                <Bookmark className="w-5 h-5" aria-hidden="true" />
                <span className="text-xs">Saved</span>
                {bookmarkCount > 0 && (
                  <span className="absolute top-2 right-4 min-w-[18px] h-[18px] bg-primary rounded-full text-[10px] font-bold text-primary-foreground flex items-center justify-center">
                    {bookmarkCount}
                  </span>
                )}
              </Link>
              <NotificationDropdown tabIndex={isMenuOpen ? 0 : -1} />
              <button
                onClick={handleNativeShare}
                className="min-h-[56px] py-4 glass-card flex flex-col items-center justify-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-95 transition-transform"
                aria-label="Share this page"
                tabIndex={isMenuOpen ? 0 : -1}
              >
                <Share2 className="w-5 h-5" aria-hidden="true" />
                <span className="text-xs">Share</span>
              </button>
            </div>
          </nav>
        </div>
      </>,
      document.body
    )}
    </>
  );
};

export default Header;
