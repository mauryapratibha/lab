import { useEffect, useRef } from "react";
import { usePopupLock } from "../../context/PopupLockContext";

export default function GlobalLoginHandler({
  onTrigger,
  blockLoginPopup = false,
}) {
  const timerRef = useRef(null);
  const { isAnyPopupOpen } = usePopupLock(); // 🔥 GLOBAL CONTROL

  const isLoggedIn = () => {
    const user = JSON.parse(localStorage.getItem("medarphaUser") || "{}");
    return !!user?.userId;
  };

  const startTimer = () => {
    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      // 🔥 LOGIN ONLY WHEN EVERYTHING IS FREE
      if (!isLoggedIn() && !blockLoginPopup && !isAnyPopupOpen) {
        onTrigger();
      }
    }, 5000);
  };

  useEffect(() => {
    const resetTimer = () => {
      if (!blockLoginPopup && !isLoggedIn() && !isAnyPopupOpen) {
        startTimer();
      }
    };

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