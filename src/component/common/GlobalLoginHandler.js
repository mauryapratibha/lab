import { useEffect, useRef } from "react";
import { usePopupLock } from "../../context/PopupLockContext";

export default function GlobalLoginHandler({
  onTrigger,
  blockLoginPopup = false,
}) {
  const timerRef = useRef(null);
  const isTriggeringRef = useRef(false); // ✅ ADDED: Prevent multiple triggers
  const lastTriggerTimeRef = useRef(0); // ✅ ADDED: Debounce
  const { isAnyPopupOpen, locks } = usePopupLock(); // 🔥 GLOBAL CONTROL

  const isLoggedIn = () => {
    const user = JSON.parse(localStorage.getItem("medarphaUser") || "{}");
    return !!user?.userId;
  };

  // ✅ ADDED: Safe trigger function with duplicate prevention
  const safeTrigger = () => {
    // Check if already triggering
    if (isTriggeringRef.current) {
      console.log("⏸️ GlobalLoginHandler: Already triggering, skipping");
      return;
    }

    // Debounce - prevent multiple triggers within 2 seconds
    const now = Date.now();
    if (now - lastTriggerTimeRef.current < 2000) {
      console.log("⏸️ GlobalLoginHandler: Too frequent, skipping");
      return;
    }

    // 🔥 MAIN CHECK - If ANY popup is open (login, location, cart, call)
    if (isAnyPopupOpen) {
      console.log("⏸️ GlobalLoginHandler: Popup already open:", locks);
      return;
    }

    // Check if user is logged in
    if (isLoggedIn()) {
      console.log("✅ GlobalLoginHandler: User already logged in");
      return;
    }

    // Check if login popup is blocked
    if (blockLoginPopup) {
      console.log("⏸️ GlobalLoginHandler: Login popup blocked");
      return;
    }

    // All checks passed - trigger login
    isTriggeringRef.current = true;
    lastTriggerTimeRef.current = now;
    
    console.log("🚀 GlobalLoginHandler: Triggering login popup");
    onTrigger();

    // Reset trigger flag after delay
    setTimeout(() => {
      isTriggeringRef.current = false;
    }, 1000);
  };

  const startTimer = () => {
    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      // 🔥 LOGIN ONLY WHEN EVERYTHING IS FREE
      safeTrigger(); // ✅ Use safeTrigger instead of direct onTrigger
    }, 5000);
  };

  useEffect(() => {
    const resetTimer = () => {
      // Don't reset timer if any popup is open or user logged in
      if (blockLoginPopup || isLoggedIn() || isAnyPopupOpen) {
        return;
      }
      startTimer();
    };

    // ✅ Initial trigger on mount (with all checks)
    if (!isLoggedIn() && !blockLoginPopup && !isAnyPopupOpen) {
      // Small delay to ensure everything is loaded
      setTimeout(() => {
        safeTrigger();
      }, 1000);
    }

    const events = ["click", "scroll", "keydown"];

    events.forEach((event) =>
      window.addEventListener(event, resetTimer)
    );

    startTimer();

    return () => {
      events.forEach((event) =>
        window.removeEventListener(event, resetTimer)
      );

      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [blockLoginPopup, isAnyPopupOpen]);

  return null;
}