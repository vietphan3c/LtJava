import React from "react";
import { Show, useRecordContext, useNotify, useRedirect } from "react-admin";
import PDFButton from "../PDFButton";
import buildImageUrl from "../../utils/image";
import "../css/CartView.css";

const OrderViewInner = () => {
  const record: any = useRecordContext();
  if (!record) return <div className="cart-loading">Loading...</div>;

  const items: any[] = record.items || record.products || record.orderItems || [];

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2 className="cart-title">Order #{record.orderId ?? record.id}</h2>
        <div className="cart-actions">
          <button className="print-button" onClick={() => window.print()} aria-label="Print">
            PRINT
          </button>
          <PDFButton />
        </div>
      </div>

      <div className="cart-meta">
        <div className="meta-item">
          <div className="meta-label">Order ID</div>
          <div className="meta-value">{record.orderId ?? record.id}</div>
        </div>
        <div className="meta-item">
          <div className="meta-label">Total Price</div>
          <div className="meta-value">{record.totalPrice ?? record.total ?? record.amount}</div>
        </div>
      </div>

      <div className="cart-products">
        <table className="cart-table">
          <thead>
            <tr>
              <th />
              <th>Product</th>
              <th>Image</th>
              <th>Description</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Discount</th>
              <th>Special Price</th>
              <th>Category</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it) => {
              const p = it.product || it;
              return (
                <tr key={p.productId ?? p.id}>
                  <td>
                    <input type="checkbox" />
                  </td>
                  <td className="product-name">
                    <div className="product-title">{p.productName ?? it.productName ?? p.name}</div>
                  </td>
                  <td className="product-image">
                    {p.image ? (
                      <img src={buildImageUrl(p.image)} alt={p.productName ?? "product"} />
                    ) : (
                      <div className="no-image">No Image</div>
                    )}
                  </td>
                  <td className="product-desc">{p.description ?? it.description}</td>
                  <td className="product-qty">{it.quantity ?? p.quantity}</td>
                  <td className="product-price">{p.price ?? it.price}</td>
                  <td className="product-discount">{p.discount ?? it.discount}</td>
                  <td className="product-special">{p.specialPrice ?? it.specialPrice}</td>
                  <td className="product-cat">{p.category?.categoryName ?? p.categoryName}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const OrderShow = () => {
  const notify = useNotify();
  const redirect = useRedirect();
  return (
    <Show
      queryOptions={{
        meta: { email: localStorage.getItem("globalEmailOrder") },
        onError: (error: any) => {
          notify(`Could not load order: ${error?.message || error}`, { type: "error" });
          redirect("/orders");
        },
      }}
    >
      <OrderViewInner />
    </Show>
  );
};
