import { useCart } from "./context/CartContext";

function ReplaceCartPopup() {
  const {
    showReplacePopup,
    confirmReplaceCart,
    cancelReplaceCart,
  } = useCart();

  if (!showReplacePopup) return null;

  return (
    <>
      {/* Overlay */}
      <div className="modal-backdrop fade show"></div>

      {/* Modal */}
      <div
        className="modal fade show d-block"
        tabIndex="-1"
        style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content rounded-4 shadow-lg">
            <div className="modal-header">
              <h5 className="modal-title text-danger fw-bold">
                Replace Cart?
              </h5>
              <button
                className="btn-close"
                onClick={cancelReplaceCart}
              ></button>
            </div>

            <div className="modal-body text-center">
              <p className="fs-6">
                Your cart contains items from another lab.
                <br />
                Do you want to <strong>replace the cart</strong>?
              </p>
            </div>

            <div className="modal-footer justify-content-center gap-3">
              <button
                className="btn btn-outline-secondary px-4"
                onClick={cancelReplaceCart}
              >
                No
              </button>
              <button
                className="btn btn-danger px-4"
                onClick={confirmReplaceCart}
              >
                Yes, Replace
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ReplaceCartPopup;
