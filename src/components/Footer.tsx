import React from "react";
import { Link } from "react-router-dom";
import { Zap, Twitter, Send, Github, Youtube, MessageCircle } from "lucide-react";

const Footer = React.forwardRef<HTMLElement>((_, ref) => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    explore: [
      { name: "Live Airdrops", href: "/#airdrops" },
      { name: "Upcoming Drops", href: "/#upcoming" },
      { name: "Ended Airdrops", href: "/#ended" },
      { name: "Leaderboard", href: "/#leaderboard" },
    ],
    resources: [
      { name: "Getting Started", href: "/blog" },
      { name: "Safety Guide", href: "/blog" },
      { name: "Wallet Setup", href: "/blog" },
      { name: "FAQ", href: "/#faq" },
    ],
    company: [
      { name: "About Us", href: "/about" },
      { name: "Contact", href: "/contact" },
      { name: "Disclaimer", href: "/disclaimer" },
      { name: "Privacy Policy", href: "/privacy" },
    ],
  };

  const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter", color: undefined },
    { icon: Send, href: "https://t.me/rtairdrops", label: "Telegram", color: "#229ED9" },
    { icon: MessageCircle, href: "#", label: "Discord", color: undefined },
    { icon: Youtube, href: "#", label: "YouTube", color: undefined },
    { icon: Github, href: "#", label: "GitHub", color: undefined },
  ];

  return (
    <footer ref={ref} className="border-t border-white/5 bg-background" role="contentinfo">
      <div className="container mx-auto px-4 py-10 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg" aria-label="RT Airdrops Home">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/25">
                <Zap className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <span className="text-xl font-bold gradient-text">RT Airdrops</span>
            </Link>
            <p className="text-muted-foreground text-sm mb-6 max-w-sm">
              Your trusted source for verified cryptocurrency airdrops. We research, verify, and deliver the best opportunities directly to you.
            </p>
            <div className="flex items-center gap-2 sm:gap-3" role="list" aria-label="Social media links">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={`Follow us on ${social.label}`}
                  className="w-10 h-10 min-w-[44px] min-h-[44px] glass-card flex items-center justify-center hover:bg-white/10 hover:border-purple-500/30 transition-all duration-200 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <social.icon className={`w-5 h-5 transition-colors ${social.color ? '' : 'text-muted-foreground group-hover:text-foreground'}`} style={social.color ? { color: social.color } : undefined} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore Links */}
          <nav aria-label="Explore">
            <h4 className="font-semibold mb-4 text-foreground">Explore</h4>
            <ul className="space-y-3">
              {footerLinks.explore.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm focus:outline-none focus-visible:underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Resources Links */}
          <nav aria-label="Resources">
            <h4 className="font-semibold mb-4 text-foreground">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm focus:outline-none focus-visible:underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company Links */}
          <nav aria-label="Company">
            <h4 className="font-semibold mb-4 text-foreground">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm focus:outline-none focus-visible:underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 mt-10 md:mt-12 pt-6 md:pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs md:text-sm text-center md:text-left">
            © {currentYear} RT Airdrops. All rights reserved.
          </p>
          <nav className="flex items-center gap-4 md:gap-6 text-xs md:text-sm text-muted-foreground" aria-label="Legal">
            <Link to="/privacy" className="hover:text-foreground transition-colors focus:outline-none focus-visible:underline">Privacy</Link>
            <Link to="/disclaimer" className="hover:text-foreground transition-colors focus:outline-none focus-visible:underline">Disclaimer</Link>
            <a href="/api/sitemap.xml" className="hover:text-foreground transition-colors focus:outline-none focus-visible:underline" target="_blank" rel="noopener noreferrer">Sitemap</a>
          </nav>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = "Footer";

export default Footer;
