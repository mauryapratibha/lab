importScripts("https://www.gstatic.com/firebasejs/9.22.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.22.2/firebase-messaging-compat.js");

console.log("🔥 Firebase SW Loaded");

// ===============================
// 🔥 FIREBASE INIT
// ===============================
firebase.initializeApp({
  apiKey: "AIzaSyDpaF9S9cFZi-dog9wkG3yBCMnnqJKGMnA",
  authDomain: "medrphalab-c9bae.firebaseapp.com",
  projectId: "medrphalab-c9bae",
  storageBucket: "medrphalab-c9bae.appspot.com",
  messagingSenderId: "263734988551",
  appId: "1:263734988551:web:0606e6117210407a5fffa2",
});

const messaging = firebase.messaging();

// ===============================
// 📩 BACKGROUND MESSAGE
// ===============================
messaging.onBackgroundMessage((payload) => {
  console.log("📩 BG MESSAGE:", payload);

  // safer extraction
  const notification = payload?.notification || {};
  const data = payload?.data || {};

  const title = notification.title || data.title || "Notification";
  const body = notification.body || data.body || "You have a new message";

  const url = data.url || "/";

  console.log("🔔 Showing notification...");

  self.registration.showNotification(title, {
    body: body,
    icon: "/logo192.png",
    badge: "/logo192.png",
    data: { url },
    vibrate: [200, 100, 200],
    requireInteraction: true,
  });
});

// ===============================
// 🔔 NOTIFICATION CLICK EVENT
// ===============================
self.addEventListener("notificationclick", (event) => {
  console.log("🔔 Notification clicked");

  event.notification.close();

  const url = event.notification.data?.url || "/";

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url.includes(url) && "focus" in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(url);
      }
    })
  );
});
// ===============================
// 🧪 TEST (UNCOMMENT FOR DEBUG ONLY)
// ===============================
// self.registration.showNotification("TEST POPUP", {
//   body: "Service worker is working",
//   icon: "/logo192.png",
// });