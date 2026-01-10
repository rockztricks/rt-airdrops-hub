import { useState, useRef, useEffect } from "react";
import { ImageOff, Loader2 } from "lucide-react";

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  placeholderClassName?: string;
  showSpinner?: boolean;
  fallbackSrc?: string;
}

const LazyImage = ({ 
  src, 
  alt, 
  className = "", 
  placeholderClassName = "",
  showSpinner = true,
  fallbackSrc = "/placeholder.svg"
}: LazyImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [imageSrc, setImageSrc] = useState(src);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "100px" }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Reset state when src changes
  useEffect(() => {
    setImageSrc(src);
    setIsLoaded(false);
    setHasError(false);
  }, [src]);

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      setImageSrc(fallbackSrc);
    }
  };

  const handleLoad = () => {
    setIsLoaded(true);
  };

  return (
    <div ref={imgRef} className={`relative overflow-hidden ${placeholderClassName}`}>
      {/* Blur placeholder with shimmer effect */}
      <div 
        className={`absolute inset-0 bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 bg-[length:200%_100%] transition-opacity duration-500 ${
          isLoaded ? "opacity-0" : "opacity-100 animate-shimmer"
        }`}
      />
      
      {/* Loading spinner */}
      {!isLoaded && showSpinner && isInView && !hasError && (
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <Loader2 className="w-6 h-6 text-muted-foreground animate-spin" />
        </div>
      )}

      {/* Error state */}
      {hasError && !isLoaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 text-muted-foreground">
          <ImageOff className="w-8 h-8 mb-2" />
          <span className="text-xs">Failed to load</span>
        </div>
      )}
      
      {/* Actual image - only load when in view */}
      {isInView && (
        <img
          src={imageSrc}
          alt={alt}
          loading="lazy"
          onLoad={handleLoad}
          onError={handleError}
          className={`transition-all duration-500 ${
            isLoaded 
              ? "opacity-100 blur-0 scale-100" 
              : "opacity-0 blur-sm scale-105"
          } ${className}`}
        />
      )}
    </div>
  );
};

export default LazyImage;
