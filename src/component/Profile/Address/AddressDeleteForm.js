import { deleteUserAddress } from "../../../services/addressApi/addressApi";

export default function AddressDeleteForm({ id, onSuccess, onCancel }) {

  const handleDelete = async () => {
    const res = await deleteUserAddress(id);
    alert(res.message);
    onSuccess();
  };

  return (
    <div className="card p-3 shadow-sm">
      <h6 className="fw-bold text-danger">Delete Address</h6>
      <p>Are you sure you want to delete this address?</p>

      <div className="d-flex gap-2 mt-2">
        <button className="btn btn-danger" onClick={handleDelete}>
          Yes, Delete
        </button>

        <button className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}
