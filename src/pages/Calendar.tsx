import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import BackToTop from "@/components/BackToTop";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface AirdropEntry {
  id: string;
  name: string;
  date: Date;
  status: "confirmed" | "tentative";
  description: string;
}

interface BlogEntry {
  id: string;
  title: string;
  date: Date;
  category: string;
}

const PLACEHOLDER_AIRDROPS: AirdropEntry[] = [
  { id: "1", name: "ZkSync Token Drop", date: new Date(2026, 2, 12), status: "confirmed", description: "ZkSync is distributing tokens to early users who bridged and interacted with the protocol. Eligible wallets will receive allocations based on activity." },
  { id: "2", name: "LayerZero Season 2", date: new Date(2026, 2, 18), status: "tentative", description: "LayerZero's second airdrop season targeting cross-chain messaging users. Snapshot details pending official announcement." },
  { id: "3", name: "Scroll Mainnet Rewards", date: new Date(2026, 2, 25), status: "confirmed", description: "Scroll is rewarding early mainnet adopters with token allocations. Users who deployed contracts and provided liquidity are eligible." },
  { id: "4", name: "Starknet DeFi Round", date: new Date(2026, 3, 3), status: "tentative", description: "Starknet's DeFi-focused airdrop for users who participated in lending, swapping, and LP activities on the network." },
];

const PLACEHOLDER_BLOGS: BlogEntry[] = [
  { id: "1", title: "How to Qualify for the Next Big Airdrop", date: new Date(2026, 2, 10), category: "Guide" },
  { id: "2", title: "Top 5 Testnets to Farm in March", date: new Date(2026, 2, 15), category: "Analysis" },
  { id: "3", title: "Airdrop Tax Guide 2026", date: new Date(2026, 2, 22), category: "Education" },
  { id: "4", title: "ZkSync Airdrop Deep Dive", date: new Date(2026, 2, 28), category: "Review" },
];

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const categoryColors: Record<string, string> = {
  Guide: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Analysis: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  Education: "bg-green-500/20 text-green-400 border-green-500/30",
  Review: "bg-orange-500/20 text-orange-400 border-orange-500/30",
};

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 2, 1));
  const [selectedAirdrop, setSelectedAirdrop] = useState<AirdropEntry | null>(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const getAirdropsForDay = (day: number) =>
    PLACEHOLDER_AIRDROPS.filter(a => a.date.getFullYear() === year && a.date.getMonth() === month && a.date.getDate() === day);

  const calendarCells = [];
  for (let i = 0; i < firstDay; i++) calendarCells.push(null);
  for (let d = 1; d <= daysInMonth; d++) calendarCells.push(d);

  return (
    <div className="min-h-screen bg-background">
      <SEO title="Airdrop Calendar" description="Track upcoming airdrops and latest blog posts on the RT Airdrops calendar." url="/calendar" />
      <Header />
      <main className="relative z-10 pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Page Heading */}
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
              Airdrop <span className="gradient-text">Calendar</span>
            </h1>
            <p className="text-muted-foreground text-sm mt-3">Track upcoming airdrops and latest blog posts</p>
          </div>

          {/* SECTION A — Calendar Grid */}
          <section className="mb-16">
            <div className="glass-card p-4 md:p-6 rounded-2xl">
              {/* Month Navigation */}
              <div className="flex items-center justify-between mb-6">
                <button onClick={prevMonth} className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-secondary transition-colors" aria-label="Previous month">
                  <ChevronLeft className="w-5 h-5 text-foreground" />
                </button>
                <h2 className="text-xl font-semibold text-foreground">{MONTHS[month]} {year}</h2>
                <button onClick={nextMonth} className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-secondary transition-colors" aria-label="Next month">
                  <ChevronRight className="w-5 h-5 text-foreground" />
                </button>
              </div>

              {/* Day Headers */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {DAYS.map(d => (
                  <div key={d} className="text-center text-xs font-medium text-muted-foreground py-2">{d}</div>
                ))}
              </div>

              {/* Calendar Cells */}
              <div className="grid grid-cols-7 gap-1">
                {calendarCells.map((day, i) => {
                  const airdrops = day ? getAirdropsForDay(day) : [];
                  const isToday = day && new Date().getFullYear() === year && new Date().getMonth() === month && new Date().getDate() === day;
                  return (
                    <div
                      key={i}
                      className={`min-h-[72px] md:min-h-[90px] rounded-xl p-1.5 md:p-2 text-sm transition-colors ${
                        day ? "bg-secondary/40 hover:bg-secondary/70" : ""
                      } ${isToday ? "ring-1 ring-primary/50" : ""}`}
                    >
                      {day && (
                        <>
                          <span className={`text-xs font-medium ${isToday ? "text-primary" : "text-muted-foreground"}`}>{day}</span>
                          <div className="mt-1 space-y-1">
                            {airdrops.map(a => (
                              <button
                                key={a.id}
                                onClick={() => setSelectedAirdrop(a)}
                                className="w-full text-left text-[10px] md:text-xs px-1.5 py-0.5 rounded-md bg-card/80 hover:bg-card text-foreground truncate flex items-center gap-1.5 transition-colors"
                              >
                                <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${a.status === "confirmed" ? "bg-green-500" : "bg-yellow-500"}`} />
                                <span className="truncate">{a.name}</span>
                              </button>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="flex items-center gap-6 mt-4 pt-4 border-t border-border">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="w-2 h-2 rounded-full bg-green-500" /> Confirmed
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="w-2 h-2 rounded-full bg-yellow-500" /> Tentative
                </div>
              </div>
            </div>
          </section>

          {/* SECTION B — Blog Schedule */}
          <section>
            <h2 className="text-2xl sm:text-3xl font-bold mb-6">
              Blog <span className="gradient-text">Schedule</span>
            </h2>
            <div className="relative pl-6 border-l-2 border-border space-y-6">
              {PLACEHOLDER_BLOGS.map(blog => (
                <div key={blog.id} className="relative group">
                  <span className="absolute -left-[calc(1.5rem+5px)] top-2 w-2.5 h-2.5 rounded-full bg-primary border-2 border-background" />
                  <div className="glass-card p-4 rounded-xl hover:bg-secondary/30 transition-colors">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-xs text-muted-foreground">
                        {blog.date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </span>
                      <Badge variant="outline" className={`text-[10px] ${categoryColors[blog.category] || ""}`}>
                        {blog.category}
                      </Badge>
                    </div>
                    <h3 className="text-sm md:text-base font-medium text-foreground">{blog.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
      <BackToTop />

      {/* Airdrop Detail Modal */}
      <Dialog open={!!selectedAirdrop} onOpenChange={() => setSelectedAirdrop(null)}>
        <DialogContent className="bg-card border-border">
          {selectedAirdrop && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-foreground">
                  <span className={`w-2 h-2 rounded-full ${selectedAirdrop.status === "confirmed" ? "bg-green-500" : "bg-yellow-500"}`} />
                  {selectedAirdrop.name}
                </DialogTitle>
                <DialogDescription className="text-muted-foreground">
                  {selectedAirdrop.date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
                  {" · "}
                  <span className={selectedAirdrop.status === "confirmed" ? "text-green-400" : "text-yellow-400"}>
                    {selectedAirdrop.status === "confirmed" ? "Confirmed" : "Tentative"}
                  </span>
                </DialogDescription>
              </DialogHeader>
              <p className="text-sm text-muted-foreground mt-2">{selectedAirdrop.description}</p>
              <Button className="mt-4 w-full" onClick={() => setSelectedAirdrop(null)}>
                Learn More
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Calendar;
