import { createContext, useContext, useState, useEffect } from "react";
import { getUserAddressByUserId } from "../services/Navbar/LocationServices";
import { UserContext } from "./UserContext";

const LocationContext = createContext();

export function LocationProvider({ children }) {
  const { user } = useContext(UserContext);

  const [liveCoords, setLiveCoords] = useState({ lat: null, lng: null });
  const [selectedCity, setSelectedCity] = useState(null);

  const [coords, setCoords] = useState({ lat: null, lng: null });
  const [address, setAddress] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const GOOGLE_API_KEY = "AIzaSyAlqS1FMKTkCJoaOHzghrXA_6PA6hflHCo";

  // ================= LIVE LOCATION =================
  const getLiveCoords = () => {
    return new Promise((resolve, reject) => {
      console.log("🌍 Getting LIVE location...");

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const data = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          };

          console.log("🌍 LIVE COORDS:", data);
          resolve(data);
        },
        (err) => {
          console.log("❌ GPS ERROR:", err.message);
          reject(err);
        },
        { enableHighAccuracy: true, timeout: 15000 }
      );
    });
  };

  // ================= ADDRESS =================
  const getAddressFromCoords = async (lat, lng) => {
    try {
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${GOOGLE_API_KEY}`
      );
      const data = await res.json();
      return data.results?.[0]?.formatted_address || "Address not found";
    } catch {
      return "Failed to get address";
    }
  };

  // ================= FETCH LOCATION =================
  const fetchLocation = async () => {
    setLoading(true);
    setError("");

    try {
      let live = null;

      try {
        live = await getLiveCoords();
        setLiveCoords(live);

        const liveAddress = await getAddressFromCoords(live.lat, live.lng);
        setAddress(liveAddress);
      } catch (err) {
        console.log("⚠️ Live location failed");
      }

      // fallback DB location
      if (!live && user?.id) {
        const data = await getUserAddressByUserId(user.id);

        if (data?.length) {
          const first = data[0];

          live = {
            lat: parseFloat(first.latitude),
            lng: parseFloat(first.longitude),
          };

          setLiveCoords(live);

          const fullAddress = [
            first.faltHousNumber,
            first.street,
            first.locality,
            first.pincode,
          ]
            .filter(Boolean)
            .join(", ");

          setAddress(fullAddress);
        }
      }
    } catch (err) {
      setError("Location fetch failed");
    } finally {
      setLoading(false);
    }
  };

  // ================= CITY SELECT =================
  const setCityManually = async (city) => {
    let lat = parseFloat(city?.latitude);
    let lng = parseFloat(city?.longitude);

    console.log("🏙️ CITY SELECT:", city);

    if (!lat || !lng) return;

    const cityData = {
      name: city?.name || city?.cityName,
      latitude: lat,
      longitude: lng,
    };

    setSelectedCity(cityData);
    setCoords({ lat, lng });
    setAddress(cityData.name);

    localStorage.setItem("selectedCity", JSON.stringify(cityData));
  };

  // ================= CLEAR CITY =================
  const clearManualCity = () => {
    console.log("📡 SWITCHING BACK TO LIVE LOCATION");

    setSelectedCity(null);
    localStorage.removeItem("selectedCity");

    if (liveCoords.lat && liveCoords.lng) {
      setCoords(liveCoords);
    }
  };

  // ================= UPDATE LOCATION (🔥 FIX FOR YOUR ERROR) =================
  const updateLocation = (newAddress) => {
    setAddress(newAddress);
  };

  // ================= INITIAL LOAD =================
  useEffect(() => {
    localStorage.removeItem("selectedCity");
    setSelectedCity(null);
    fetchLocation();
  }, [user?.id]);

  // ================= FINAL COORDS =================
  useEffect(() => {
    if (selectedCity?.latitude && selectedCity?.longitude) {
      setCoords({
        lat: parseFloat(selectedCity.latitude),
        lng: parseFloat(selectedCity.longitude),
      });
    } else if (liveCoords.lat && liveCoords.lng) {
      setCoords(liveCoords);
    }
  }, [selectedCity, liveCoords]);

  // ================= DEBUG =================
  useEffect(() => {
    console.log("📍 FINAL COORDS 👉", coords);
    console.log("🏙️ ADDRESS 👉", address);
  }, [coords, address]);

  return (
    <LocationContext.Provider
       value={{
    coords,
    address,
    loading,
    error,

    fetchLocation,
    setCityManually,
    clearManualCity,

    selectedCity,

    updateLocation,

    // ✅ THIS FIX IS REQUIRED
    setAddress,
  }}
    >
      {children}
    </LocationContext.Provider>
  );
}

// ✅ FIXED HOOK
export function useLocationContext() {
  return useContext(LocationContext);
}