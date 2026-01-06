import { useState, useEffect, useCallback } from 'react';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'airdrop' | 'news' | 'system';
  read: boolean;
  timestamp: number;
  link?: string;
}

const NOTIFICATIONS_KEY = 'rt-airdrops-notifications';

// Sample notifications - in production, these would come from an API
const defaultNotifications: Notification[] = [
  {
    id: '1',
    title: 'New Airdrop Alert!',
    message: 'Arbitrum is launching a new rewards program. Check it out!',
    type: 'airdrop',
    read: false,
    timestamp: Date.now() - 1000 * 60 * 30, // 30 mins ago
    link: '/#airdrops',
  },
  {
    id: '2',
    title: 'LayerZero Update',
    message: 'New bridging opportunities available on LayerZero.',
    type: 'news',
    read: false,
    timestamp: Date.now() - 1000 * 60 * 60 * 2, // 2 hours ago
  },
  {
    id: '3',
    title: 'Welcome to RT Airdrops!',
    message: 'Thanks for joining! Enable notifications for airdrop alerts.',
    type: 'system',
    read: false,
    timestamp: Date.now() - 1000 * 60 * 60 * 24, // 1 day ago
  },
];

export const useNotifications = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(NOTIFICATIONS_KEY);
      if (stored) {
        setNotifications(JSON.parse(stored));
      } else {
        // Initialize with default notifications
        setNotifications(defaultNotifications);
        localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(defaultNotifications));
      }
    } catch (error) {
      console.error('Failed to load notifications:', error);
      setNotifications(defaultNotifications);
    }
  }, []);

  const saveNotifications = useCallback((items: Notification[]) => {
    try {
      localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(items));
      setNotifications(items);
    } catch (error) {
      console.error('Failed to save notifications:', error);
    }
  }, []);

  const markAsRead = useCallback((id: string) => {
    const updated = notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    );
    saveNotifications(updated);
  }, [notifications, saveNotifications]);

  const markAllAsRead = useCallback(() => {
    const updated = notifications.map(n => ({ ...n, read: true }));
    saveNotifications(updated);
  }, [notifications, saveNotifications]);

  const deleteNotification = useCallback((id: string) => {
    const updated = notifications.filter(n => n.id !== id);
    saveNotifications(updated);
  }, [notifications, saveNotifications]);

  const addNotification = useCallback((notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: Notification = {
      ...notification,
      id: crypto.randomUUID(),
      timestamp: Date.now(),
      read: false,
    };
    saveNotifications([newNotification, ...notifications]);
  }, [notifications, saveNotifications]);

  const unreadCount = notifications.filter(n => !n.read).length;

  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    addNotification,
  };
};
