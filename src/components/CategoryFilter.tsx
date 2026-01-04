import { Layers, Gamepad2, Image, Brain, Server, Sparkles } from "lucide-react";

interface Category {
  id: string;
  name: string;
  icon: React.ElementType;
  count: number;
}

interface CategoryFilterProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories: Category[] = [
  { id: "all", name: "All", icon: Sparkles, count: 150 },
  { id: "defi", name: "DeFi", icon: Layers, count: 48 },
  { id: "gaming", name: "Gaming", icon: Gamepad2, count: 32 },
  { id: "nft", name: "NFT", icon: Image, count: 28 },
  { id: "ai", name: "AI", icon: Brain, count: 24 },
  { id: "infrastructure", name: "Infrastructure", icon: Server, count: 18 },
];

const CategoryFilter = ({ activeCategory, onCategoryChange }: CategoryFilterProps) => {
  return (
    <section className="py-6 md:py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-2 md:gap-3 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                onClick={() => onCategoryChange(category.id)}
                className={`flex items-center gap-1.5 md:gap-2 px-3 md:px-5 py-2.5 md:py-3 min-h-[44px] rounded-full whitespace-nowrap transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/25"
                    : "glass-card hover:bg-white/10 text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="font-medium text-sm md:text-base">{category.name}</span>
                <span className={`text-xs px-1.5 md:px-2 py-0.5 rounded-full ${
                  isActive ? "bg-white/20" : "bg-white/5"
                }`}>
                  {category.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoryFilter;
