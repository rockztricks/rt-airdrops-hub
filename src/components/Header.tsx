import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Zap, Volume2, VolumeX, Bell } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [hasNotifications] = useState(true);
  const location = useLocation();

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

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-white/5">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-purple-500/25">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">RT Airdrops</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`nav-link font-medium ${isActive(link.path) ? "text-foreground" : ""}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            {/* Sound Toggle */}
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="hidden sm:flex w-10 h-10 glass-card items-center justify-center hover:bg-white/10 transition-all duration-200"
            >
              {soundEnabled ? (
                <Volume2 className="w-5 h-5 text-muted-foreground hover:text-foreground" />
              ) : (
                <VolumeX className="w-5 h-5 text-muted-foreground hover:text-foreground" />
              )}
            </button>

            {/* Notifications */}
            <button className="hidden sm:flex relative w-10 h-10 glass-card items-center justify-center hover:bg-white/10 transition-all duration-200">
              <Bell className="w-5 h-5 text-muted-foreground hover:text-foreground" />
              {hasNotifications && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              )}
            </button>

            {/* CTA Button */}
            <button className="hidden md:block glow-button text-sm">
              Connect Wallet
            </button>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center text-foreground"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-background/95 backdrop-blur-xl border-t border-white/5">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`py-3 px-4 rounded-lg text-lg transition-colors ${
                  isActive(link.path) 
                    ? "bg-primary/10 text-foreground gradient-text font-semibold" 
                    : "text-muted-foreground hover:bg-white/5"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/10">
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="flex-1 min-h-[44px] py-3 glass-card flex items-center justify-center gap-2"
              >
                {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                <span>Sound</span>
              </button>
              <button className="flex-1 min-h-[44px] py-3 glass-card flex items-center justify-center gap-2 relative">
                <Bell className="w-5 h-5" />
                <span>Alerts</span>
                {hasNotifications && (
                  <span className="absolute top-2 right-4 w-2 h-2 bg-red-500 rounded-full" />
                )}
              </button>
            </div>
            <button className="glow-button mt-4 min-h-[44px]">
              Connect Wallet
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
