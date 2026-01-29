package com.pvviet.example5.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.pvviet.example5.payloads.CartDTO;
import com.pvviet.example5.service.CartService;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;

@RestController
@RequestMapping("/api")
@SecurityRequirement(name = "E-Commerce Application")
@CrossOrigin(origins = "*")
public class CartController {

    @Autowired
    private CartService cartService;

    @PostMapping("/public/carts/{cartId}/products/{productId}/quantity/{quantity}")
    public ResponseEntity<CartDTO> addProductToCart(
            @PathVariable Long cartId,
            @PathVariable Long productId,
            @PathVariable Integer quantity) {
        CartDTO dto = cartService.addProductToCart(cartId, productId, quantity);
        return new ResponseEntity<>(dto, HttpStatus.CREATED);
    }

    @GetMapping("/admin/carts")
    public ResponseEntity<List<CartDTO>> getAllCarts() {
        return ResponseEntity.ok(cartService.getAllCarts());
    }

    @GetMapping("/admin/carts/{cartId}")
    public ResponseEntity<CartDTO> getCartByIdAdmin(@PathVariable Long cartId) {
        CartDTO dto = cartService.getCartById(cartId);
        return ResponseEntity.ok(dto);
    }

    @GetMapping("/public/users/{email}/carts")
    public ResponseEntity<List<CartDTO>> getCartsByUser(@PathVariable String email) {
        return ResponseEntity.ok(cartService.getCartsByUserEmail(email));
    }

    @GetMapping("/public/carts/{cartId}/items/count")
    public ResponseEntity<Map<String, Long>> getCartItemCount(@PathVariable Long cartId) {
        long count = cartService.countCartItems(cartId);
        Map<String, Long> response = new HashMap<>();
        response.put("count", count);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/public/users/{email}/carts/{cartId}")
    public ResponseEntity<CartDTO> getCartByUser(
            @PathVariable String email,
            @PathVariable Long cartId) {
        CartDTO dto = cartService.getCart(email, cartId);
        return ResponseEntity.ok(dto);
    }

    @PutMapping("/public/carts/{cartId}/products/{productId}/quantity/{quantity}")
    public ResponseEntity<CartDTO> updateQuantity(
            @PathVariable Long cartId,
            @PathVariable Long productId,
            @PathVariable Integer quantity) {
        CartDTO dto = cartService.updateProductQuantityInCart(cartId, productId, quantity);
        return ResponseEntity.ok(dto);
    }

    @DeleteMapping("/public/carts/{cartId}/products/{productId}")
    public ResponseEntity<CartDTO> deleteFromCart(
            @PathVariable Long cartId,
            @PathVariable Long productId) {
        CartDTO updatedCart = cartService.deleteProductFromCart(cartId, productId);
        return ResponseEntity.ok(updatedCart);
    }


}
