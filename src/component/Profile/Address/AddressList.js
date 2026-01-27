import { FaEdit, FaTrash } from "react-icons/fa";
import { deleteUserAddress } from "../../../services/addressApi/addressApi";

export default function AddressList({ list, onEdit, onRefresh }) {

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    const res = await deleteUserAddress(id);
    alert(res.message);
    onRefresh();
  };

  return (
    <>
      {list.map(item => (
        <div className="p-2 border rounded mb-2 shadow-sm" key={item.id}>
          <div className="d-flex justify-content-between">
            <b>{item.addressTitle}</b>
            <div>
              <FaEdit className="text-success me-3" style={{ cursor: "pointer" }}
                onClick={() => onEdit(item)} />
              <FaTrash className="text-danger" style={{ cursor: "pointer" }}
                onClick={() => handleDelete(item.id)} />
            </div>
          </div>
          <p>{item.street}, {item.locality}, {item.pincode}</p>
        </div>
      ))}
    </>
  );
}
