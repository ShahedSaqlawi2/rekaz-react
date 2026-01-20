import { toast } from "react-toastify";

export const increaseQty = (product, SetproductsCard) => {
  SetproductsCard((prev) =>
    prev.map((item) =>
      item.id === product.id ? { ...item, qtyInCart: item.qtyInCart + 1 } : item
    )
  );
};
export const decreaseQty = (product, SetproductsCard) => {
  SetproductsCard((prev) =>
    prev.map((item) =>
      item.id === product.id ? { ...item, qtyInCart: item.qtyInCart - 1 } : item
    )
  );
};

export const addToCart = (product, SetproductsCard) => {
  toast.success(`تم إضافة المنتج ${product.name}`, {
    position: "top-center",
  });
  SetproductsCard((prev) => {
    if (prev.find((item) => item.id === product.id)) {
      return prev;
    }
    return [...prev, { ...product, qtyInCart: 1 }];
  });
};

export const deleteFromCart = (id, SetproductsCard) => {
  SetproductsCard((prev) => prev.filter((item) => item.id !== id));
};
