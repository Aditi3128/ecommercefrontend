import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../../services/api";
import signupImg from "../../assets/Rectangle 19280.png";

export default function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (formData.password !== formData.confirmPassword) {
      return setError("Passwords do not match");
    }

    try {
      setLoading(true);

      await registerUser({
        email: formData.email,
        password: formData.password,
      });

      setSuccess("Account created successfully! Redirecting to login...");

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
      });

      // 🔁 Redirect to login after 1.5 sec
      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-300">
      <div className="bg-white rounded-lg shadow-lg w-[90%] max-w-6xl flex overflow-hidden">

        {/* LEFT IMAGE */}
        <div className="w-1/2 hidden md:block">
          <img
            src={signupImg}
            alt="Signup"
            className="w-full h-full object-cover"
          />
        </div>

        {/* RIGHT FORM */}
        <div className="w-full md:w-1/2 p-10">
          <h1 className="text-3xl font-serif mb-2">FASCO</h1>
          <p className="mb-6 text-gray-600">Create Account</p>

          {/* SOCIAL BUTTONS (UI only for now) */}
          <div className="flex gap-4 mb-6">
            <button className="border px-4 py-2 rounded w-1/2">
              Sign up with Google
            </button>
            <button className="border px-4 py-2 rounded w-1/2">
              Sign up with Email
            </button>
          </div>

          <div className="text-center text-gray-400 mb-6">— OR —</div>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex gap-4">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                className="border-b w-1/2 outline-none"
                onChange={handleChange}
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                className="border-b w-1/2 outline-none"
                onChange={handleChange}
              />
            </div>

            <div className="flex gap-4">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                className="border-b w-1/2 outline-none"
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                className="border-b w-1/2 outline-none"
                onChange={handleChange}
              />
            </div>

            <div className="flex gap-4">
              <input
                type="password"
                name="password"
                placeholder="Password"
                className="border-b w-1/2 outline-none"
                onChange={handleChange}
                required
              />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                className="border-b w-1/2 outline-none"
                onChange={handleChange}
                required
              />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}
            {success && <p className="text-green-600 text-sm">{success}</p>}

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded mt-4 text-white ${
                loading ? "bg-gray-500" : "bg-black"
              }`}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <p className="text-sm text-center mt-4">
            Already have an account?{" "}
            <span
              className="text-blue-600 cursor-pointer"
              onClick={() => navigate("/login")}
            >
              Login
            </span>
          </p>

          <p className="text-xs text-center mt-6 text-gray-400">
            FASCO Terms & Conditions
          </p>
        </div>
      </div>
    </div>
  );
}
