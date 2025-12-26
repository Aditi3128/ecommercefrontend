import React, { useState, useEffect } from "react";

import img1 from "../../assets/image.png";
import img2 from "../../assets/image2.png";
import img3 from "../../assets/image3.png";

const deals = [
  {
    id: 1,
    title: "Spring Sale",
    discount: "30% OFF",
    image: img1,
  },
  {
    id: 2,
    title: "Summer Collection",
    discount: "20% OFF",
    image: img2,
  },
  {
    id: 3,
    title: "Autumn Trends",
    discount: "25% OFF",
    image: img3,
  },
];

const DealsOfTheMonth = () => {
  // 🔥 CHANGE TEXT COLOR FROM HERE
  const TEXT_COLOR = "#111827"; // try: "#000", "#374151", "#7C3AED"

  const [current, setCurrent] = useState(0);
  const [timeLeft, setTimeLeft] = useState({
    days: "02",
    hours: "06",
    minutes: "05",
    seconds: "30",
  });

  // Countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let d = +prev.days,
          h = +prev.hours,
          m = +prev.minutes,
          s = +prev.seconds;

        if (s > 0) s--;
        else if (m > 0) {
          s = 59;
          m--;
        } else if (h > 0) {
          s = 59;
          m = 59;
          h--;
        } else if (d > 0) {
          s = 59;
          m = 59;
          h = 23;
          d--;
        }

        return {
          days: String(d).padStart(2, "0"),
          hours: String(h).padStart(2, "0"),
          minutes: String(m).padStart(2, "0"),
          seconds: String(s).padStart(2, "0"),
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      className="max-w-[1300px] mx-auto py-24 px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center"
      style={{ color: TEXT_COLOR }}
    >
      {/* LEFT SIDE */}
      <div>
        <h2 className="text-[42px] font-serif mb-6">
          Deals Of The Month
        </h2>

        <p className="max-w-md mb-10 leading-relaxed opacity-70">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Scelerisque duis ultrices sollicitudin aliquam sem.
        </p>

        <button className="bg-black text-white px-10 py-3 rounded-md mb-16 shadow hover:bg-gray-900 transition">
          Buy Now
        </button>

        <h3 className="text-3xl font-medium mb-10 opacity-80">
          Hurry, Before It’s Too Late!
        </h3>

        {/* TIMER */}
        <div className="flex gap-10">
          {[
            { label: "Days", value: timeLeft.days },
            { label: "Hr", value: timeLeft.hours },
            { label: "Mins", value: timeLeft.minutes },
            { label: "Sec", value: timeLeft.seconds },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center">
              <div className="w-[96px] h-[96px] bg-white rounded-2xl shadow-[0_18px_35px_rgba(0,0,0,0.18)] flex items-center justify-center">
                <span
                  className="text-[44px]"
                  style={{ fontFamily: "Orbitron" }}
                >
                  {item.value}
                </span>
              </div>
              <span className="mt-6 text-xl opacity-70">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* ARROWS */}
        <div className="flex justify-center gap-4 mt-12">
          <button
            onClick={() =>
              setCurrent(current === 0 ? deals.length - 1 : current - 1)
            }
            className="w-10 h-10 bg-white shadow rounded-full flex items-center justify-center text-lg hover:bg-gray-100"
          >
            ‹
          </button>

          <button
            onClick={() =>
              setCurrent(current === deals.length - 1 ? 0 : current + 1)
            }
            className="w-10 h-10 bg-white shadow rounded-full flex items-center justify-center text-lg hover:bg-gray-100 ml-6"
          >
            ›
          </button>
        </div>
      </div>

      {/* RIGHT SIDE – SLIDER */}
      <div className="relative overflow-hidden">
        <div
          className="flex gap-10 transition-transform duration-500"
          style={{ transform: `translateX(-${current * 340}px)` }}
        >
          {deals.map((deal, index) => (
            <div
              key={deal.id}
              className={`relative w-[320px] shrink-0 transition-all duration-500 ${
                index === current
                  ? "scale-100 opacity-100"
                  : "scale-95 opacity-60"
              }`}
            >
              <img
                src={deal.image}
                alt={deal.title}
                className="h-[460px] w-full object-cover"
              />

              {index === current && (
                <div className="absolute bottom-6 left-6 bg-white p-4 shadow-md w-[200px] text-black">
                  <p className="text-xs text-gray-400 mb-1">
                    01 — {deal.title}
                  </p>
                  <p className="text-lg font-semibold">
                    {deal.discount}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* DOTS */}
        <div className="flex justify-center mt-10 gap-3">
          {deals.map((_, i) => (
            <span
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-3 h-3 rounded-full cursor-pointer ${
                i === current ? "bg-black" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default DealsOfTheMonth;
