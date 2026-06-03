// src/components/PartnerSlider.js

import React, { useEffect, useState } from "react";
import axios from "axios";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import { FaChevronLeft, FaChevronRight, FaBuilding } from "react-icons/fa";

import "swiper/css";
import "swiper/css/navigation";

export default function PartnerSlider() {
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);

  const BASE_IMG = "https://online-tech.in/images/EmployeesImg/";

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          "https://online-tech.in/api/CompanyAPI/GetPartnerWithUs"
        );

        console.log("Partner API Response:", res.data);

        let partnersData = [];
        if (res?.data?.data && Array.isArray(res.data.data)) {
          partnersData = res.data.data;
        } else if (res?.data?.result && Array.isArray(res.data.result)) {
          partnersData = res.data.result;
        } else if (Array.isArray(res.data)) {
          partnersData = res.data;
        } else if (res?.data && typeof res.data === 'object') {
          partnersData = Object.values(res.data).filter(item => item && typeof item === 'object');
        }

        console.log("Processed Partners Data:", partnersData);
        setPartners(partnersData);
      } catch (err) {
        console.error("Partner API Error:", err);
        setPartners([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPartners();
  }, []);

  const getImageUrl = (image) => {
    if (!image) return null;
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

  if (partners.length === 0) {
    return null;
  }

  return (
    <div className="px-4 md:px-8 py-6 bg-gray-50 rounded-xl shadow-lg mt-3">
      {/* Simple Heading */}
      
          <h4 className="text-2xl md:text-3xl font-extrabold mb-6 text-red-600 tracking-wide text-center">
     Our Lab Partners
</h4>

      <div className="relative max-w-7xl mx-auto">
        {/* Navigation Arrows */}
        <button 
          className="partner-prev absolute -left-3 md:-left-5 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-md hover:bg-gray-50 transition-all"
          aria-label="Previous"
        >
          <FaChevronLeft className="w-4 h-4 text-gray-600" />
        </button>

        <button 
          className="partner-next absolute -right-3 md:-right-5 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-md hover:bg-gray-50 transition-all"
          aria-label="Next"
        >
          <FaChevronRight className="w-4 h-4 text-gray-600" />
        </button>

        <Swiper
          modules={[Autoplay, Navigation]}
          navigation={{
            prevEl: ".partner-prev",
            nextEl: ".partner-next",
          }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          loop={partners.length > 1}
          spaceBetween={24}
          breakpoints={{
            320: { slidesPerView: 2, spaceBetween: 16 },
            480: { slidesPerView: 2, spaceBetween: 20 },
            640: { slidesPerView: 3, spaceBetween: 24 },
            768: { slidesPerView: 4, spaceBetween: 28 },
            1024: { slidesPerView: 5, spaceBetween: 32 },
            1280: { slidesPerView: 6, spaceBetween: 36 },
          }}
        >
          {partners.map((partner, index) => {
            const imageUrl = getImageUrl(partner?.image || partner?.Image);
            const partnerName = partner?.name || partner?.Name || partner?.company_name || `Partner ${index + 1}`;
            const partnerId = partner?.id || partner?.Id || index;

            return (
              <SwiperSlide key={partnerId}>
                <div className="flex flex-col items-center justify-center group cursor-pointer">
                  
                  {/* Logo Image */}
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={partnerName}
                      className="h-12 md:h-14 w-auto object-contain mb-2 transition-transform duration-300 group-hover:scale-105"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        if (e.target.nextSibling) {
                          e.target.nextSibling.style.display = 'flex';
                        }
                      }}
                      loading="lazy"
                    />
                  ) : null}
                  
                  {/* Fallback Icon when no image */}
                  <div className={`${imageUrl ? 'hidden' : 'flex'} h-12 md:h-14 w-12 md:w-14 items-center justify-center mb-2`}>
                    <FaBuilding className="w-8 h-8 text-gray-400 group-hover:text-gray-600 transition-colors" />
                  </div>

                  {/* Company Name */}
                  <p className="text-xs md:text-sm text-gray-500 text-center group-hover:text-gray-700 transition-colors">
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