import { useState, useRef, useEffect } from "react";
import { Bell, Check, Trash2, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { useNotifications } from "@/hooks/useNotifications";
import { useOneSignal } from "@/hooks/useOneSignal";

interface NotificationDropdownProps {
  tabIndex?: number;
}

const NotificationDropdown = ({ tabIndex }: NotificationDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification } = useNotifications();
  const { isSubscribed, subscribe, unsubscribe } = useOneSignal();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
    }
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  const handleBellClick = async () => {
    if (!isSubscribed) {
      await subscribe();
    } else {
      setIsOpen(!isOpen);
    }
  };

  const formatTime = (timestamp: number) => {
    const diff = Date.now() - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return "Just now";
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "airdrop":
        return "🎁";
      case "news":
        return "📰";
      case "system":
        return "⚙️";
      default:
        return "🔔";
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Bell Button - Desktop */}
      <button
        onClick={handleBellClick}
        className="hidden sm:flex relative w-10 h-10 glass-card items-center justify-center hover:bg-white/10 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ""}`}
        aria-expanded={isOpen}
        aria-haspopup="true"
        tabIndex={tabIndex}
      >
        <Bell className="w-5 h-5 text-muted-foreground hover:text-foreground" aria-hidden="true" />
        {isSubscribed && (
          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-background" />
        )}
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-red-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center animate-pulse">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {/* Mobile Menu Style Button */}
      <button
        onClick={handleBellClick}
        className="sm:hidden min-h-[56px] w-full py-4 glass-card flex flex-col items-center justify-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-95 transition-transform relative"
        aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ""}`}
        aria-expanded={isOpen}
        aria-haspopup="true"
        tabIndex={tabIndex}
      >
        <Bell className="w-5 h-5" aria-hidden="true" />
        <span className="text-xs">Alerts</span>
        {isSubscribed && (
          <span className="absolute top-2 right-6 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-background" />
        )}
        {unreadCount > 0 && (
          <span className="absolute top-2 right-4 min-w-[18px] h-[18px] bg-red-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {isOpen && (
        <>
          {/* Mobile backdrop */}
          <div 
            className="sm:hidden fixed inset-0 bg-black/50 z-40" 
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          
          <div 
            className="fixed sm:absolute inset-x-4 sm:inset-x-auto bottom-4 sm:bottom-auto sm:right-0 sm:top-12 sm:w-96 bg-card border border-white/10 rounded-xl shadow-xl overflow-hidden z-50 animate-fade-in max-h-[70vh] sm:max-h-none"
            role="menu"
            aria-label="Notifications"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/10 sticky top-0 bg-card z-10">
              <h3 className="font-semibold">Notifications</h3>
              <div className="flex items-center gap-3">
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="text-xs text-primary hover:underline flex items-center gap-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded min-h-[32px] px-2"
                  >
                    <Check className="w-3 h-3" aria-hidden="true" />
                    Mark all read
                  </button>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  className="sm:hidden min-w-[32px] min-h-[32px] flex items-center justify-center text-muted-foreground hover:text-foreground"
                  aria-label="Close notifications"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* OneSignal subscription status */}
            {isSubscribed && (
              <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between bg-green-500/5">
                <span className="text-sm text-muted-foreground">🔔 You're subscribed to airdrop alerts</span>
                <button
                  onClick={async () => {
                    await unsubscribe();
                  }}
                  className="text-xs text-red-400 hover:text-red-300 hover:underline min-h-[32px] px-2"
                >
                  Unsubscribe
                </button>
              </div>
            )}

            {/* Notifications List */}
            <div className="max-h-80 sm:max-h-80 overflow-y-auto overscroll-contain">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">
                  <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" aria-hidden="true" />
                  <p>No notifications yet</p>
                </div>
              ) : (
                notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`relative p-4 border-b border-white/5 active:bg-white/10 transition-colors ${
                      !notification.read ? "bg-primary/5" : ""
                    }`}
                    role="menuitem"
                  >
                    {!notification.read && (
                      <span className="absolute left-2 top-1/2 -translate-y-1/2 w-2 h-2 bg-primary rounded-full" aria-hidden="true" />
                    )}

                    <div className="flex gap-3 pl-3">
                      <span className="text-xl" aria-hidden="true">{getTypeIcon(notification.type)}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-medium text-sm truncate">{notification.title}</h4>
                          <span className="text-xs text-muted-foreground whitespace-nowrap">
                            {formatTime(notification.timestamp)}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                          {notification.message}
                        </p>
                        <div className="flex items-center gap-3 mt-3">
                          {notification.link && (
                            <Link
                              to={notification.link}
                              onClick={() => {
                                markAsRead(notification.id);
                                setIsOpen(false);
                              }}
                              className="text-xs text-primary hover:underline flex items-center gap-1 min-h-[32px] px-2 -ml-2"
                            >
                              View <ExternalLink className="w-3 h-3" aria-hidden="true" />
                            </Link>
                          )}
                          {!notification.read && (
                            <button
                              onClick={() => markAsRead(notification.id)}
                              className="text-xs text-muted-foreground hover:text-foreground min-h-[32px] px-2"
                            >
                              Mark read
                            </button>
                          )}
                          <button
                            onClick={() => deleteNotification(notification.id)}
                            className="text-xs text-muted-foreground hover:text-red-400 ml-auto min-h-[32px] min-w-[32px] flex items-center justify-center"
                            aria-label={`Delete notification: ${notification.title}`}
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default NotificationDropdown;
