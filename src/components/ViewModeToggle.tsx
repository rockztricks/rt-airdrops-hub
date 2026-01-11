import { LayoutGrid, List, Table2 } from 'lucide-react';
import { ViewMode } from '@/hooks/useFilters';

interface ViewModeToggleProps {
  value: ViewMode;
  onChange: (mode: ViewMode) => void;
}

const ViewModeToggle = ({ value, onChange }: ViewModeToggleProps) => {
  const modes: { mode: ViewMode; icon: typeof LayoutGrid; label: string }[] = [
    { mode: 'grid', icon: LayoutGrid, label: 'Grid view' },
    { mode: 'list', icon: List, label: 'List view' },
    { mode: 'table', icon: Table2, label: 'Table view' },
  ];

  return (
    <div 
      className="flex glass-card overflow-hidden"
      role="radiogroup"
      aria-label="View mode"
    >
      {modes.map(({ mode, icon: Icon, label }) => (
        <button
          key={mode}
          onClick={() => onChange(mode)}
          className={`p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center transition-colors ${
            value === mode 
              ? 'bg-primary/20 text-primary' 
              : 'text-muted-foreground hover:bg-white/10 hover:text-foreground'
          }`}
          role="radio"
          aria-checked={value === mode}
          aria-label={label}
          title={label}
        >
          <Icon className="w-5 h-5" />
        </button>
      ))}
    </div>
  );
};

export default ViewModeToggle;
