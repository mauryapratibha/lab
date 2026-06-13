import React, { useEffect, useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

import "swiper/css";
import "swiper/css/navigation";

import fallbackImg from "../../assets/logo/appstore.png";

// ✅ IMPORTANT: corrected import path
import { getPartners } from "../../../services/HomePage/PartnerApi";

export default function PartnerSlider() {
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ API Base URL from env
  const API_BASE_URL = process.env.REACT_APP_API_URL;
  const BASE_IMG = API_BASE_URL?.replace('/api/', '/images/EmployeesImg/');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getPartners();
        setPartners(data);
      } catch (err) {
        console.error("Partner API Error:", err);
        setPartners([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getImageUrl = (image) => {
    if (!image) return fallbackImg;

    if (image.startsWith("http://") || image.startsWith("https://")) {
      return image;
    }

    let cleanImage = image.startsWith("/") ? image.substring(1) : image;
    return `${BASE_IMG}${cleanImage}`;
  };

  if (loading) {
    return (
      <div className="w-full py-12 text-center">
        <div className="inline-block w-8 h-8 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin"></div>
        <p className="mt-2 text-gray-500 text-sm">Loading partners...</p>
      </div>
    );
  }

  if (partners.length === 0) return null;

  return (
    <div className="px-4 md:px-8 py-6 bg-gray-50 rounded-xl shadow-lg mt-3">

      <h4 className="text-2xl md:text-3xl font-extrabold mb-6 text-red-600 text-center">
        Our Trusted Partners
      </h4>

      <div className="relative max-w-7xl mx-auto">

        <button className="partner-prev absolute -left-3 top-1/2 -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow">
          <FaChevronLeft />
        </button>

        <button className="partner-next absolute -right-3 top-1/2 -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow">
          <FaChevronRight />
        </button>

        <Swiper
          modules={[Autoplay, Navigation]}
          navigation={{
            prevEl: ".partner-prev",
            nextEl: ".partner-next",
          }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={partners.length > 1}
          spaceBetween={24}
          breakpoints={{
            320: { slidesPerView: 2 },
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 5 },
            1280: { slidesPerView: 6 },
          }}
        >
          {partners.map((partner, index) => {
            const imageUrl = getImageUrl(partner?.image || partner?.Image);

            const partnerName =
              partner?.name ||
              partner?.Name ||
              partner?.company_name ||
              `Partner ${index + 1}`;

            return (
              <SwiperSlide key={partner?.id || index}>
                <div className="flex flex-col items-center group">

                  <img
                    src={imageUrl}
                    alt={partnerName}
                    className="h-16 md:h-20 w-auto object-contain mb-2 transition-transform duration-300 group-hover:scale-110"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = fallbackImg;
                    }}
                    loading="lazy"
                  />

                  <p className="text-xs md:text-sm text-gray-500 text-center">
                    {partnerName}
                  </p>

                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </div>
  );
}