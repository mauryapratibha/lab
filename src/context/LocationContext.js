import { createContext, useContext, useState, useEffect } from "react";
import { getAddressFromCoordinates } from "../services/Navbar/LocationServices";

const LocationContext = createContext();

export function LocationProvider({ children }) {
  const [coords, setCoords] = useState({ lat: 28.6139, lng: 77.2090 }); // Default Delhi
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 🔹 Fetch live location
  const fetchLocation = () => {
    setLoading(true);
    setError("");

    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        setCoords({ lat, lng });

        try {
          const result = await getAddressFromCoordinates(lat, lng);
          setAddress(result);
        } catch (err) {
          setError("Failed to fetch address");
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        console.error("Location error:", err);
        setError("Location permission denied. Using default location.");
        setCoords({ lat: 28.6139, lng: 77.2090 }); // fallback
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  // 🔹 Auto-fetch location on mount
  useEffect(() => {
    fetchLocation();
  }, []);

  return (
    <LocationContext.Provider
      value={{ coords, address, loading, error, fetchLocation }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocationContext() {
  return useContext(LocationContext);
}
