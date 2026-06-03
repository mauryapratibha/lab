// src/components/HomePage/SpotlightSlider.js

import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { getAllBanners } from "../../services/HomePage/BannerApi";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

import Simmer from "../Loder/Simmer";

// ✅ Custom Prev Arrow
const PrevArrow = ({ onClick }) => (
  <div
    onClick={onClick}
    className="absolute left-3 top-1/2 -translate-y-1/2 z-10 
               bg-white/70 backdrop-blur-md shadow-lg 
               p-3 rounded-full cursor-pointer 
               hover:bg-white hover:scale-110 transition-all duration-300"
  >
    <FaChevronLeft className="text-gray-800 text-sm" />
  </div>
);

// ✅ Custom Next Arrow
const NextArrow = ({ onClick }) => (
  <div
    onClick={onClick}
    className="absolute right-3 top-1/2 -translate-y-1/2 z-10 
               bg-white/70 backdrop-blur-md shadow-lg 
               p-3 rounded-full cursor-pointer 
               hover:bg-white hover:scale-110 transition-all duration-300"
  >
    <FaChevronRight className="text-gray-800 text-sm" />
  </div>
);

export default function SpotlightSlider() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ✅ Slider Settings
  const settings = {
    dots: true,
    infinite: true,
    speed: 700,

    autoplay: false,

    slidesToShow: 1,
    slidesToScroll: 1,

    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,

    draggable: true,
  };

  // ✅ Fetch Banners
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await getAllBanners(1);
        setBanners(data || []);
      } catch (err) {
        console.error("Banner API error:", err);
        setError("Failed to load banners");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // ✅ Shimmer Loading
  if (loading) {
    return (
      <div className="w-full">
        <Simmer height="350px" />
      </div>
    );
  }

  // ✅ Error State
  if (error) {
    return (
      <div className="flex justify-center items-center h-40">
        <p className="text-red-500 text-sm">{error}</p>
      </div>
    );
  }

  // ✅ No Data
  if (banners.length === 0) return null;

  // ✅ Main Slider
  return (
    <div className="w-full relative">
      <Slider {...settings}>
        {banners.map((item, i) => (
          <div key={i} className="px-1">
            <div
              className="flex justify-center items-center w-full !mx-0"
              style={{ padding: "0" }}
            >
              <img
                src={`https://online-tech.in/BannerImage/${item.image}`}
                alt={`banner-${i}`}
                style={{
                  width: "100%",
                  maxHeight: "60vh",
                  objectFit: "fit",
                  borderRadius: "18px",
                  display: "block",
                }}
              />
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}