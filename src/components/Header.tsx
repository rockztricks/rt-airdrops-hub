import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Zap, Volume2, VolumeX, Bookmark, RefreshCw } from "lucide-react";
import NotificationDropdown from "./NotificationDropdown";
import { useBookmarks } from "@/hooks/useBookmarks";
import { useAirdrops } from "@/hooks/useAirdrops";
import { toast } from "@/hooks/use-toast";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const location = useLocation();
  const { bookmarkCount } = useBookmarks();
  const { refetch, isBackgroundRefreshing, lastUpdatedText, isUsingCache } = useAirdrops();
  const [isManualRefreshing, setIsManualRefreshing] = useState(false);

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

  // Close menu on escape key
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape" && isMenuOpen) {
      setIsMenuOpen(false);
    }
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Live Airdrops", path: "/#airdrops" },
    { name: "Blog", path: "/blog" },
    { name: "Calendar", path: "/#calendar" },
    { name: "About", path: "/#about" },
  ];

  const isActive = (path: string) => {
    if (path.includes("#")) {
      return location.pathname === "/";
    }
    return location.pathname === path;
  };

  const isRefreshing = isManualRefreshing || isBackgroundRefreshing;

  return (
    <header 
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-white/5"
      role="banner"
      onKeyDown={handleKeyDown}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg" aria-label="RT Airdrops Home">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-purple-500/25">
              <Zap className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <span className="text-xl font-bold gradient-text">RT Airdrops</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" role="navigation" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`nav-link font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-2 py-1 ${isActive(link.path) ? "text-foreground" : ""}`}
                aria-current={isActive(link.path) ? "page" : undefined}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            {/* Last Updated & Refresh Button */}
            <div className="hidden md:flex items-center gap-2">
              {lastUpdatedText && (
                <span className={`text-xs ${isUsingCache ? 'text-yellow-500' : 'text-muted-foreground'}`}>
                  {isUsingCache && '📦 '}
                  {lastUpdatedText}
                </span>
              )}
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="w-10 h-10 glass-card flex items-center justify-center hover:bg-white/10 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50"
                aria-label="Refresh data"
                title="Refresh airdrops data"
              >
                <RefreshCw 
                  className={`w-4 h-4 text-muted-foreground hover:text-foreground ${isRefreshing ? 'animate-spin' : ''}`} 
                  aria-hidden="true" 
                />
              </button>
            </div>

            {/* Sound Toggle */}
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

            {/* Bookmarks */}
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

            {/* Notifications */}
            <div className="hidden sm:block">
              <NotificationDropdown />
            </div>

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

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div 
          id="mobile-menu"
          className="lg:hidden bg-background/95 backdrop-blur-xl border-t border-white/5"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-2" role="navigation" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`py-3 px-4 rounded-lg text-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isActive(link.path) 
                    ? "bg-primary/10 text-foreground gradient-text font-semibold" 
                    : "text-muted-foreground hover:bg-white/5"
                }`}
                onClick={() => setIsMenuOpen(false)}
                aria-current={isActive(link.path) ? "page" : undefined}
              >
                {link.name}
              </Link>
            ))}
            
            {/* Mobile Refresh & Status */}
            <div className="flex items-center justify-between py-3 px-4 text-sm text-muted-foreground">
              {lastUpdatedText && (
                <span className={isUsingCache ? 'text-yellow-500' : ''}>
                  {isUsingCache && '📦 '}
                  {lastUpdatedText}
                </span>
              )}
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="flex items-center gap-2 text-primary"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                Refresh
              </button>
            </div>

            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/10">
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="flex-1 min-h-[44px] py-3 glass-card flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label={soundEnabled ? "Mute sound" : "Enable sound"}
                aria-pressed={soundEnabled}
              >
                {soundEnabled ? <Volume2 className="w-5 h-5" aria-hidden="true" /> : <VolumeX className="w-5 h-5" aria-hidden="true" />}
                <span>Sound</span>
              </button>
              <Link 
                to="/bookmarks"
                onClick={() => setIsMenuOpen(false)}
                className="flex-1 min-h-[44px] py-3 glass-card flex items-center justify-center gap-2 relative focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label={`Bookmarks${bookmarkCount > 0 ? ` (${bookmarkCount})` : ""}`}
              >
                <Bookmark className="w-5 h-5" aria-hidden="true" />
                <span>Saved</span>
                {bookmarkCount > 0 && (
                  <span className="absolute top-2 right-4 min-w-[16px] h-[16px] bg-primary rounded-full text-[10px] font-bold text-primary-foreground flex items-center justify-center">
                    {bookmarkCount}
                  </span>
                )}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
