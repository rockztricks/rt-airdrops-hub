import { useState, useEffect, useCallback } from "react";

let isInitialized = false;

export const initOneSignal = async () => {
  if (isInitialized || !import.meta.env.PROD) return;

  const appId = import.meta.env.VITE_ONESIGNAL_APP_ID;
  const safariWebId = import.meta.env.VITE_ONESIGNAL_SAFARI_WEB_ID;

  if (!appId) return;

  try {
    const OneSignal = (await import("react-onesignal")).default;
    await OneSignal.init({
      appId,
      safari_web_id: safariWebId,
      notifyButton: {
        enable: false,
      } as any,
      allowLocalhostAsSecureOrigin: true,
    });
    isInitialized = true;
  } catch {
    // silent fail
  }
};

export const useOneSignal = () => {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isReady, setIsReady] = useState(false);

  const checkSubscription = useCallback(async () => {
    if (!import.meta.env.PROD) {
      setIsReady(true);
      return;
    }
    try {
      const OneSignal = (await import("react-onesignal")).default;
      const optedIn = OneSignal.User?.PushSubscription?.optedIn;
      setIsSubscribed(!!optedIn);
      setIsReady(true);
    } catch {
      setIsReady(true);
    }
  }, []);

  useEffect(() => {
    checkSubscription();
  }, [checkSubscription]);

  const subscribe = useCallback(async () => {
    if (!import.meta.env.PROD) return;
    try {
      const OneSignal = (await import("react-onesignal")).default;
      await OneSignal.Slidedown.promptPush();
      setTimeout(() => checkSubscription(), 2000);
    } catch {
      // silent fail
    }
  }, [checkSubscription]);

  const unsubscribe = useCallback(async () => {
    if (!import.meta.env.PROD) return;
    try {
      const OneSignal = (await import("react-onesignal")).default;
      await OneSignal.User.PushSubscription.optOut();
      setIsSubscribed(false);
    } catch {
      // silent fail
    }
  }, []);

  return { isSubscribed, isReady, subscribe, unsubscribe, checkSubscription };
};
