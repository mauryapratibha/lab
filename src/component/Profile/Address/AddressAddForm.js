import { useState, useEffect, useCallback } from "react";
import { useLoadScript } from "@react-google-maps/api";
import AddressMap from "./AddressMap";
import AddressFormFields from "./AddressFormFields";
import { addUserAddress } from "../../../services/addressApi/addressApi";

export default function AddressAddForm({
  userId,
  addressTypes,
  onSuccess,
  onCancel,
}) {
  const apiKey = "AIzaSyAlqS1FMKTkCJoaOHzghrXA_6PA6hflHCo";

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: apiKey,
    libraries: ["places"],
  });

  const [form, setForm] = useState({
    AddressTitle: "",
    FaltHousNumber: "",
    Street: "",
    Locality: "",
    Pincode: "",
    AddressTypeID: 1,
  });

  const [position, setPosition] = useState({
    lat: 28.6139,
    lng: 77.209,
  });

  const [loading, setLoading] = useState(false);

  /* ================= Reverse Geocode ================= */
  const reverseGeocode = async (lat, lng) => {
    try {
      const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${apiKey}`;
      const res = await fetch(url);
      const data = await res.json();

      if (!data.results?.length) return "";

      return data.results[0].formatted_address;
    } catch (err) {
      console.error("Geocode error", err);
      return "";
    }
  };

  /* ================= Location Select ================= */
  const onSelectLocation = useCallback(async (lat, lng) => {
    setPosition({ lat, lng });
    setLoading(true);

    const address = await reverseGeocode(lat, lng);

    const pincode = address.match(/\b\d{6}\b/)?.[0] || "";
    const parts = address.split(",");

    setForm((prev) => ({
      ...prev,
      AddressTitle: "Selected Location",
      Street: parts[0]?.trim() || "",
      Locality: parts[1]?.trim() || "",
      Pincode: pincode,
    }));

    setLoading(false);
  }, []);

// yaha se code current location uthayega
useEffect(() => {
  if (!navigator.geolocation) {
    alert("Geolocation not supported");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      onSelectLocation(pos.coords.latitude, pos.coords.longitude);
    },
    (err) => {
      console.error(err);
      onSelectLocation(28.6139, 77.209);
    }
  );
}, []); // 👈 empty dependency

// next code se address submit hoga
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      id: 0,
      addressTypeID: Number(form.AddressTypeID),
      userId: Number(userId),
      addressTitle: form.AddressTitle,
      faltHousNumber: form.FaltHousNumber,
      street: form.Street,
      locality: form.Locality,
      pincode: form.Pincode,
      isDefault: true,
    };

    try {
      const response = await addUserAddress(payload);
      alert(response.message);

      if (response.succeeded) {
        onSuccess();
      }
    } catch (error) {
      console.error("API Error", error);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card p-4 shadow-lg border-0"
      style={{ borderRadius: "14px" }}
    >
      <h5 className="fw-bold text-danger text-center mb-3">
        📍 Add New Address
      </h5>

      {isLoaded ? (
        <AddressMap position={position} onSelect={onSelectLocation} />
      ) : (
        <p className="text-center">Loading map...</p>
      )}

      <AddressFormFields
        form={form}
        setForm={setForm}
        addressTypes={addressTypes}
      />

      <div className="mt-4 d-flex justify-content-between">
        <button
          className="btn btn-danger px-4"
          type="submit"
          disabled={loading}
        >
          {loading ? "Saving..." : "Save"}
        </button>

        <button
          className="btn btn-secondary px-4"
          type="button"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
