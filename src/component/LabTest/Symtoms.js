// src/components/Lab/LabSymptoms.js
import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { fetchSymptoms } from "../../services/LabTestApi/symptomsApi";
import { FaRegImage, FaChevronLeft, FaChevronRight } from "react-icons/fa";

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
    scrollRef.current.scrollBy({ left: -200, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 200, behavior: "smooth" });
  };

  return (
    <div className="relative mx-2 md:mx-6 lg:mx-10 px-4 py-6 bg-gray-50 rounded-xl shadow-lg mt-3">

      <h4 className="text-center text-2xl md:text-3xl font-extrabold mb-6
        bg-gradient-to-r from-red-500 via-pink-500 to-orange-400 
        bg-clip-text text-transparent tracking-wide">
        Test by Health Concerns
      </h4>

      {/* ✅ LEFT ARROW */}
      <button
        onClick={scrollLeft}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-10 
        bg-white/90 backdrop-blur-md hover:bg-pink-500 
        text-gray-700 hover:text-white 
        shadow-lg rounded-full p-2 transition duration-300 hover:scale-110"
      >
        <FaChevronLeft />
      </button>

      {/* ✅ RIGHT ARROW */}
      <button
        onClick={scrollRight}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-10 
        bg-white/90 backdrop-blur-md hover:bg-pink-500 
        text-gray-700 hover:text-white 
        shadow-lg rounded-full p-2 transition duration-300 hover:scale-110"
      >
        <FaChevronRight />
      </button>

      {/* LIST */}
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto scroll-smooth no-scrollbar"
      >
        {symptoms.map((item) => {
          const imageUrl = item?.symptoms_Image
            ? `${process.env.REACT_APP_API_URL.replace(/api\/?$/, "")}SymptomsImage/${item.symptoms_Image}`
            : null;

          return (
            <div
              key={item.id}
              onClick={() =>
                navigate(`/SymptomsDetails/${item.id}`, { state: { symptom: item } })
              }
              className="w-[130px] flex-shrink-0 cursor-pointer"
            >
              <div className="w-full h-32 rounded-xl overflow-hidden bg-gray-100 flex items-center justify-center">
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <FaRegImage className="text-3xl text-gray-400" />
                )}
              </div>
              <p className="text-sm mt-2 text-center font-medium">{item.name}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}