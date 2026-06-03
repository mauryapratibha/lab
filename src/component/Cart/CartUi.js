// src/component/Cart/CartUI.js

import React, { useState } from "react";
import CartDrawer from "./CartPage";

export default function CartUI({ trigger }) {
  const [open, setOpen] = useState(false);

  // जब Navbar trigger करे
  React.useEffect(() => {
    if (trigger) setOpen(true);
  }, [trigger]);

  return (
    <>
      {open && (
        <CartDrawer onClose={() => setOpen(false)} />
      )}
    </>
  );
}