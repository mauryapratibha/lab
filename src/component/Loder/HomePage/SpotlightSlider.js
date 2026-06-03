import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { getAllBanners } from "../../services/HomePage/BannerApi";
import Simmer from "../Loader/Simmer";

export default function SpotlightSlider() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const settings = {
    dots: true,
    arrows: true,
    infinite: true,
    speed: 700,
    autoplay: true,
    autoplaySpeed: 2500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError("");

      try {
        const start = Date.now();

        const data = await getAllBanners(1);
        setBanners(data || []);

        const elapsed = Date.now() - start;
        const minTime = 500;

        if (elapsed < minTime) {
          await new Promise((res) =>
            setTimeout(res, minTime - elapsed)
          );
        }
      } catch (err) {
        console.error("Banner API error:", err);
        setError("Failed to load banners");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      {/* ✅ Simmer */}
      {loading && (
        <Simmer height="300px" borderRadius="18px" />
      )}

      {/* ✅ Error */}
      {!loading && error && (
        <h5 className="text-center mt-4 text-danger">
          {error}
        </h5>
      )}

      {/* ✅ Slider */}
      {!loading && banners.length > 0 && (
        <Slider
          key={banners.length} // 🔥 force re-render fix
          {...settings}
          className="mb-4"
        >
          {banners.map((item, i) => {
            const imgUrl = `https://online-tech.in/BannerImage/${item.image}`;

            return (
              <div
                key={i}
                className="d-flex justify-content-center align-items-center"
                style={{ width: "100%", padding: "10px 0" }}
              >
                <img
                  src={imgUrl}
                  alt={`spotlight-${i}`}
                  loading="lazy"
                  style={{
                    width: "90%",
                    maxHeight: "60vh",
                    objectFit: "cover",
                    borderRadius: "18px",
                  }}
                />
              </div>
            );
          })}
        </Slider>
      )}
    </>
  );
}