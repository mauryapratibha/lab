import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import { getAllBanners } from "../../services/HomePage/BannerApi";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function TrendingToday() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // ✅ CUSTOM ARROWS
  const PrevArrow = ({ onClick }) => (
    <div
      onClick={onClick}
      className="absolute left-0 top-1/2 -translate-y-1/2 z-10 
      bg-white/80 hover:bg-red-500 text-red-500 hover:text-white 
      shadow-lg p-3 rounded-full cursor-pointer transition duration-300"
    >
      <FaChevronLeft size={18} />
    </div>
  );

  const NextArrow = ({ onClick }) => (
    <div
      onClick={onClick}
      className="absolute right-0 top-1/2 -translate-y-1/2 z-10 
      bg-white/80 hover:bg-red-500 text-red-500 hover:text-white 
      shadow-lg p-3 rounded-full cursor-pointer transition duration-300"
    >
      <FaChevronRight size={18} />
    </div>
  );

  const settings = {
    dots: false,
    arrows: true,
    infinite: true,
    speed: 600,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    pauseOnHover: false,
    variableWidth: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
  };

  // ✅ FETCH BANNERS (bannerCategoryId = 4)
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const data = await getAllBanners(4);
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

  // ✅ CLICK HANDLER (ONLY VALID productCategoryId)
  const handleBannerClick = (item) => {
    console.log("🔥 Clicked Banner:", item);

    const categoryId = Number(item.productCategoryId);

    if (categoryId > 0) {
      console.log("✅ Navigating to:", `/trending-today/${categoryId}`);
      navigate(`/trending-today/${categoryId}`);
    } else {
      console.warn("❌ Invalid productCategoryId:", item);
    }
  };

  if (loading)
    return <h5 className="text-center mt-4">Loading banners...</h5>;

  if (banners.length === 0)
    return <h5 className="text-center mt-4">No banners found</h5>;

  return (
    <div className="relative px-4 md:px-8 py-6 bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-xl mt-3 overflow-x-visible">
      
      {/* Heading */}
    
       <h4 className="text-2xl md:text-3xl font-extrabold mb-6 text-red-600 tracking-wide text-center">
   Trending Today
</h4>

      <Slider {...settings}>
        {banners.map((item, i) => {
          const imgUrl = `https://online-tech.in/BannerImage/${item.image}`;

          return (
  <div key={i} className="px-2">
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
);''
        })}
      </Slider>
    </div>
  );
}