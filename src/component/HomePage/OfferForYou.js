import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { useNavigate } from "react-router-dom";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

import { getAllBanners } from "../../services/HomePage/BannerApi";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function OfferForYou() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const NextArrow = ({ onClick }) => (
    <div
      onClick={onClick}
      className="absolute -right-4 top-1/2 -translate-y-1/2 z-10
      bg-white/90 backdrop-blur-md
      text-gray-700 shadow-lg rounded-full p-3 cursor-pointer"
    >
      <FaChevronRight size={16} />
    </div>
  );

  const PrevArrow = ({ onClick }) => (
    <div
      onClick={onClick}
      className="absolute -left-4 top-1/2 -translate-y-1/2 z-10
      bg-white/90 backdrop-blur-md
      text-gray-700 shadow-lg rounded-full p-3 cursor-pointer"
    >
      <FaChevronLeft size={16} />
    </div>
  );

  const settings = {
    dots: false,
    arrows: true,
    infinite: banners.length > 3,
    speed: 500,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    variableWidth: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const data = await getAllBanners(7);

        console.log("Offer For You Banners:", data);

        setBanners(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("OfferForYou Error:", error);
        setBanners([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBanners();
  }, []);

  if (loading) {
    return (
      <h5 className="text-center mt-4 text-gray-500">
        Loading offers...
      </h5>
    );
  }

  if (banners.length === 0) {
    return (
      <h5 className="text-center mt-4 text-gray-500">
        No offers available
      </h5>
    );
  }

  return (
    <div className="relative overflow-x-visible px-4 md:px-8 py-6 bg-gray-50 rounded-xl shadow-lg mt-3">
      <h4 className="text-2xl md:text-3xl font-extrabold mb-6 text-red-600 tracking-wide text-center">
        Offers For You
      </h4>

      <Slider {...settings}>
        {banners.map((item, i) => {
          const imgUrl = item?.image
            ? `https://online-tech.in/BannerImage/${item.image}`
            : "https://via.placeholder.com/220x260?text=No+Image";

          return (
            <div key={item.id || i} className="px-1">
              <div
                className="relative w-[220px] h-[260px] rounded-xl overflow-hidden group cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();

                  if (Number(item.productCategoryId) === 0) {
                    console.warn(
                      "Blocked because productCategoryId is 0"
                    );
                    return;
                  }

                  navigate(`/offerforyou-details/${item.labId}`);
                }}
              >
                <img
                  src={imgUrl}
                  alt={`banner-${i}`}
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                  onLoad={() =>
                    console.log("Image Loaded:", imgUrl)
                  }
                  onError={(e) => {
                    console.log("Image Failed:", imgUrl);

                    e.target.src =
                      "https://via.placeholder.com/220x260?text=No+Image";
                  }}
                />
              </div>
            </div>
          );
        })}
      </Slider>
    </div>
  );
}