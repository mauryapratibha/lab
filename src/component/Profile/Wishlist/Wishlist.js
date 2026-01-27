import { useEffect, useState } from "react";

export default function Wishlist() {
  const [items, setItems] = useState([]);

  const API = process.env.REACT_APP_API_URL || "https://online-tech.in/api/";
  const API_BASE = API.replace(/api\/?$/, "");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("medarphaUser") || "{}");
    const userId = user?.userId || 0;

    if (!userId) return;

    fetch(`${API}WishlistAPI/GetWishlistById?id=${userId}`, {
      method: "GET",
      headers: { accept: "*/*" },
    })
      .then((res) => res.json())
      .then((data) => setItems(data || []))
      .catch((err) => console.warn("Wishlist fetch failed", err));
  }, []);

  return (
    <div>
      <h5 className="fw-bold text-danger mb-3">Saved For Later</h5>

      {items.length === 0 ? (
        <p className="text-muted">No items in wishlist.</p>
      ) : (
        <div className="row g-3">
          {items.map((item) => {
            const imageUrl = item.testImage
              ? `${API_BASE}TestMasterImage/${item.testImage}`
              : "https://placehold.co/120x120";

            return (
              <div key={item.id} className="col-12 col-md-6 col-lg-4">
                <div
                  className="d-flex flex-column align-items-center border rounded p-3 h-100"
                  style={{
                    background: "#fff",
                    minHeight: "150px", // uniform minimum height
                  }}
                >
                  <img
                    src={imageUrl}
                    alt={item.testName}
                    style={{
                      width: "150px",
                      height: "100px",
                      objectFit: "cover",
                    }}
                    className="rounded mb-2"
                  />

                  <div className="text-center flex-grow-1 d-flex flex-column justify-content-between">
                    <p className="mb-1 fw-semibold">{item.testName}</p>

                    <div className="mb-1">
                      
                      <small className="text-muted d-block">
                        Added On: {item.createdDate?.split("T")[0]}
                      </small>
                    </div>

                    
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
