import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import useSearchApi from "../../services/Navbar/useSearchApi";

export default function SearchBar() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const navigate = useNavigate();
  const { results = [], loading } = useSearchApi(searchTerm);

  const routeMap = {
    1: "Labdetails",
    2: "TestDetails",
    3: "packages",
  };

  const handleSelect = (item) => {
    setShowDropdown(false);
    setSearchTerm("");

    const gType = Number(item.groupType);
    const route = routeMap[gType];

    if (route) {
      navigate(`/${route}/${item.id}`);
    }
  };

  return (
    <>
      {/* 🔹 Responsive CSS with wider search bar */}
      <style>{`
        .search-bar-container {
          width: 100%;
          max-width: 800px; /* Desktop wider */
          min-width: 250px;
        }

        .search-input {
          padding: 10px 20px;
        }

        .search-icon {
          padding: 15px 20px;
        }

        .search-dropdown {
          max-height: 300px; /* Slightly taller dropdown */
          overflow-y: auto;
          z-index: 10;
        }

        @media (max-width: 992px) {
          .search-bar-container {
            max-width: 600px;
          }
          .search-input {
            padding: 8px 15px;
          }
          .search-icon {
            padding: 10px 15px;
          }
        }

        @media (max-width: 768px) {
          .search-bar-container {
            max-width: 100%;
          }
          .search-input {
            padding: 8px 12px;
          }
          .search-icon {
            padding: 8px 12px;
          }
          .search-dropdown {
            font-size: 14px;
          }
        }

        @media (max-width: 500px) {
          .search-input {
            padding: 6px 10px;
          }
          .search-icon {
            padding: 6px 10px;
          }
          .search-dropdown {
            font-size: 13px;
          }
        }
      `}</style>

      <div className="position-relative search-bar-container">
        <div
          className="input-group rounded-pill shadow-sm"
          style={{
            border: searchTerm ? "2px solid #ff4d4f" : "2px solid #ccc",
            overflow: "hidden",
            alignItems: "center",
          }}
        >
          <input
            type="text"
            className="form-control border-0 rounded-pill search-input"
            placeholder="Search tests..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setShowDropdown(true);
            }}
          />

          <span
            className="input-group-text bg-secondary text-white search-icon"
            style={{ border: "none", cursor: "pointer" }}
          >
            <FaSearch />
          </span>
        </div>

        {showDropdown && searchTerm.trim() !== "" && (
          <div className="border rounded-3 mt-2 bg-white shadow position-absolute w-100 search-dropdown">
            {loading ? (
              <div className="p-3 text-center text-muted">Searching...</div>
            ) : results.length === 0 ? (
              <div className="p-3 text-center text-muted">No results found</div>
            ) : (
              results.map((item) => {
                const gType = Number(item.groupType);
                return (
                  <div
                    key={item.id}
                    className="p-3 mb-1"
                    style={{
                      cursor: "pointer",
                      borderRadius: "12px",
                      transition: "all 0.2s",
                    }}
                    onClick={() => handleSelect(item)}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.backgroundColor = "#fcf2f2")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.backgroundColor = "white")
                    }
                  >
                    <span>{item.name}</span>
                    <span className="text-muted ms-2">
                      {gType === 1
                        ? "(Lab)"
                        : gType === 2
                        ? "(Test Details)"
                        : "(Packages)"}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </>
  );
}
