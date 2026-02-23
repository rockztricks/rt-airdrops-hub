import { useState, useEffect, useMemo } from "react";
import { List, ChevronDown, ChevronUp } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

interface TocHeading {
  id: string;
  text: string;
  level: number;
}

interface Props {
  contentHtml: string;
}

const ArticleTableOfContents = ({ contentHtml }: Props) => {
  const isMobile = useIsMobile();
  const [activeId, setActiveId] = useState("");
  const [collapsed, setCollapsed] = useState(true);

  const headings = useMemo(() => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(contentHtml, "text/html");
    const els = doc.querySelectorAll("h2, h3");
    const items: TocHeading[] = [];
    els.forEach((el, i) => {
      const id = el.id || `heading-${i}`;
      items.push({
        id,
        text: el.textContent?.trim() || "",
        level: el.tagName === "H2" ? 2 : 3,
      });
    });
    return items;
  }, [contentHtml]);

  // Inject IDs into the actual DOM content headings
  useEffect(() => {
    const container = document.querySelector(".article-content");
    if (!container) return;
    const els = container.querySelectorAll("h2, h3");
    els.forEach((el, i) => {
      if (!el.id) el.id = `heading-${i}`;
    });
  }, [contentHtml]);

  // Scroll spy
  useEffect(() => {
    if (headings.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0.1 }
    );

    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length < 3) return null;

  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveId(id);
      if (isMobile) setCollapsed(true);
    }
  };

  const tocList = (
    <nav aria-label="Table of contents">
      <ul className="space-y-1">
        {headings.map((h) => (
          <li key={h.id}>
            <button
              onClick={() => handleClick(h.id)}
              className={`w-full text-left text-sm py-1.5 px-3 rounded-lg transition-all duration-200 ${
                h.level === 3 ? "pl-6" : ""
              } ${
                activeId === h.id
                  ? "bg-primary/15 text-primary font-medium border-l-2 border-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/5"
              }`}
            >
              {h.text}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );

  // Mobile: collapsible card above content
  if (isMobile) {
    return (
      <div className="glass-card mb-8">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center justify-between w-full p-4 text-sm font-semibold text-foreground"
        >
          <span className="flex items-center gap-2">
            <List className="w-4 h-4 text-primary" />
            Table of Contents
          </span>
          {collapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
        </button>
        {!collapsed && <div className="px-4 pb-4">{tocList}</div>}
      </div>
    );
  }

  // Desktop: sticky sidebar
  return (
    <div className="sticky top-24 glass-card p-5 max-h-[calc(100vh-8rem)] overflow-y-auto">
      <div className="flex items-center gap-2 mb-4 text-sm font-semibold text-foreground">
        <List className="w-4 h-4 text-primary" />
        On This Page
      </div>
      {tocList}
    </div>
  );
};

export default ArticleTableOfContents;
