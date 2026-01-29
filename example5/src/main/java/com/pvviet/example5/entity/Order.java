package com.pvviet.example5.entity;

import jakarta.persistence.*; // Import chính cho các annotation của JPA
import jakarta.validation.constraints.Email; // Import cho annotation @Email
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate; // Import cho kiểu dữ liệu LocalDate
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "orders")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Sửa lỗi cú pháp có khoảng trắng
    private Long orderId;

    @Email // Cần import jakarta.validation.constraints.Email
    @Column(nullable = false)
    private String email;

    @OneToMany(mappedBy = "order", cascade = { CascadeType.PERSIST, CascadeType.MERGE })
    private List<OrderItem> orderItems = new ArrayList<>();

    private LocalDate orderDate; // Cần import java.time.LocalDate

    @OneToOne
    @JoinColumn(name = "payment_id")
    private Payment payment;

    private Double totalAmount;

    private String orderStatus;
}