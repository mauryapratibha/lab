import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { getAllBanners } from "../../services/HomePage/BannerApi";

// ✅ ICONS
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function CategoryThreeBanner() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ CUSTOM ARROWS
  const PrevArrow = ({ onClick }) => (
    <div
      onClick={onClick}
      className="absolute left-3 top-1/2 -translate-y-1/2 z-10 
      bg-white/80 hover:bg-red-500 text-red-500 hover:text-white 
      shadow-lg p-3 rounded-full cursor-pointer transition duration-300"
    >
      <FaChevronLeft size={18} />
    </div>
  );

  const NextArrow = ({ onClick }) => (
    <div
      onClick={onClick}
      className="absolute right-3 top-1/2 -translate-y-1/2 z-10 
      bg-white/80 hover:bg-red-500 text-red-500 hover:text-white 
      shadow-lg p-3 rounded-full cursor-pointer transition duration-300"
    >
      <FaChevronRight size={18} />
    </div>
  );

  const settings = {
    dots: true,
    arrows: true,
    infinite: true,
    speed: 700,
    autoplay: true,
    autoplaySpeed: 2500,
    pauseOnHover: false,
    slidesToShow: 1,
    slidesToScroll: 1,

    // ✅ APPLY CUSTOM ARROWS
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
  };

  useEffect(() => {
    const fetchData = async () => {
      const data = await getAllBanners(3);
      setBanners(data);
      setLoading(false);
    };

    fetchData();
  }, []);

  if (loading) return <h5 className="text-center mt-4">Loading banners...</h5>;
  if (banners.length === 0)
    return <h5 className="text-center mt-4">No banners found</h5>;

  return (
    <div className="relative mt-3">
      <Slider {...settings} className="w-full !px-0 !mx-0">
        {banners.map((item, i) => {
          const imgUrl = `https://online-tech.in/BannerImage/${item.image}`;

          return (
            <div
              key={i}
              className="flex justify-center items-center w-full !mx-0"
              style={{ padding: "0" }}
            >
              <img
                src={imgUrl}
                alt={`banner-${i}`}
                style={{
                  width: "100%",
                  maxHeight: "60vh",
                  objectFit: "fit",
                  borderRadius: "18px",
                }}
              />
            </div>
          );
        })}
      </Slider>
    </div>
  );
}