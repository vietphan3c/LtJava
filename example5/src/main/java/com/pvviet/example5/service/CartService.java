package com.pvviet.example5.service;

import java.util.List;
import com.pvviet.example5.payloads.CartDTO;

public interface CartService {
    CartDTO addProductToCart(Long cartId, Long productId, Integer quantity);
    List<CartDTO> getAllCarts();
    List<CartDTO> getCartsByUserEmail(String email);
    CartDTO getCart(String emailId, Long cartId);
    CartDTO getCartById(Long cartId);
    CartDTO updateProductQuantityInCart(Long cartId, Long productId, Integer quantity);
    void updateProductInCarts(Long cartId, Long productId);
    CartDTO deleteProductFromCart(Long cartId, Long productId);
    long countCartItems(Long cartId);
    CartDTO getCartByUser(String email, Long cartId);
}
