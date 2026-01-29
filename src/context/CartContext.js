import React, { createContext, useState, useEffect, useMemo } from "react";
import axios from "axios";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);

  const normalizeCart = (c) => {
    if (!c || typeof c !== "object") return c;
    const items = Array.isArray(c.cartItems) ? c.cartItems.filter((it) => (it?.quantity || 0) > 0) : [];
    const total = items.reduce((sum, it) => sum + ((it?.productPrice || 0) * (it?.quantity || 0)), 0);
    return { ...c, cartItems: items, totalPrice: total };
  };

  // 🟠 Xóa toàn bộ giỏ hàng (optimistic): làm rỗng UI ngay, rồi gọi API xóa từng sản phẩm
  const clearCart = async () => {
    try {
      const cartId = cart?.cartId || cart?.id;
      const items = (cart?.cartItems || []).slice();
      setCart({ ...(cart || {}), cartItems: [], totalPrice: 0 });
      if (!cartId || items.length === 0) return { success: true };
      await Promise.all(
        items.map(async (it) => {
          const pid = it.product?.productId ?? it.productId ?? it.product?.id;
          if (pid != null) {
            try {
              await axios.delete(
                `http://localhost:8080/api/public/carts/${cartId}/products/${encodeURIComponent(pid)}`,
                { headers: getAuthHeaders() }
              );
            } catch (e) {
              // ignore per-item errors, best-effort
            }
          }
        })
      );
      return { success: true };
    } catch (e) {
      console.warn("[CartContext] clearCart failed:", e?.response || e);
      return { success: false, message: e?.response?.data || e?.message };
    }
  };

  // Helper: lấy header Authorization nếu có token
  const getAuthHeaders = () => {
    try {
      const token =
        localStorage.getItem("authToken") || localStorage.getItem("token");
      if (token) return { Authorization: `Bearer ${token}` };
    } catch (e) {}
    return {};
  };

  // 🟢 Lấy giỏ hàng người dùng khi load lần đầu
  useEffect(() => {
    let cancelled = false;

    const fetchCart = async () => {
      if (loading || cart) return; // tránh gọi lại nếu đã có cart
      setLoading(true);

      try {
        let email = null;
        const raw = localStorage.getItem("user");
        if (raw) {
          try {
            const u = JSON.parse(raw);
            email = u?.email || u?.userEmail || null;
          } catch {}
        }
        if (!email) email = localStorage.getItem("userEmail");

        if (email) {
          const res = await axios.get(
            `http://localhost:8080/api/public/users/${email}/carts`,
            { headers: getAuthHeaders() }
          );
          if (!cancelled && Array.isArray(res.data) && res.data.length > 0) {
            setCart(normalizeCart(res.data[0]));
            console.log("[CartContext] Loaded cart once:", res.data[0]);
          } else {
            console.log("[CartContext] No cart found for user:", email);
          }
        }
      } catch (err) {
        console.error("[CartContext] Load cart error:", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchCart();
    return () => {
      cancelled = true;
    };
  }, []); // chạy đúng 1 lần

  // 🟣 Thêm sản phẩm vào giỏ hàng
  const addToCart = async (productId, quantity = 1) => {
    try {
      let cartId = cart?.cartId || cart?.id;
      let email = null;

      try {
        const userRaw = localStorage.getItem("user");
        if (userRaw) {
          const userObj = JSON.parse(userRaw);
          email = userObj?.email || userObj?.userEmail || null;
        }
      } catch (e) {}
      if (!email) email = localStorage.getItem("userEmail");

      if (!cartId && email) {
        const r = await axios.get(
          `http://localhost:8080/api/public/users/${email}/carts`,
          { headers: getAuthHeaders() }
        );
        const carts = r.data || [];
        if (carts.length > 0) {
          setCart(normalizeCart(carts[0]));
          cartId = carts[0].cartId || carts[0].id;
        }
          // if user has no cart, try to create one (example5: create cart for user)
          if (!cartId) {
            try {
              const createRes = await axios.post(
                `http://localhost:8080/api/public/users/${email}/carts`,
                null,
                { headers: getAuthHeaders() }
              );
              if (createRes?.data) {
                setCart(normalizeCart(createRes.data));
                cartId = createRes.data.cartId || createRes.data.id || null;
              }
            } catch (crErr) {
              console.warn("[CartContext] Could not create cart for user:", crErr?.response || crErr);
            }
          }
      }

      if (!cartId) {
        return { success: false, message: "Chưa có giỏ hàng để thêm sản phẩm" };
      }

      const res = await axios.post(
        `http://localhost:8080/api/public/carts/${cartId}/products/${productId}/quantity/${quantity}`,
        null,
        { headers: getAuthHeaders() }
      );

      if (res?.data && typeof res.data === "object") {
        setCart(normalizeCart(res.data));
      } else if (email && cartId) {
        const r2 = await axios.get(
          `http://localhost:8080/api/public/users/${email}/carts/${cartId}`,
          { headers: getAuthHeaders() }
        );
        setCart(normalizeCart(r2.data));
      }

      console.log("[CartContext] Added product:", { productId, quantity });
      return { success: true, data: res.data };
    } catch (err) {
      console.error("[CartContext] Add to cart error:", err?.response || err);
      return { success: false, message: err?.response?.data || err?.message };
    }
  };

  // 🔵 Cập nhật số lượng
  // Accept either productId (number|string) or an object { productId, cartItemId }
  const updateQuantity = async (identifier, quantity) => {
    const cartId = cart?.cartId || cart?.id;
    if (!cartId) {
      console.warn("[CartContext] updateQuantity: missing cartId");
      return { success: false, message: "Cart chưa được tải" };
    }

    let productId = null;
    let cartItemId = null;
    if (identifier && typeof identifier === "object") {
      productId = identifier.productId || null;
      cartItemId = identifier.cartItemId || identifier.itemId || identifier.id || null;
    } else {
      productId = identifier;
    }

    // Try product-based endpoint first: PUT /carts/{cartId}/products/{productId}/quantity/{q}
    if (productId) {
      try {
        const res = await axios.put(
          `http://localhost:8080/api/public/carts/${cartId}/products/${productId}/quantity/${quantity}`,
          null,
          { headers: getAuthHeaders() }
        );
        if (res?.data && typeof res.data === "object") setCart(normalizeCart(res.data));
        console.log("[CartContext] Updated quantity by productId:", { productId, quantity });
        return { success: true, data: res.data };
      } catch (err) {
        console.warn("[CartContext] update by productId failed, will try cartItemId:", err?.response || err);
      }
    }

    // Fallback: try item-based endpoint: PUT /carts/{cartId}/items/{itemId}/quantity/{q}
    if (!cartItemId) {
      const found = (cart?.cartItems || []).find((it) => {
        const pid = it.product?.productId || it.productId || it.product?.id;
        return pid == productId;
      });
      if (found) cartItemId = found.cartItemId || found.id || found.itemId || null;
    }

    if (cartItemId) {
      try {
        const res2 = await axios.put(
          `http://localhost:8080/api/public/carts/${cartId}/items/${cartItemId}/quantity/${quantity}`,
          null,
          { headers: getAuthHeaders() }
        );
        if (res2?.data && typeof res2.data === "object") setCart(normalizeCart(res2.data));
        console.log("[CartContext] Updated quantity by cartItemId:", { cartItemId, quantity });
        return { success: true, data: res2.data };
      } catch (err) {
        console.error("[CartContext] update by cartItemId failed:", err?.response || err);
        return { success: false, message: err?.response?.data || err?.message };
      }
    }

    return { success: false, message: "Không tìm thấy productId hoặc cartItemId để cập nhật" };
  };

  // 🔴 Xóa sản phẩm: luôn dùng endpoint theo productId để tránh lỗi 500 ở items endpoint
  const removeFromCart = async (identifier) => {
    const cartId = cart?.cartId || cart?.id;
    if (!cartId) return { success: false, message: "Giỏ hàng chưa được tải" };

    // chuẩn hóa và cố gắng resolve productId từ cartItemId nếu cần
    let productId = null;
    let cartItemId = null;
    if (identifier && typeof identifier === "object") {
      productId = identifier.productId ?? null;
      cartItemId = identifier.cartItemId ?? identifier.itemId ?? identifier.id ?? null;
    } else {
      productId = identifier;
    }
    if (!productId && cartItemId) {
      const found = (cart?.cartItems || []).find((it) => (it.cartItemId ?? it.id ?? it.itemId) == cartItemId);
      if (found) {
        const pid = found.product?.productId ?? found.productId ?? found.product?.id;
        if (pid != null) productId = pid;
      }
    }

    // helper to refresh cart by email and return latest cart
    const refreshByEmail = async () => {
      try {
        const raw = localStorage.getItem("user");
        let email = null;
        if (raw) {
          try {
            const u = JSON.parse(raw);
            email = u?.email || u?.userEmail || null;
          } catch (e) {
            // ignore
          }
        }
        if (!email) email = localStorage.getItem("userEmail");
        if (email) {
          const r = await axios.get(
            `http://localhost:8080/api/public/users/${email}/carts/${cartId}?t=${Date.now()}`,
            { headers: getAuthHeaders() }
          );
          setCart(normalizeCart(r.data));
          return r.data;
        }
      } catch (e) {
        console.warn("[CartContext] refreshByEmail failed:", e?.response || e);
      }
      return null;
    };

    let prevCart = cart;
    try {
      if (!productId) {
        return { success: false, message: "Thiếu productId để xóa" };
      }
      const items = (cart?.cartItems || []);
      const nextItems = items.filter((it) => {
        const pid = it.product?.productId ?? it.productId ?? it.product?.id;
        const iid = it.cartItemId ?? it.id ?? it.itemId;
        const byPid = productId != null && pid == productId;
        const byIid = cartItemId != null && iid == cartItemId;
        return !(byPid || byIid);
      });
      const nextTotal = nextItems.reduce((sum, it) => sum + ((it.productPrice || 0) * (it.quantity || 0)), 0);
      setCart({ ...(cart || {}), cartItems: nextItems, totalPrice: nextTotal });

      const res = await axios.delete(
        `http://localhost:8080/api/public/carts/${cartId}/products/${encodeURIComponent(productId)}`,
        { headers: getAuthHeaders() }
      );
      const latestAfterDelete = await refreshByEmail();
      const stillExists = (latestAfterDelete?.cartItems || []).some((it) => {
        const pid = it.product?.productId ?? it.productId ?? it.product?.id;
        return pid == productId;
      });
      if (stillExists) {
        try {
          await axios.put(
            `http://localhost:8080/api/public/carts/${cartId}/products/${encodeURIComponent(productId)}/quantity/0`,
            null,
            { headers: getAuthHeaders() }
          );
          await refreshByEmail();
        } catch (eQty) {
          // ignore, will rely on next refetch
        }
      }
      return { success: true, data: res?.data };
    } catch (err) {
      setCart(prevCart);
      console.error("[CartContext] Remove error:", err?.response || err);
      return { success: false, message: err?.response?.data || err?.message };
    }
  };

  const cartCount = useMemo(() => {
    try {
      return (cart?.cartItems || []).reduce((sum, it) => sum + (it?.quantity || 0), 0);
    } catch {
      return 0;
    }
  }, [cart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
