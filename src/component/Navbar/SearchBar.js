import React, { useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import useSearchApi from "../../services/Navbar/useSearchApi";

export default function SearchBar() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  const navigate = useNavigate();
  const { results = [], loading } = useSearchApi(searchTerm);

  const placeholders = ["Search tests", "Search labs", "Search packages"];

  useEffect(() => {
    if (searchTerm) return;

    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [searchTerm]);

  const handleSelect = (item) => {
    let groupType = parseInt(item.groupType, 10);

    if (item.name?.toLowerCase().includes("package")) {
      groupType = 3;
    }

    setShowDropdown(false);
    setSearchTerm("");

    if (groupType === 1) {
    navigate(`/Labdetails/${item.id}`, {
      state: { lab: item }   // ✅ ADD ONLY THIS LINE
    });
  }

    // TEST
    else if (groupType === 2) {
      navigate(`/TestDetail/${item.id}`);
    }

    // PACKAGE
    else if (groupType === 3) {
      navigate(`/Packages/${item.id}`);
    }
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">

      <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 border">
        <FaSearch className="text-gray-400 mr-2" />

        <input
          type="text"
          placeholder={placeholders[placeholderIndex]}
          className="flex-1 bg-transparent outline-none text-sm"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setShowDropdown(true);
          }}
        />
      </div>

      {showDropdown && searchTerm.trim() !== "" && (
        <div className="absolute w-full bg-white mt-2 shadow-md rounded-xl z-20">

          {loading ? (
            <div className="p-3 text-sm text-gray-400">Searching...</div>
          ) : results.length === 0 ? (
            <div className="p-3 text-sm text-gray-400">No results</div>
          ) : (
            results.map((item) => (
              <div
                key={item.id}
                onClick={() => handleSelect(item)}
                className="px-4 py-2 hover:bg-red-50 cursor-pointer flex justify-between"
              >
                <span>{item.name}</span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}