import React, { useEffect, useState, useRef } from "react";
import LabCard from "./LabCard";
import { fetchNearbyLabsData, fetchLabsData } from "../../services/LabTestApi/LabList";
import { useLocationContext } from "../../context/LocationContext";
import { useNavigate, useLocation } from "react-router-dom";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Search } from "lucide-react";
export default function LabList() {
  const { coords, loading: locationLoading } = useLocationContext();
  const navigate = useNavigate();
  const location = useLocation();

  const [labs, setLabs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const scrollRef = useRef(null);

  const from = location.state?.from || "normal";

  // ✅ NEW: search state
  const [search, setSearch] = useState("");

  useEffect(() => {
    const getLabs = async () => {
      try {
        console.log("🚀 LabList trigger hua");
        console.log("📍 coords aa gaye:", coords);

        if (!coords?.lat || !coords?.lng) {
          console.log("⚠️ coords missing, API skip");
          return;
        }

        setLoading(true);

        const data = await fetchNearbyLabsData(
          Number(coords.lat),
          Number(coords.lng)
        );

        console.log("📦 API response:", data);

        setLabs(data || []);
      } catch (err) {
        console.log("❌ error:", err);
      } finally {
        setLoading(false);
      }
    };

    getLabs();
  }, [coords?.lat, coords?.lng]);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  // ✅ NEW: filter labs
  const filteredLabs = labs.filter((lab) =>
    lab.name?.toLowerCase().includes(search.toLowerCase())
  );

  if (locationLoading || loading) {
    return (
      <div className="flex items-center justify-center gap-3 py-12">
        <div className="w-8 h-8 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
        <span className="text-gray-500 text-sm">Loading labs...</span>
      </div>
    );
  }

  if (error) {
    return <p className="text-center text-red-500 py-12 font-medium">{error}</p>;
  }

  if (!filteredLabs.length) {
    return (
      <p className="text-center text-gray-500 py-12">
        No labs found.
      </p>
    );
  }

  return (
    <div className="w-full py-6">
      <div className="relative mx-2 md:mx-6 lg:mx-10 px-3 md:px-4 py-5 md:py-6 bg-gray-100 rounded-xl shadow-lg mt-3">


<div className="mb-6 text-center">

  <h4 className="text-2xl md:text-3xl font-extrabold text-red-600 mb-4">
    Available Lab
  </h4>

  <div className="flex justify-center">
    <div className="relative w-full md:w-[550px] lg:w-[650px]">

      {/* ICON */}
      <Search
        size={16}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      />

      {/* INPUT */}
      <input
        type="text"
        placeholder="Search lab by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full pl-10 pr-4 py-2 rounded-full border shadow-sm focus:outline-none focus:ring-2 focus:ring-red-400 text-sm"
      />

    </div>
  </div>

</div>

        <button
          onClick={scrollLeft}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white shadow p-2 rounded-full"
        >
          <FaChevronLeft />
        </button>

        <button
          onClick={scrollRight}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white shadow p-2 rounded-full"
        >
          <FaChevronRight />
        </button>

        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar"
        >
          {filteredLabs.map((lab) => (
            <div
              key={lab.id}
              className="min-w-[220px] md:min-w-[260px]"
              onClick={() => {
                console.log("🔥 NAVIGATE TO LABDETAILS FROM:", from);

                navigate(`/lab/${lab.id}`, {
                  state: {
                    lab,
                    from,
                  },
                });
              }}
            >
              <LabCard lab={lab} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}