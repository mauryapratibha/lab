const API_BASE = process.env.REACT_APP_API_URL; // env variable

export const updateWalletBalance = async (userId, amount) => {
  const payload = {
    userId: Number(userId),
    amount: Number(amount), // API ko sirf amount bhej rahe (top-up)
  };

  try {
    const response = await fetch(`${API_BASE}WalletAPI/UpdateWalletBalance`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const text = await response.text();
    let data = null;

    try {
      data = JSON.parse(text);
    } catch {}

    return {
      ok: response.ok,
      raw: text,
      data: data,
    };
  } catch (error) {
    return { ok: false, error };
  }
};
