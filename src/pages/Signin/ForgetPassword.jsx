import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { forgotPasswordApi, verifyOtpApi } from "../../services/api";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const sendOtp = async () => {
    try {
      setLoading(true);
      setMsg("");

      const res = await forgotPasswordApi(email);
      setMsg(res.data.message);
      setStep(2);
    } catch (err) {
      setMsg(err.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    try {
      setLoading(true);
      setMsg("");

      await verifyOtpApi({ email, otp });
      navigate("/reset-password", { state: { email, otp } });
    } catch (err) {
      setMsg(err.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow w-[360px]">
        <h2 className="text-xl font-semibold mb-4 text-center">
          Forgot Password
        </h2>

        {step === 1 && (
          <>
            <input
              className="border w-full p-2 mb-4"
              placeholder="Registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              onClick={sendOtp}
              className="w-full bg-black text-white py-2"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send OTP"}
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <input
              className="border w-full p-2 mb-4"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <button
              onClick={verifyOtp}
              className="w-full bg-black text-white py-2"
              disabled={loading}
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
          </>
        )}

        {msg && (
          <p className="text-center text-sm text-red-600 mt-4">{msg}</p>
        )}
      </div>
    </div>
  );
}
