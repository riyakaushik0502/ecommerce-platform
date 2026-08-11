package com.ecommerce.cartservice.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "cart")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Cart {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Logged in user
    private Long userId;

    // Product selected
    private Long productId;

    // Product name (snapshot)
    private String productName;

    // Image URL
    private String imageUrl;

    // Price at the time of adding
    private Double price;

    // Quantity
    private Integer quantity;

    // Total price
    private Double totalPrice;
}