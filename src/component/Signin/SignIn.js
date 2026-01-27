import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./SignIn.css";

import labVideo from "../assets/videos/lab_video.mp4";
import Timer from "./Timer";
import { sendOtp, verifyOtp } from "../../services/SignIn/authApi";

export default function SignIn() {
  const [identifier, setIdentifier] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);

  const navigate = useNavigate();

  const handleOtpChange = (value, index) => {
    if (/^[0-9]?$/.test(value)) {
      const updatedOtp = [...otp];
      updatedOtp[index] = value;
      setOtp(updatedOtp);
      if (value && index < 5) {
        document.getElementById(`otp-${index + 1}`)?.focus();
      }
    }
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const input = identifier.trim().replace(/\s+/g, "");
    if (!input) return setError("Please enter your email or phone number.");

    setLoading(true);
    const res = await sendOtp(input);
    setLoading(false);

    if (res?.success) {
      setSuccess(res.success);
      setIsOtpSent(true);
      setTimeLeft(30);
      setOtp(["", "", "", "", "", ""]);
    } else {
      setError(res?.error || "Failed to send OTP.");
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const enteredOtp = otp.join("");
    if (enteredOtp.length !== 6) {
      return setError("Enter the full 6-digit OTP.");
    }

    const input = identifier.trim().replace(/\s+/g, "");

    setLoading(true);
    const res = await verifyOtp(input, enteredOtp);
    setLoading(false);

    if (res?.success) {
      localStorage.setItem(
        "medarphaUser",
        JSON.stringify({
          identifier: input,
          userId: res.user?.id,
          token: res.token || "123456",
          loginTime: new Date().toLocaleString(),
        })
      );

      setSuccess("OTP Verified Successfully! Redirecting...");
      setTimeout(() => navigate("/profile"), 1500);
    } else {
      setError(res?.error || "Invalid OTP. Try again.");
    }
  };

  return (
    <div className="container-fluid signin-container p-0">
      <div className="row g-0 signin-row">

        {/* LEFT VIDEO */}
        <div className="col-lg-6 d-none d-lg-block p-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            src={labVideo}
            className="signin-video"
          />
        </div>

        {/* RIGHT FORM */}
        <div className="col-12 col-lg-6 d-flex justify-content-center align-items-center signin-form-wrapper">
          <div className="signin-form-box">
            <h3 className="mb-4 text-center text-danger fw-bold">
              Sign in to Medarpha
            </h3>

            {!isOtpSent ? (
              <form onSubmit={handleSendOtp}>
                <input
                  type="text"
                  className="form-control mb-3"
                  placeholder="Email or Phone Number"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  required
                />

                {error && <div className="text-danger small mb-2">{error}</div>}
                {success && (
                  <div className="text-success small mb-2">{success}</div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                  disabled={loading}
                >
                  {loading ? "Sending OTP..." : "Send OTP"}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp}>
                <div className="d-flex justify-content-between mb-3 signin-otp">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-${index}`}
                      type="text"
                      maxLength="1"
                      className="form-control text-center"
                      value={digit}
                      onChange={(e) =>
                        handleOtpChange(e.target.value, index)
                      }
                    />
                  ))}
                </div>

                {timeLeft > 0 ? (
                  <Timer timeLeft={timeLeft} setTimeLeft={setTimeLeft} />
                ) : (
                  <button
                    type="button"
                    className="btn btn-link p-0 mb-2"
                    onClick={handleSendOtp}
                  >
                    Resend OTP
                  </button>
                )}

                {error && <div className="text-danger small mb-2">{error}</div>}
                {success && (
                  <div className="text-success small mb-2">{success}</div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                  disabled={loading}
                >
                  {loading ? "Verifying..." : "Verify OTP"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
