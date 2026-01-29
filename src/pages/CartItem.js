import React from "react";
const CartItem = ({ item, onRemove, onQuantityChange }) => {
  const { product, quantity, productPrice } = item;
  const total = (productPrice || 0) * (quantity || 0);

  return (
    <div className="cart-item">
      <div className="cart-item-img">
        <img
          src={product?.image || "/images/no-image.png"}
          alt={product?.productName || "Sản phẩm"}
        />
      </div>
      <div className="cart-item-info">
        <div className="cart-item-name">{product?.productName}</div>
        <div className="cart-item-price">Giá: {productPrice?.toLocaleString("vi-VN")} ₫</div>
        <div className="cart-item-quantity">
          <span>Số lượng:</span>
          <input
            type="number"
            value={quantity}
            min={1}
            onChange={(e) => onQuantityChange(parseInt(e.target.value))}
          />
        </div>
        <div className="cart-item-total">Tổng: {total.toLocaleString("vi-VN")} ₫</div>
      </div>
      <button className="delete-btn" onClick={onRemove}>
        Xóa
      </button>
    </div>
  );
};

export default CartItem;
