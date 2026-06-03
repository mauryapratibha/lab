import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { getAllBanners } from "../../services/HomePage/BannerApi";
import { useNavigate } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function NewBanner() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // ✅ CUSTOM ARROWS
  const PrevArrow = ({ onClick }) => (
    <div
      onClick={onClick}
      className="absolute left-0 top-1/2 -translate-y-1/2 z-10 
      bg-white/80 hover:bg-red-500 text-red-600 hover:text-white 
      shadow-lg p-3 rounded-full cursor-pointer transition duration-300"
    >
      <FaChevronLeft size={18} />
    </div>
  );

  const NextArrow = ({ onClick }) => (
    <div
      onClick={onClick}
      className="absolute right-0 top-1/2 -translate-y-1/2 z-10 
      bg-white/80 hover:bg-red-500 text-red-600 hover:text-white 
      shadow-lg p-3 rounded-full cursor-pointer transition duration-300"
    >
      <FaChevronRight size={18} />
    </div>
  );

  const settings = {
    dots: false,
    arrows: true,
    infinite: true,
    speed: 500,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: false,
    variableWidth: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
  };

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const data = await getAllBanners(5); // ✅ bannerCategoryId = 5
        console.log("📦 API RESPONSE:", data);
        setBanners(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBanners();
  }, []);

  // ✅ CLICK HANDLER (SAFE)
  const handleBannerClick = (item) => {
    console.log("🔥 Clicked Banner:", item);

    const id = Number(item.productCategoryId);

    if (id > 0) {
      console.log("✅ Navigating to:", `/brand/${id}`);
      navigate(`/brand/${id}`);
    } else {
      console.warn("❌ Invalid productCategoryId:", item);
    }
  };

  if (loading)
    return <h5 className="text-center mt-4 text-gray-500">Loading banners...</h5>;

  if (banners.length === 0)
    return <h5 className="text-center mt-4 text-gray-500">No banners found</h5>;

  return (
    <div className="relative overflow-x-visible px-4 md:px-8 py-6 bg-gray-50 rounded-xl shadow-lg mt-3">
      
    
         <h4 className="text-2xl md:text-3xl font-extrabold mb-6 text-red-600 tracking-wide text-center">
  New On Banner
</h4>
      <Slider {...settings}>
        {banners.map((item, i) => {
          const imgUrl = `https://online-tech.in/BannerImage/${item.image}`;

          return (
  <div key={i} className="px-1">
    <div
      onClick={() => handleBannerClick(item)}
      className="relative w-[220px] h-[260px] rounded-xl overflow-hidden cursor-pointer group shadow-md hover:shadow-2xl transition duration-500 bg-white flex items-center justify-center"
    >
      <img
        src={imgUrl}
        alt={`banner-${i}`}
        className="w-full h-full object-contain transform group-hover:scale-105 transition duration-500"
        onError={(e) => {
          e.target.src =
            "https://via.placeholder.com/220x260?text=No+Image";
        }}
      />

      {/* overlay */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition" />

      <div className="absolute bottom-3 left-3 right-3 text-white opacity-0 group-hover:opacity-100 transition duration-300">
        <p className="text-sm font-semibold tracking-wide">
          Trending →
        </p>
      </div>

      <div className="absolute inset-0 rounded-xl border border-white/10 group-hover:border-pink-400 transition"></div>
    </div>
  </div>
);
        })}
      </Slider>
    </div>
  );
}