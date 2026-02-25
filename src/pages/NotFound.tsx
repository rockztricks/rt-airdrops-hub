import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Ghost, Home, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      <SEO title="Page Not Found" description="The page you're looking for doesn't exist or has been moved." />

      {/* Background gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="text-center max-w-lg relative z-10">
        {/* Floating ghost icon */}
        <div className="mb-8 animate-bounce">
          <Ghost size={100} className="mx-auto text-muted-foreground/40" strokeWidth={1.2} />
        </div>

        {/* 404 with gradient */}
        <h1 className="text-[8rem] sm:text-[10rem] font-black leading-none mb-2 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-transparent bg-clip-text select-none">
          404
        </h1>

        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
          Page Not Found
        </h2>

        <p className="text-muted-foreground text-base sm:text-lg mb-10 max-w-sm mx-auto">
          The page you're looking for doesn't exist or has been moved to another dimension.
        </p>

        {/* Action buttons */}
        <div className="flex gap-4 justify-center flex-wrap">
          <Button asChild size="lg" className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:opacity-90 text-white border-0 gap-2">
            <Link to="/">
              <Home className="w-4 h-4" />
              Go Home
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="gap-2 border-white/10 hover:bg-white/5">
            <Link to="/airdrops">
              <Rocket className="w-4 h-4" />
              Browse Airdrops
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
