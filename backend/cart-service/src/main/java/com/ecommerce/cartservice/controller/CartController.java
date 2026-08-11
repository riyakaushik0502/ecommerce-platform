
package com.ecommerce.cartservice.controller;

import com.ecommerce.cartservice.entity.Cart;
import com.ecommerce.cartservice.service.CartService;
import com.ecommerce.cartservice.dto.QuantityUpdateRequest;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/cart")
@CrossOrigin("*")
public class CartController {

    private final CartService service;

    public CartController(CartService service) {
        this.service = service;
    }

    // Add Product
    @PostMapping("/add")
    public Cart addToCart(@RequestBody Cart cart) {
        return service.addToCart(cart);
    }

    // Get Cart
    @GetMapping("user/{userId}")
    public List<Cart> getCart(@PathVariable Long userId) {
        return service.getUserCart(userId);
    }

    // Update Quantity
    @PutMapping("/update/{cartId}")
    public Cart updateQuantity(
            @PathVariable Long cartId,
            @RequestBody QuantityUpdateRequest request) {

        return service.updateQuantity(cartId, request.getQuantity());
    }

    // Remove Item
    @DeleteMapping("/remove/{id}")
    public String removeItem(@PathVariable Long id) {

        service.removeItem(id);

        return "Item removed successfully";
    }

    // Clear Cart
    @DeleteMapping("/clear/{userId}")
    public String clearCart(@PathVariable Long userId) {

        service.clearCart(userId);

        return "Cart cleared successfully";
    }
}