// src/services/authApi.js

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^(\+91[\s-]?)?[6-9]\d{9}$/;

// 🔹 Send OTP
export async function sendOtp(identifier) {
  const isEmail = emailPattern.test(identifier);
  const isPhone = phonePattern.test(identifier);

  if (!isEmail && !isPhone) {
    return { error: "Enter a valid email or Indian phone number." };
  }

  const endpoint = isEmail
    ? `${process.env.REACT_APP_API_URL}Auth/SignupOrLogin?emailId=${encodeURIComponent(identifier)}`
    : `${process.env.REACT_APP_API_URL}Auth/SignupOrLogin?phoneNumber=${encodeURIComponent(identifier)}`;

  try {
    const res = await fetch(endpoint, { method: "POST" });
    const data = await res.json();

    if (res.ok && data?.succeeded) {
      return { success: "OTP sent successfully!" };
    }

    return { error: data?.message || data?.messages?.[0] || "Failed to send OTP." };
  } catch {
    return { error: "Something went wrong while sending OTP." };
  }
}

// 🔹 Verify OTP
export async function verifyOtp(identifier, otp) {
  const isEmail = emailPattern.test(identifier);
  const isPhone = phonePattern.test(identifier);

  if (!isEmail && !isPhone) {
    return { error: "Invalid identifier." };
  }

  const enteredOtp = otp.replace(/\D/g, ""); // ensure only digits

  const endpoint = isEmail
    ? `${process.env.REACT_APP_API_URL}Auth/VerifyOtp?emailId=${encodeURIComponent(identifier)}&otp=${enteredOtp}&deviceToken=deviceToken&deviceType=web`
    : `${process.env.REACT_APP_API_URL}Auth/VerifyOtp?phoneNumber=${encodeURIComponent(identifier)}&otp=${enteredOtp}&deviceToken=deviceToken&deviceType=web`;

  try {
    const res = await fetch(endpoint, { method: "POST" });
    const data = await res.json();

    if (res.ok && data?.succeeded) {
      return { success: true, user: data.data, token: data.token };
    }

    return { error: data?.message || data?.messages?.[0] || "Invalid OTP." };
  } catch {
    return { error: "OTP verification failed." };
  }
}
