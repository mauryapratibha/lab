import React, { useEffect, useState, useRef } from "react";
import LabCard from "./LabCard";
import { fetchNearbyLabsData } from "../../services/LabTestApi/LabList";
import { useLocationContext } from "../../context/LocationContext";
import { useNavigate, useLocation } from "react-router-dom";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Search, MapPin, Navigation, X } from "lucide-react";

export default function LabList() {
  const { coords, address, loading: locationLoading } = useLocationContext();
  const navigate = useNavigate();
  const location = useLocation();

  const [labs, setLabs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [isHovered, setIsHovered] = useState(false);

  const scrollRef = useRef(null);
  const autoScrollInterval = useRef(null);

  const from = location.state?.from || "normal";

  const filteredLabs = labs.filter((lab) =>
    lab.name?.toLowerCase().includes(search.toLowerCase())
  );

  const isSearchActive = search.length > 0;
  const hasNoSearchResults = isSearchActive && filteredLabs.length === 0;
  const hasLabsToShow = filteredLabs.length > 0;

  // API Call
  useEffect(() => {
    const getLabs = async () => {
      try {
        console.log("🚀 LabList trigger hua");
        console.log("📍 coords:", coords);

        if (!coords?.lat || !coords?.lng) {
          console.log("⚠️ coords missing, waiting...");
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
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    getLabs();
  }, [coords?.lat, coords?.lng]);

  // Auto Scroll Effect
  useEffect(() => {
    if (!hasLabsToShow) return;
    
    const startAutoScroll = () => {
      if (autoScrollInterval.current) clearInterval(autoScrollInterval.current);
      
      autoScrollInterval.current = setInterval(() => {
        if (scrollRef.current && !isHovered && filteredLabs.length > 0) {
          const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
          
          if (scrollLeft + clientWidth >= scrollWidth - 10) {
            scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            scrollRef.current.scrollBy({ left: 280, behavior: 'smooth' });
          }
        }
      }, 4000);
    };

    startAutoScroll();
    return () => {
      if (autoScrollInterval.current) clearInterval(autoScrollInterval.current);
    };
  }, [isHovered, filteredLabs.length, hasLabsToShow]);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -280, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 280, behavior: "smooth" });
    }
  };

  const clearSearch = () => {
    setSearch("");
  };

  if (locationLoading || loading) {
    return (
      <div className="flex items-center justify-center gap-3 py-12">
        <div className="w-8 h-8 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
        <span className="text-gray-500 text-sm">Finding labs near you...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 font-medium">{error}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg text-sm"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Agar koi labs hi nahi hai
  if (labs.length === 0 && !loading) {
    return (
      <div className="w-full px-4 md:px-6 py-4">
        {/* 🔥 HEADER - CENTER MEIN */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 text-gray-600 text-sm mb-2">
            <Navigation size={14} className="text-red-500" />
            <span className="truncate">{address || "Your location"}</span>
          </div>
          <h4 className="text-2xl md:text-3xl font-extrabold text-red-600 tracking-wide">
            MedarphaLabs Near You
          </h4>
        </div>
        
        <div className="text-center py-12 bg-gray-50 rounded-2xl">
          <div className="text-gray-400 mb-2">
            <MapPin size={48} className="mx-auto" />
          </div>
          <p className="text-gray-500">No labs available in your area</p>
          <p className="text-gray-400 text-sm mt-1">Try changing your location</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full px-4 md:px-6 py-4">
      {/* 🔥 HEADER - CENTER MEIN FIXED */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-2 text-gray-600 text-sm mb-2">
          <Navigation size={14} className="text-red-500" />
          <span className="truncate">{address || "Fetching location..."}</span>
        </div>
        <h4 className="text-2xl md:text-3xl font-extrabold text-red-600 tracking-wide">
          MedarphaLabs Near You
        </h4>
      </div>

      {/* Main Container */}
      <div 
        className="relative bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl shadow-lg p-4 md:p-6"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative max-w-md mx-auto">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search lab by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-11 py-3 rounded-xl border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all text-sm"
            />
            {search && (
              <button
                onClick={clearSearch}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Search Results UI */}
        {hasNoSearchResults ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-3">
              <Search size={48} className="mx-auto" />
            </div>
            <p className="text-gray-500 font-medium">No labs found matching "{search}"</p>
            <p className="text-gray-400 text-sm mt-1">Try searching with different keywords</p>
            <button
              onClick={clearSearch}
              className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600 transition-colors"
            >
              Clear Search
            </button>
          </div>
        ) : !hasLabsToShow ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-2">
              <MapPin size={48} className="mx-auto" />
            </div>
            <p className="text-gray-500">No labs found in your area</p>
          </div>
        ) : (
          <>
            {/* Navigation Buttons */}
            {filteredLabs.length > 2 && (
              <>
                <button
                  onClick={scrollLeft}
                  className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-white shadow-lg p-2 rounded-full hover:bg-red-500 hover:text-white transition-all duration-200 border border-gray-100"
                  aria-label="Scroll left"
                >
                  <FaChevronLeft size={16} />
                </button>

                <button
                  onClick={scrollRight}
                  className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-white shadow-lg p-2 rounded-full hover:bg-red-500 hover:text-white transition-all duration-200 border border-gray-100"
                  aria-label="Scroll right"
                >
                  <FaChevronRight size={16} />
                </button>
              </>
            )}

            {/* Horizontal Scroll Container */}
            <div
              ref={scrollRef}
              className="flex gap-4 overflow-x-auto pb-3"
              style={{
                scrollBehavior: 'smooth',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
                WebkitOverflowScrolling: 'touch'
              }}
            >
              <style>
                {`
                  .hide-scrollbar::-webkit-scrollbar {
                    display: none;
                  }
                `}
              </style>
              
              {filteredLabs.map((lab, index) => (
                <div
                  key={lab.id || index}
                  className="min-w-[240px] md:min-w-[280px] cursor-pointer transition-all duration-300 hover:scale-105 hover:-translate-y-1"
                  onClick={() => {
                    console.log("🔥 NAVIGATE TO LAB:", lab.name);
                    navigate(`/lab/${lab.id}`, {
                      state: { lab, from },
                    });
                  }}
                >
                  <LabCard lab={lab} />
                </div>
              ))}
            </div>

            {/* Scroll Indicator */}
            {filteredLabs.length > 2 && (
              <div className="flex justify-center items-center gap-2 mt-4">
                <div className="w-12 h-1 bg-red-400 rounded-full animate-pulse"></div>
                <div className="text-xs text-gray-400 flex items-center gap-1">
                  <span>Swipe</span>
                  <FaChevronRight size={10} />
                </div>
              </div>
            )}

            {/* Labs Count */}
            <div className="text-center mt-4">
              <p className="text-xs text-gray-400">
                Showing {filteredLabs.length} of {labs.length} labs
                {isSearchActive && ` (matching "${search}")`}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}