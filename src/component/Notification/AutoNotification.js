import { useEffect } from "react";
import { requestPermission } from "../../firebase/messaging";

export default function AutoNotification() {
  useEffect(() => {
    const init = async () => {
      try {
        const rawUser = localStorage.getItem("medarphaUser");

        if (!rawUser) {
          console.log("⏳ Waiting for user login...");
          return;
        }

        const user = JSON.parse(rawUser);
        const userId = user?.userId || user?.id;

        if (!userId) {
          console.log("❌ User ID missing");
          return;
        }

        const sentKey = `tokenSent_${userId}`;

        // 🔥 prevent duplicate API calls
        const alreadySent = localStorage.getItem(sentKey);
        if (alreadySent) {
          console.log("⚠️ Token already sent for this user");
          return;
        }

        // ❌ permission check
        if (Notification.permission === "denied") {
          console.log("❌ Notification permission denied");
          return;
        }

        console.log("🔔 Initializing FCM...");

        // 🔥 generate token
        const token = await requestPermission();

        if (!token) {
          console.log("❌ FCM token not generated");
          return;
        }

        console.log("📡 FCM TOKEN:", token);

        // 🔥 send token to backend
        const res = await fetch(
          `https://online-tech.in/api/Coupan/GetNotificationByUserId?userId=${userId}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              userId,
              fcmToken: token,
            }),
          }
        );

        const data = await res.json();
        console.log("✅ Backend Response:", data);

        // mark as sent
        localStorage.setItem(sentKey, "true");

        console.log("✅ Token stored successfully");
      } catch (error) {
        console.error("❌ AutoNotification Error:", error);
      }
    };

    init();
  }, []);

  return null;
}