import { ExternalLink, Clock, DollarSign, Users } from "lucide-react";

export interface Airdrop {
  id: string;
  name: string;
  description: string;
  logo: string;
  value: string;
  participants: string;
  deadline: string;
  status: "active" | "upcoming" | "ended";
  difficulty: "easy" | "medium" | "hard";
  chain: string;
}

interface AirdropCardProps {
  airdrop: Airdrop;
}

const AirdropCard = ({ airdrop }: AirdropCardProps) => {
  const statusClasses = {
    active: "status-active",
    upcoming: "status-upcoming",
    ended: "status-ended",
  };

  const difficultyColors = {
    easy: "text-emerald-400",
    medium: "text-yellow-400",
    hard: "text-red-400",
  };

  return (
    <div className="glass-card-hover p-6 group">
      <div className="flex items-start gap-4 mb-4">
        {/* Logo */}
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-2xl font-bold shrink-0 group-hover:scale-110 transition-transform duration-300">
          {airdrop.logo}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-lg truncate">{airdrop.name}</h3>
            <span className={`status-badge ${statusClasses[airdrop.status]}`}>
              {airdrop.status}
            </span>
          </div>
          <p className="text-muted-foreground text-sm line-clamp-2">{airdrop.description}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-emerald-400" />
          <div>
            <p className="text-xs text-muted-foreground">Est. Value</p>
            <p className="font-semibold text-sm">{airdrop.value}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-blue-400" />
          <div>
            <p className="text-xs text-muted-foreground">Participants</p>
            <p className="font-semibold text-sm">{airdrop.participants}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-purple-400" />
          <div>
            <p className="text-xs text-muted-foreground">Deadline</p>
            <p className="font-semibold text-sm">{airdrop.deadline}</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-white/5">
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground px-2 py-1 bg-white/5 rounded-md">
            {airdrop.chain}
          </span>
          <span className={`text-xs ${difficultyColors[airdrop.difficulty]}`}>
            {airdrop.difficulty.charAt(0).toUpperCase() + airdrop.difficulty.slice(1)}
          </span>
        </div>
        <button className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors">
          Claim Now
          <ExternalLink className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default AirdropCard;
