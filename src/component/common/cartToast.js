import { toast } from "react-toastify";

export const cartToast = (res) => {
  if (!res) return;

  setTimeout(() => {
    if (res.action === "added") {
      toast.success(`${res.name} added to cart`);
    }

    if (res.action === "removed") {
      toast.info(`${res.name} removed from cart`);
    }
  }, 0);
};