import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { resetPasswordApi } from "../../services/api";

export default function ResetPassword() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleReset = async () => {
    try {
      await resetPasswordApi({
        email: state.email,
        otp: state.otp,
        newPassword: password,
      });

      setMsg("Password reset successful");
      setTimeout(() => navigate("/signin"), 1500);
    } catch (err) {
      setMsg(err.response?.data?.message || "Reset failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-6 w-96 shadow rounded">
        <h2 className="text-xl mb-4">Reset Password</h2>

        <input
          type="password"
          className="border w-full p-2 mb-4"
          placeholder="New password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleReset}
          className="w-full bg-black text-white py-2"
        >
          Reset Password
        </button>

        {msg && <p className="text-center mt-3 text-sm">{msg}</p>}
      </div>
    </div>
  );
}
