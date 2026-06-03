import React, { createContext, useContext, useState, useMemo } from "react";

const PopupLockContext = createContext();

export function PopupLockProvider({ children }) {
  // 🔥 all popup states in one place
  const [locks, setLocks] = useState({
    login: false,
    location: false,
    cart: false,
    call: false,
  });

  // 🔑 set specific popup lock
  const setLock = (key, value) => {
    setLocks((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // 🔥 check if ANY popup is open
  const isAnyPopupOpen = useMemo(() => {
    return Object.values(locks).some(Boolean);
  }, [locks]);

  // 🔥 helper actions (optional but useful)
  const openLock = (key) => setLock(key, true);
  const closeLock = (key) => setLock(key, false);

  // 🔥 close all popups at once (bonus)
  const resetLocks = () => {
    setLocks({
      login: false,
      location: false,
      cart: false,
      call: false,
    });
  };

  return (
    <PopupLockContext.Provider
      value={{
        locks,
        setLock,
        openLock,
        closeLock,
        isAnyPopupOpen,
        resetLocks,
      }}
    >
      {children}
    </PopupLockContext.Provider>
  );
}

// 🔥 custom hook
export const usePopupLock = () => useContext(PopupLockContext);