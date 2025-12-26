
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import loginImg from "../../assets/Signin.png";
// import API from "../../services/api";

// export default function LoginPage() {
//   const navigate = useNavigate();
//   const TEXT_COLOR = "#000000";

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setMessage("");

//     try {
//       const res = await API.post("/auth/login", {
//         email,
//         password,
//       });

//       // ✅ Save token
//       localStorage.setItem("token", res.data.token);

//       setMessage("Login successful");
//       navigate("/home"); // redirect after login
//     } catch (err) {
//       setMessage(err.response?.data?.message || "Login failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="bg-gray-50 min-h-screen px-4 py-10">
//       <div className="bg-white rounded-2xl shadow-xl w-full max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 min-h-[700px] overflow-hidden">

//         {/* LEFT IMAGE */}
//         <div className="hidden md:block">
//           <img
//             src={loginImg}
//             alt="Fashion"
//             className="w-full h-full object-cover"
//           />
//         </div>

//         {/* RIGHT CONTENT */}
//         <div
//           className="flex flex-col justify-center px-8 md:px-20 py-12"
//           style={{ color: TEXT_COLOR }}
//         >
//           <h1 className="text-4xl font-serif mb-2">FASCO</h1>
//           <p className="text-sm mb-6">Sign In To FASCO</p>

//           {/* SOCIAL BUTTONS (UI only for now) */}
//           <div className="flex flex-col sm:flex-row gap-4 mb-6">
//             <button className="flex items-center justify-center gap-2 border px-4 py-3 rounded-md text-sm hover:bg-gray-50 w-full">
//               <img
//                 src="https://www.svgrepo.com/show/475656/google-color.svg"
//                 className="w-5"
//                 alt="Google"
//               />
//               Sign in with Google
//             </button>

//             <button className="flex items-center justify-center gap-2 border px-4 py-3 rounded-md text-sm hover:bg-gray-50 w-full">
//               <img
//                 src="https://www.svgrepo.com/show/452213/gmail.svg"
//                 className="w-5"
//                 alt="Email"
//               />
//               Sign in with Email
//             </button>
//           </div>

//           {/* OR */}
//           <div className="flex items-center justify-center gap-3 mb-6">
//             <div className="w-10 h-[2px] bg-gray-300"></div>
//             <span className="text-sm font-semibold text-gray-500">OR</span>
//             <div className="w-10 h-[2px] bg-gray-300"></div>
//           </div>

//           {/* FORM */}
//           <form onSubmit={handleSubmit} className="mb-6 flex flex-col gap-4">
//             <input
//               type="email"
//               placeholder="Email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               className="w-full border-b py-3 outline-none text-sm"
//             />

//             <input
//               type="password"
//               placeholder="Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//               className="w-full border-b py-3 outline-none text-sm"
//             />

//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full py-3 rounded-md text-white bg-black hover:bg-gray-900 transition"
//             >
//               {loading ? "Signing in..." : "Sign In"}
//             </button>
//           </form>

//           {/* MESSAGE */}
//           {message && (
//             <p className="text-sm text-center text-red-600 mb-4">
//               {message}
//             </p>
//           )}

//           {/* REGISTER */}
//           <button
//             onClick={() => navigate("/register")}
//             className="w-full border border-blue-600 text-blue-600 py-3 rounded-md font-medium hover:bg-blue-600 hover:text-white transition mb-2"
//           >
//             Register Now
//           </button>

//           <button
//             onClick={() => alert("Forgot password flow")}
//             className="text-blue-600 text-sm hover:underline text-right"
//           >
//             Forget Password?
//           </button>

//           <p className="text-xs text-right mt-10 text-gray-400">
//             FASCO Terms & Conditions
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import loginImg from "../../assets/Signin.png";
import API from "../../services/api";

export default function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      if (res.data?.token) {
        localStorage.setItem("token", res.data.token);
      }

      setMessage("Login successful");
      navigate("/home");
    } catch (err) {
      setMessage(err.response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen px-4 py-10">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 min-h-[700px] overflow-hidden">

        {/* LEFT IMAGE */}
        <div className="hidden md:block">
          <img src={loginImg} alt="Fashion" className="w-full h-full object-cover" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="flex flex-col justify-center px-8 md:px-20 py-12">
          <h1 className="text-4xl font-serif mb-2">FASCO</h1>
          <p className="text-sm mb-6">Sign In To FASCO</p>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="mb-6 flex flex-col gap-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="border-b py-3 outline-none"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="border-b py-3 outline-none"
            />

            <button
              type="submit"
              disabled={loading}
              className="bg-black text-white py-3 rounded-md"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {message && <p className="text-center text-red-600">{message}</p>}

          {/* REGISTER */}
          <button
            onClick={() => navigate("/signup")}
            className="border border-blue-600 text-blue-600 py-3 rounded-md mt-3"
          >
            Register Now
          </button>

          {/* ✅ FORGET PASSWORD (FIXED) */}
          <button
            onClick={() => navigate("/forgot-password")}
            className="text-blue-600 text-sm mt-4 text-right hover:underline"
          >
            Forget Password?
          </button>
        </div>
      </div>
    </div>
  );
}
