package com.pvviet.example5.payloads;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CartItemDTO {

    private Long cartItemId;

    // ⚠️ Không nên để CartDTO ở đây — sẽ gây vòng lặp vô hạn khi serialize JSON
    // private CartDTO cart;

    private ProductDTO product;

    private Integer quantity;

    private double discount;

    private double productPrice;
}
