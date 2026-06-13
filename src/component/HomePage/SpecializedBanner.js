import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { useNavigate } from "react-router-dom";
import { getAllBanners } from "../../services/HomePage/BannerApi";

import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function SpecializedBanner() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const data = await getAllBanners(2);
        console.log("📦 API RESPONSE:", data);

        const list = Array.isArray(data) ? data : [];

        setBanners(list);
      } catch (error) {
        console.error("Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBanners();
  }, []);

  const handleBannerClick = (item, e) => {
    e.stopPropagation();

    if (Number(item.productCategoryId) === 0) return;

    navigate(`/brand/${item.productCategoryId}`);
  };

  const PrevArrow = ({ onClick }) => (
    <div
      onClick={onClick}
      className="absolute left-0 top-1/2 -translate-y-1/2 z-10 
      bg-white/80 hover:bg-red-500 text-red-500 hover:text-white 
      shadow-lg p-2 rounded-full cursor-pointer"
    >
      <FaChevronLeft size={16} />
    </div>
  );

  const NextArrow = ({ onClick }) => (
    <div
      onClick={onClick}
      className="absolute right-0 top-1/2 -translate-y-1/2 z-10 
      bg-white/80 hover:bg-red-500 text-red-500 hover:text-white 
      shadow-lg p-2 rounded-full cursor-pointer"
    >
      <FaChevronRight size={16} />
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
    variableWidth: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
  };

  if (loading)
    return (
      <h5 className="text-center my-2 mt-4">Loading banners...</h5>
    );

  // 🔥 IMPORTANT: REMOVE EMPTY IMAGE ITEMS
  const validBanners = banners.filter(
    (item) => item.image && item.image.trim() !== ""
  );

  if (validBanners.length === 0)
    return <h5 className="text-center my-2 mt-4">No banners found</h5>;

  return (
    <div className="relative px-4 md:px-8 py-6 mt-3 bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-xl">
      
      <h4 className="text-2xl md:text-3xl font-extrabold mb-6 text-red-600 tracking-wide text-center">
        Specialized Banner
      </h4>

      <Slider {...settings}>
        {validBanners.map((item, i) => {
          const imgUrl = `https://online-tech.in/BannerImage/${encodeURIComponent(
            item.image
          )}`;

          return (
            <div key={i} className="px-2">
              <div
                onClick={(e) => handleBannerClick(item, e)}
                className="relative w-[220px] h-[260px] rounded-xl overflow-hidden cursor-pointer group shadow-md hover:shadow-2xl transition duration-500 bg-white flex items-center justify-center"
              >
                <img
                  src={imgUrl}
                  alt={`banner-${i}`}
                  className="w-full h-full object-fit transform group-hover:scale-105 transition duration-500"
                  onError={(e) => {
                    // hide card completely if image fails
                    e.target.closest("div").style.display = "none";
                  }}
                />

                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition" />

                <div className="absolute bottom-3 left-3 right-3 text-white opacity-0 group-hover:opacity-100 transition duration-300">
                  <p className="text-sm font-semibold tracking-wide">
                    View Products →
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