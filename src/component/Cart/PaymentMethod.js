import React, { useEffect, useState } from "react";
import { getPaymentMethods, getWalletBalance } from "../../services/Cart/PaymentMethod";
import Checkout from "./Checkout";

export default function PaymentMethod({ totalAmount, totalDiscount = 0, cartItems = [], userId = 2 }) {
  const [methods, setMethods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [walletBalance, setWalletBalance] = useState(0);
  const [showCheckout, setShowCheckout] = useState(false);

  const payableAmount = Number(totalAmount || 0) - Number(totalDiscount || 0);

  useEffect(() => {
    const fetchMethods = async () => {
      try {
        const activeMethods = await getPaymentMethods();
        setMethods(activeMethods);
        if (activeMethods.length > 0) setSelectedMethod(activeMethods[0]);
      } catch {
        setError("Failed to load payment methods");
      } finally {
        setLoading(false);
      }
    };
    fetchMethods();
  }, []);

  useEffect(() => {
    const fetchBalance = async () => {
      if (selectedMethod?.paymenName === "Wallet") {
        const balance = await getWalletBalance(userId);
        setWalletBalance(balance);
      }
    };
    fetchBalance();
  }, [selectedMethod, userId]);

  return (
    <div className="card p-3 mt-3">
      <h4>Payment Summary</h4>
      <p>Total Amount: ₹{totalAmount.toFixed(2)}</p>
      <p>Total Discount: ₹{totalDiscount.toFixed(2)}</p>
      <p>Payable Amount: ₹{payableAmount.toFixed(2)}</p>

      {loading && <p>Loading payment methods...</p>}
      {error && <p className="text-danger">{error}</p>}

      {!loading && methods.length > 0 && (
        <select
          className="form-select mb-3"
          value={selectedMethod?.id || ""}
          onChange={(e) =>
            setSelectedMethod(methods.find((m) => m.id === Number(e.target.value)))
          }
        >
          {methods.map((method) => (
            <option key={method.id} value={method.id}>
              {method.paymenName}
            </option>
          ))}
        </select>
      )}

      {selectedMethod?.paymenName === "Wallet" && (
        <p>Wallet Balance: ₹{walletBalance}</p>
      )}

      <button
        className="btn btn-primary w-100"
        disabled={!selectedMethod}
        onClick={() => setShowCheckout(true)}
      >
        Proceed to Checkout
      </button>

      {showCheckout && (
        <Checkout
          totalAmount={totalAmount}
          totalDiscount={totalDiscount}
          cartItems={cartItems}
          selectedMethod={selectedMethod}
          walletBalance={walletBalance}
          userId={userId} // ✅ UserId pass ho raha hai
          onClose={() => setShowCheckout(false)}
        />
      )}
    </div>
  );
}
