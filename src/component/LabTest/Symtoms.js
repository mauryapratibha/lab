// src/components/Lab/LabSymptoms.js

import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { fetchSymptoms } from "../../services/LabTestApi/symptomsApi";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import fallbackImg from "../assets/logo/appstore.png";

export default function LabSymptoms() {
  const [symptoms, setSymptoms] = useState([]);
  const navigate = useNavigate();

  const scrollRef = useRef(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchSymptoms();
        setSymptoms(data);
      } catch (err) {
        console.error("Failed to load symptoms", err);
      }
    };
    loadData();
  }, []);

  // ✅ SCROLL HANDLERS
  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -200, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 200, behavior: "smooth" });
  };

  return (
    <div className="relative mx-2 md:mx-6 lg:mx-10 px-4 py-6 bg-white rounded-2xl shadow-md mt-3">
      
      {/* Header */}
      <div className="text-center mb-6">
        <h4 className="text-2xl md:text-3xl font-bold text-red-600">
          Test by Health Concerns
        </h4>
        <div className="w-16 h-0.5 bg-red-500 mx-auto mt-2 rounded-full"></div>
      </div>

      {/* ✅ LEFT ARROW */}
      <button
        onClick={scrollLeft}
        className="absolute left-1 top-1/2 -translate-y-1/2 z-10 
        bg-white border border-gray-200 hover:bg-red-500 hover:border-red-500
        text-gray-600 hover:text-white 
        shadow-md rounded-full w-8 h-8 flex items-center justify-center
        transition-all duration-300"
      >
        <FaChevronLeft size={14} />
      </button>

      {/* ✅ RIGHT ARROW */}
      <button
        onClick={scrollRight}
        className="absolute right-1 top-1/2 -translate-y-1/2 z-10 
        bg-white border border-gray-200 hover:bg-red-500 hover:border-red-500
        text-gray-600 hover:text-white 
        shadow-md rounded-full w-8 h-8 flex items-center justify-center
        transition-all duration-300"
      >
        <FaChevronRight size={14} />
      </button>

      {/* LIST */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scroll-smooth no-scrollbar"
      >
        {symptoms.map((item) => {
          const imageUrl = item?.symptoms_Image
            ? `${process.env.REACT_APP_API_URL.replace(
                /api\/?$/,
                ""
              )}SymptomsImage/${item.symptoms_Image}`
            : null;

          return (
            <div
              key={item.id}
              onClick={() =>
                navigate(`/SymptomsDetails/${item.id}`, {
                  state: { symptom: item },
                })
              }
              className="w-[120px] flex-shrink-0 cursor-pointer group"
            >
              <div className="w-full h-28 rounded-xl overflow-hidden bg-gray-100 shadow-sm group-hover:shadow-md transition-all duration-300">
                <img
                  src={imageUrl || fallbackImg}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = fallbackImg;
                  }}
                />
              </div>

              <p className="text-sm mt-2 text-center font-medium text-gray-700 group-hover:text-red-600 transition-colors duration-300">
                {item.name}
              </p>
            </div>
          );
        })}
      </div>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}