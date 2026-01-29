package com.pvviet.example5.payloads;

import java.util.ArrayList;
import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CartDTO {

    private Long cartId;

    private Double totalPrice = 0.0;

    // ✅ Liên kết danh sách sản phẩm trong giỏ hàng
    private List<CartItemDTO> cartItems = new ArrayList<>();
}
