import { useEffect } from "react";
import { getMessaging, onMessage } from "firebase/messaging";
import { app } from "../firebase/config";
import { toast } from "react-toastify";

const messaging = getMessaging(app);

export default function GlobalNotificationListener() {
  useEffect(() => {
    if (!("Notification" in window)) {
      console.log("❌ Notifications not supported");
      return;
    }

    const unsubscribe = onMessage(messaging, (payload) => {
      console.log("📩 Foreground Notification Received:", payload);

      const title =
        payload?.notification?.title || "New Notification";

      const body =
        payload?.notification?.body || "";

      const data = payload?.data || {};

      // 🔥 TOAST (Global UI)
      toast.info(`${title} - ${body}`, {
        position: "top-right",
        autoClose: 3000,
      });

      // 🔥 Optional: Browser Notification
      if (Notification.permission === "granted") {
        const notification = new Notification(title, {
          body: body,
          // icon: "/logo192.png",
          data: data,
        });

        // optional click handler
        notification.onclick = () => {
          window.focus();
          console.log("🔔 Notification clicked:", data);
        };
      }
    });

    return () => unsubscribe();
  }, []);

  return null;
}