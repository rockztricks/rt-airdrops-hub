import { useState, useRef, useEffect } from 'react';
import { Search, X, Sparkles } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  resultCount?: number;
  totalCount?: number;
  placeholder?: string;
  suggestions?: string[];
}

const SearchBar = ({
  value,
  onChange,
  resultCount,
  totalCount,
  placeholder = "Search airdrops...",
  suggestions = [],
}: SearchBarProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus on "/" key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement !== inputRef.current) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Filter suggestions based on input
  const filteredSuggestions = suggestions.filter(s => 
    s.toLowerCase().includes(value.toLowerCase()) && s.toLowerCase() !== value.toLowerCase()
  ).slice(0, 5);

  return (
    <div className="relative w-full">
      <div 
        className={`relative flex items-center transition-all duration-300 ${
          isFocused ? 'ring-2 ring-primary/50' : ''
        }`}
      >
        <Search 
          className="absolute left-4 w-5 h-5 text-muted-foreground pointer-events-none" 
          aria-hidden="true" 
        />
        
        <input
          ref={inputRef}
          type="search"
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => {
            setIsFocused(true);
            setShowSuggestions(true);
          }}
          onBlur={() => {
            setIsFocused(false);
            // Delay to allow clicking suggestions
            setTimeout(() => setShowSuggestions(false), 200);
          }}
          placeholder={placeholder}
          className="w-full pl-12 pr-20 py-3 md:py-4 bg-transparent border-none focus:outline-none text-foreground placeholder:text-muted-foreground min-h-[48px]"
          aria-label="Search airdrops"
          aria-describedby={resultCount !== undefined ? "search-results-count" : undefined}
        />

        {/* Keyboard hint */}
        {!value && !isFocused && (
          <kbd className="absolute right-16 hidden sm:flex items-center gap-1 px-2 py-1 text-xs text-muted-foreground bg-white/5 rounded border border-white/10">
            <span>/</span>
          </kbd>
        )}

        {/* Clear button */}
        {value && (
          <button
            onClick={() => onChange('')}
            className="absolute right-4 p-1.5 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Clear search"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        )}
      </div>

      {/* Result count */}
      {value && resultCount !== undefined && (
        <p 
          id="search-results-count"
          className="text-xs text-muted-foreground mt-2 flex items-center gap-1"
        >
          <Sparkles className="w-3 h-3" />
          Showing {resultCount} of {totalCount} airdrops
        </p>
      )}

      {/* Suggestions dropdown */}
      {showSuggestions && filteredSuggestions.length > 0 && value.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 glass-card border border-white/10 rounded-lg overflow-hidden z-50 animate-fade-in">
          {filteredSuggestions.map((suggestion, i) => (
            <button
              key={suggestion}
              className="w-full px-4 py-3 text-left text-sm hover:bg-white/10 transition-colors flex items-center gap-2"
              onClick={() => {
                onChange(suggestion);
                setShowSuggestions(false);
              }}
            >
              <Search className="w-4 h-4 text-muted-foreground" />
              <HighlightMatch text={suggestion} query={value} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// Helper component to highlight matching text
export const HighlightMatch = ({ text, query }: { text: string; query: string }) => {
  if (!query.trim()) return <span>{text}</span>;

  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  const parts = text.split(regex);

  return (
    <span>
      {parts.map((part, i) => 
        regex.test(part) ? (
          <mark key={i} className="bg-primary/30 text-foreground rounded px-0.5">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </span>
  );
};

export default SearchBar;
