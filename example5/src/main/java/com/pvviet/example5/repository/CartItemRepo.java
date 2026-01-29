package com.pvviet.example5.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.pvviet.example5.entity.CartItem;
import com.pvviet.example5.entity.Product;

@Repository
public interface CartItemRepo extends JpaRepository<CartItem, Long> {

    // ✅ Tìm sản phẩm trong giỏ hàng
    @Query("SELECT ci.product FROM CartItem ci WHERE ci.product.productId = ?1")
    Product findProductById(Long productId);

    // ✅ Tìm 1 cartItem cụ thể theo cartId + productId
    @Query("SELECT ci FROM CartItem ci WHERE ci.cart.cartId = ?1 AND ci.product.productId = ?2")
    CartItem findCartItemByProductIdAndCartId(Long cartId, Long productId);

    // ✅ Xóa sản phẩm khỏi giỏ
    @Modifying
    @Query("DELETE FROM CartItem ci WHERE ci.cart.cartId = ?1 AND ci.product.productId = ?2")
    void deleteCartItemByProductIdAndCartId(Long cartId, Long productId);
}
