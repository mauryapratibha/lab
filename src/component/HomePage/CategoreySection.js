import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FlaskConical,
  Package,
  ArrowRight,
  Pill,
  Activity,
} from "lucide-react";

export default function CategorySection() {
  const navigate = useNavigate();
  const [active, setActive] = useState(null);

  const items = [
   {
    name: "Lab Tests",
    icon: <FlaskConical size={22} />,
    route: "/all-tests",   // 🔥 CHANGED HERE
    from: "labtests",
  },
    {
      name: "Packages",
      icon: <Package size={22} />,
      route: "/lab",
      from: "packages",
    },
    {
      name: "Medicines",
      icon: <Pill size={22} />,
      route: "/medicines",
      from: "medicines",
    },
    {
      name: "Lab",
      icon: <Activity size={22} />,
      route: "/lab",
      from: "lab",
    },
    {
      name: "View All",
      icon: <ArrowRight size={22} />,
      route: "/all",
      from: "all",
    },
  ];

  const handleClick = (item, i) => {
    setActive(i);

    const payload = {
      from: item.from,
      name: item.name,
    };

    console.log("🔥 CATEGORY CLICKED:", payload);

    navigate(item.route, {
      state: payload,
    });
  };

  return (
    <div className="px-4 md:px-8 py-6 bg-gray-50 rounded-2xl shadow-md mt-4 mb-4">

    <div className="flex justify-center">
 <h4 className="text-2xl md:text-3xl font-extrabold mb-6 text-red-600 tracking-wide text-center">
  Explore Services
</h4>
</div>

      <div className="grid grid-cols-3 md:grid-cols-5 gap-4">

        {items.map((item, i) => (
          <div
            key={i}
            onClick={() => handleClick(item, i)}
            className={`cursor-pointer flex flex-col items-center p-4 rounded-xl border-2 transition-all duration-300
            ${
              active === i
                ? "border-red-600 shadow-lg"
                : "border-red-200 bg-white hover:border-red-400"
            }`}
          >
            <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-red-50 text-red-600">
              {item.icon}
            </div>

            <span className="mt-2 text-sm font-semibold text-gray-700">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}