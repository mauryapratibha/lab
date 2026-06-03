import React, { useEffect, useState } from "react";
import { getMessaging, onMessage } from "firebase/messaging";
import { app } from "../firebase/config";
import { requestPermission } from "../firebase/messaging";

const messaging = getMessaging(app);

export default function NotificationTest() {
  const [fcmToken, setFcmToken] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const initFCM = async () => {
      try {
        // 🔐 Get token from SINGLE SOURCE (clean architecture)
        const token = await requestPermission();

        if (token) {
          console.log("✅ FCM Token:", token);
          setFcmToken(token);
        } else {
          console.log("❌ Token not generated");
        }
      } catch (err) {
        console.error("🔥 FCM Error:", err);
      }
    };

    initFCM();

    // 📩 Foreground listener
    const unsubscribe = onMessage(messaging, (payload) => {
      console.log("📩 Foreground notification:", payload);

      setMessages((prev) => [...prev, payload]);

      if (payload?.notification) {
        console.log(
          "🔔",
          payload.notification.title,
          payload.notification.body
        );
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="p-5">
      <h2 className="text-lg font-bold mb-3">
        Firebase Push Notification Test
      </h2>

      {/* TOKEN */}
      {fcmToken ? (
        <div>
          <p className="font-semibold">FCM Token:</p>
          <textarea
            className="w-full border p-2 h-24"
            readOnly
            value={fcmToken}
          />

          <p className="text-sm text-gray-600 mt-2">
            Copy token and send test notification from Firebase Console
          </p>
        </div>
      ) : (
        <p>Requesting notification permission...</p>
      )}

      {/* MESSAGES */}
      {messages.length > 0 && (
        <div className="mt-5">
          <h4 className="font-semibold">Received Messages</h4>

          <ul className="text-sm space-y-2 mt-2">
            {messages.map((msg, idx) => (
              <li key={idx} className="border p-2 rounded">
                {JSON.stringify(msg)}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}