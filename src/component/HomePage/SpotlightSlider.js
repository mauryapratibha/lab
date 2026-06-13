// src/components/HomePage/SpotlightSlider.js

import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { getAllBanners } from "../../services/HomePage/BannerApi";
import { FaChevronLeft, FaChevronRight, FaPlay, FaPause } from "react-icons/fa";

import Simmer from "../Loder/Simmer";

// ✅ API Base URL from env
const API_BASE_URL = process.env.REACT_APP_API_URL;
const BANNER_IMG_URL = API_BASE_URL?.replace('/api/', '/BannerImage/');

// ✅ Custom Prev Arrow (More Attractive)
const PrevArrow = ({ onClick }) => (
  <div
    onClick={onClick}
    className="absolute left-4 top-1/2 -translate-y-1/2 z-20 
               w-10 h-10 md:w-12 md:h-12 
               bg-white/80 backdrop-blur-md shadow-xl 
               rounded-full flex items-center justify-center
               cursor-pointer opacity-0 group-hover:opacity-100
               hover:bg-white hover:scale-110 
               transition-all duration-300
               border border-white/30"
  >
    <FaChevronLeft className="text-gray-700 text-sm md:text-base" />
  </div>
);

// ✅ Custom Next Arrow (More Attractive)
const NextArrow = ({ onClick }) => (
  <div
    onClick={onClick}
    className="absolute right-4 top-1/2 -translate-y-1/2 z-20 
               w-10 h-10 md:w-12 md:h-12 
               bg-white/80 backdrop-blur-md shadow-xl 
               rounded-full flex items-center justify-center
               cursor-pointer opacity-0 group-hover:opacity-100
               hover:bg-white hover:scale-110 
               transition-all duration-300
               border border-white/30"
  >
    <FaChevronRight className="text-gray-700 text-sm md:text-base" />
  </div>
);

export default function SpotlightSlider() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = React.useRef(null);

  // ✅ Slider Settings with Autoplay
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    autoplay: isPlaying,
    autoplaySpeed: 4000,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    draggable: true,
    fade: true,        // ✅ Smooth fade effect
    cssEase: "cubic-bezier(0.645, 0.045, 0.355, 1.0)",
    beforeChange: (oldIndex, newIndex) => setCurrentSlide(newIndex),
    appendDots: dots => (
      <div className="absolute bottom-4 left-0 right-0">
        <ul className="flex justify-center gap-2 m-0 p-0">
          {dots}
        </ul>
      </div>
    ),
    customPaging: i => (
      <div className={`w-2 h-2 rounded-full transition-all duration-300 
        ${i === currentSlide ? 'w-6 bg-white' : 'bg-white/50 hover:bg-white/80'}`}>
      </div>
    ),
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

  // ✅ Toggle Autoplay
  const toggleAutoplay = () => {
    setIsPlaying(!isPlaying);
  };

  // ✅ Shimmer Loading
  if (loading) {
    return (
      <div className="w-full px-4 md:px-8 mt-4">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-pulse">
          <div className="h-[200px] md:h-[350px] lg:h-[450px] w-full"></div>
        </div>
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
    <div className="w-full px-4 md:px-8 mt-4 group">
      <div className="relative rounded-2xl overflow-hidden shadow-2xl">
        
        {/* ✅ Slider */}
        <Slider ref={sliderRef} {...settings}>
          {banners.map((item, i) => (
            <div key={i}>
              <div className="relative">
                {/* ✅ Image with Zoom Effect */}
                <img
                  src={`${BANNER_IMG_URL}${item.image}`}
                  alt={`banner-${i}`}
                  className="w-full h-[200px] md:h-[350px] lg:h-[450px] 
                             object-fit transition-transform duration-700 
                             hover:scale-105"
                  loading="lazy"
                />
                
                {/* ✅ Gradient Overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/20"></div>
                
                {/* ✅ Slide Indicator Badge */}
                <div className="absolute bottom-4 left-4 z-10">
                  <span className="bg-black/50 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full">
                    {i + 1} / {banners.length}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </Slider>

        {/* ✅ Play/Pause Button */}
        <button
          onClick={toggleAutoplay}
          className="absolute bottom-4 right-4 z-20 
                     w-8 h-8 md:w-10 md:h-10 
                     bg-black/50 backdrop-blur-md 
                     rounded-full flex items-center justify-center
                     text-white hover:bg-black/70 
                     transition-all duration-300
                     opacity-0 group-hover:opacity-100"
        >
          {isPlaying ? <FaPause size={12} /> : <FaPlay size={12} />}
        </button>

        {/* ✅ Custom Dots Styling (Override default) */}
        <style jsx>{`
          :global(.slick-dots) {
            bottom: 16px;
          }
          :global(.slick-dots li) {
            margin: 0 2px;
            width: auto;
            height: auto;
          }
          :global(.slick-dots li button) {
            padding: 0;
            width: auto;
            height: auto;
          }
          :global(.slick-dots li button:before) {
            display: none;
          }
          :global(.slick-dots li.slick-active div) {
            background-color: white !important;
            width: 24px !important;
          }
        `}</style>
      </div>
    </div>
  );
}