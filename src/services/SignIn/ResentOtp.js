// 🔹 RESEND OTP ONLY
export async function resendOtp(identifier) {
  if (!identifier) return { error: "Identifier is required." };

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^(\+91[\s-]?)?[6-9]\d{9}$/;

  const isEmail = emailPattern.test(identifier);
  const isPhone = phonePattern.test(identifier);

  if (!isEmail && !isPhone) {
    return { error: "Enter a valid email or Indian phone number." };
  }

  const endpoint = isEmail
    ? `${process.env.REACT_APP_API_URL}Auth/SignupOrLogin?email=${encodeURIComponent(identifier)}`
    : `${process.env.REACT_APP_API_URL}Auth/SignupOrLogin?phoneNumber=${encodeURIComponent(identifier)}`;

  try {
    const response = await fetch(endpoint, { method: "POST" });
    const raw = await response.text();

    let data = {};
    try {
      data = raw ? JSON.parse(raw) : {};
    } catch {}

    if (response.ok && (data?.succeeded || data?.messages?.[0]?.includes("OTP sent"))) {
      return { success: "OTP resent successfully!" };
    }

    return { error: data?.message || data?.messages?.[0] || "Failed to resend OTP." };
  } catch {
    return { error: "Something went wrong while resending OTP." };
  }
}
