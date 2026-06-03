import React, { useState } from "react";
import { requestPermission } from "../firebase/messaging";

const NotificationButton = () => {
  const [loading, setLoading] = useState(false);

  const handleEnable = async () => {
    try {
      setLoading(true);

      const token = await requestPermission();

      if (token) {
        console.log("📡 FCM Token:", token);
        alert("Notifications Enabled Successfully ✅");
      } else {
        alert("❌ Failed to enable notifications");
      }
    } catch (err) {
      console.error(err);
      alert("❌ Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleEnable}
      disabled={loading}
      className="px-4 py-2 bg-red-600 text-white rounded-md"
    >
      {loading ? "Enabling..." : "Enable Notifications"}
    </button>
  );
};

export default NotificationButton;