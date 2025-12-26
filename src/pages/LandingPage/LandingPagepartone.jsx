
// import React from "react";
// import { Link } from "react-router-dom";   // ✅ Router Link

// import leftImg from "../../assets/imageleft.png";
// import centerTop from "../../assets/imagetop.png";
// import centerBottom from "../../assets/imagedown.png";
// import rightImg from "../../assets/imageright.png";

// export default function Home() {
//   return (
//     <div className="w-full bg-white overflow-x-hidden">

//       {/* ================= NAVBAR ================= */}
//       <nav className="max-w-[1300px] mx-auto flex items-center justify-between py-6 px-6">
//         <h1 className="text-2xl font-serif tracking-wide">FASCO</h1>

//         <ul className="hidden md:flex gap-8 text-sm text-gray-600">
          
//           {/* HOME */}
//           <li>
//             <Link to="/home" className="hover:text-black cursor-pointer">
//               Home
//             </Link>
//           </li>

//           {/* ✅ DEALS */}
//           <li>
//             <Link to="/deals" className="hover:text-black cursor-pointer">
//               Deals
//             </Link>
//           </li>

//           <li className="hover:text-black cursor-pointer">New Arrivals</li>
//           <li className="hover:text-black cursor-pointer">Packages</li>

//           {/* SIGN IN */}
//           <li>
//             <Link to="/login" className="hover:text-black cursor-pointer">
//               Sign in
//             </Link>
//           </li>
//         </ul>

//         {/* SIGN UP */}
//         <Link to="/login">
//           <button className="bg-black text-white px-6 py-2 rounded-md shadow">
//             Sign Up
//           </button>
//         </Link>
//       </nav>

//       {/* ================= HERO SECTION ================= */}
//       <section className="max-w-[1300px] mx-auto px-6 mt-10 grid grid-cols-1 md:grid-cols-3 gap-12 items-center">

//         {/* LEFT IMAGE */}
//         <div className="bg-gray-200 rounded-xl flex justify-center py-8">
//           <img
//             src={leftImg}
//             alt="fashion"
//             className="h-[300px] md:h-[420px] object-contain"
//           />
//         </div>

//         {/* CENTER CONTENT */}
//         <div className="flex flex-col items-center text-center gap-6">
//           <img
//             src={centerTop}
//             alt="group"
//             className="w-[180px] md:w-[220px] rounded-md"
//           />

//           <h1 className="text-4xl md:text-5xl font-bold tracking-wide">
//             ULTIMATE
//           </h1>

//           <h2
//             className="text-5xl md:text-6xl font-bold text-transparent"
//             style={{ WebkitTextStroke: "1px #000" }}
//           >
//             SALE
//           </h2>

//           <p className="text-xs md:text-sm text-gray-500 tracking-widest">
//             NEW COLLECTION
//           </p>

//           <button className="bg-black text-white px-8 py-3 rounded-md shadow hover:bg-gray-900 transition">
//             SHOP NOW
//           </button>

//           <img
//             src={centerBottom}
//             alt="models"
//             className="w-[200px] md:w-[260px] rounded-md"
//           />
//         </div>

//         {/* RIGHT IMAGE */}
//         <div className="bg-gray-200 rounded-xl flex justify-center py-8">
//           <img
//             src={rightImg}
//             alt="fashion"
//             className="h-[300px] md:h-[420px] object-contain"
//           />
//         </div>

//       </section>

//       {/* ================= BRANDS ================= */}
//       <section className="max-w-[1300px] mx-auto px-6 mt-24 mb-20">
//         <div className="flex flex-wrap justify-center gap-10 text-lg md:text-xl font-semibold tracking-wide">
//           <span>CHANEL</span>
//           <span className="font-light">LOUIS VUITTON</span>
//           <span className="text-2xl">PRADA</span>
//           <span className="font-light">Calvin Klein</span>
//           <span>DENIM</span>
//         </div>
//       </section>

//     </div>
//   );
// }
import React from "react";
import { Link } from "react-router-dom";

import leftImg from "../../assets/imageleft.png";
import centerTop from "../../assets/imagetop.png";
import centerBottom from "../../assets/imagedown.png";
import rightImg from "../../assets/imageright.png";

export default function Home() {
  return (
    <div className="w-full bg-white overflow-x-hidden">

      {/* ================= NAVBAR ================= */}
      <nav className="max-w-[1300px] mx-auto flex items-center justify-between py-6 px-6">
        <h1 className="text-2xl font-serif tracking-wide">FASCO</h1>

        <ul className="hidden md:flex gap-8 text-sm text-gray-600">
          <li>
            <Link to="/home" className="hover:text-black cursor-pointer">
              Home
            </Link>
          </li>

          <li>
            <Link to="/deals" className="hover:text-black cursor-pointer">
              Deals
            </Link>
          </li>

          <li className="hover:text-black cursor-pointer">New Arrivals</li>
          <li className="hover:text-black cursor-pointer">Packages</li>

          {/* SIGN IN */}
          <li>
            <Link to="/login" className="hover:text-black cursor-pointer">
              Sign in
            </Link>
          </li>
        </ul>

        {/* ✅ SIGN UP → /signup */}
        <Link to="/signup">
          <button className="bg-black text-white px-6 py-2 rounded-md shadow">
            Sign Up
          </button>
        </Link>
      </nav>

      {/* ================= HERO SECTION ================= */}
      <section className="max-w-[1300px] mx-auto px-6 mt-10 grid grid-cols-1 md:grid-cols-3 gap-12 items-center">

        {/* LEFT IMAGE */}
        <div className="bg-gray-200 rounded-xl flex justify-center py-8">
          <img
            src={leftImg}
            alt="fashion"
            className="h-[300px] md:h-[420px] object-contain"
          />
        </div>

        {/* CENTER CONTENT */}
        <div className="flex flex-col items-center text-center gap-6">
          <img
            src={centerTop}
            alt="group"
            className="w-[180px] md:w-[220px] rounded-md"
          />

          <h1 className="text-4xl md:text-5xl font-bold tracking-wide">
            ULTIMATE
          </h1>

          <h2
            className="text-5xl md:text-6xl font-bold text-transparent"
            style={{ WebkitTextStroke: "1px #000" }}
          >
            SALE
          </h2>

          <p className="text-xs md:text-sm text-gray-500 tracking-widest">
            NEW COLLECTION
          </p>

          <button className="bg-black text-white px-8 py-3 rounded-md shadow hover:bg-gray-900 transition">
            SHOP NOW
          </button>

          <img
            src={centerBottom}
            alt="models"
            className="w-[200px] md:w-[260px] rounded-md"
          />
        </div>

        {/* RIGHT IMAGE */}
        <div className="bg-gray-200 rounded-xl flex justify-center py-8">
          <img
            src={rightImg}
            alt="fashion"
            className="h-[300px] md:h-[420px] object-contain"
          />
        </div>

      </section>

      {/* ================= BRANDS ================= */}
      <section className="max-w-[1300px] mx-auto px-6 mt-24 mb-20">
        <div className="flex flex-wrap justify-center gap-10 text-lg md:text-xl font-semibold tracking-wide">
          <span>CHANEL</span>
          <span className="font-light">LOUIS VUITTON</span>
          <span className="text-2xl">PRADA</span>
          <span className="font-light">Calvin Klein</span>
          <span>DENIM</span>
        </div>
      </section>

    </div>
  );
}
