import { useState, useEffect } from "react";
import AddressList from "./AddressList";
import AddressAddForm from "./AddressAddForm";
import AddressEditForm from "./AddressEditForm";
import {
  fetchAddressTypes,
  fetchAddressByUserId
} from "../../../services/addressApi/addressApi";

export default function Address() {
  const [address, setAddress] = useState([]);
  const [addressTypes, setAddressTypes] = useState([]);
  const [editData, setEditData] = useState(null);
  const [showAdd, setShowAdd] = useState(false);

  const user = JSON.parse(localStorage.getItem("medarphaUser"));
  const userId = user?.id || user?.userId;

  useEffect(() => {
    loadAddresses();
  }, []);

  async function loadAddresses() {
    const types = await fetchAddressTypes();
    setAddressTypes(Array.isArray(types?.data) ? types.data : types);

    const list = await fetchAddressByUserId(userId);
    setAddress(Array.isArray(list?.data) ? list.data : list);
  }

  return (
    <div>
      <h4 className="fw-bold text-danger">📍 My Addresses</h4>

      <button className="btn btn-danger mb-3"
        onClick={() => { setShowAdd(true); setEditData(null); }}>
        Add New Address
      </button>

      {showAdd && (
        <AddressAddForm
          userId={userId}
          addressTypes={addressTypes}
          onSuccess={() => { loadAddresses(); setShowAdd(false); }}
          onCancel={() => setShowAdd(false)}
        />
      )}

      {editData && (
        <AddressEditForm
          data={editData}
          addressTypes={addressTypes}
          onSuccess={() => { loadAddresses(); setEditData(null); }}
          onCancel={() => setEditData(null)}
        />
      )}

      <AddressList
        list={address}
        onEdit={(item) => setEditData(item)}
        onRefresh={loadAddresses}
      />
    </div>
  );
}
