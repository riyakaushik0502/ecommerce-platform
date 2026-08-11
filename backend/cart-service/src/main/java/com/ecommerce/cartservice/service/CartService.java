package com.ecommerce.cartservice.service;

import com.ecommerce.cartservice.entity.Cart;
import com.ecommerce.cartservice.repository.CartRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CartService {

    private final CartRepository repository;

    public CartService(CartRepository repository) {
        this.repository = repository;
    }

    // Add Product to Cart
    public Cart addToCart(Cart cart) {

        cart.setTotalPrice(cart.getPrice() * cart.getQuantity());

        return repository.save(cart);
    }

    // Get User Cart
    public List<Cart> getUserCart(Long userId) {

        return repository.findByUserId(userId);
    }

    // Update Quantity
    public Cart updateQuantity(Long cartId, int quantity) {

        Cart cart = repository.findById(cartId)
                .orElseThrow(() -> new RuntimeException("Cart item not found"));

        cart.setQuantity(quantity);

        cart.setTotalPrice(cart.getPrice() * quantity);

        return repository.save(cart);
    }

    // Remove Item
    public void removeItem(Long id) {

        repository.deleteById(id);
    }

    // Clear Cart
    public void clearCart(Long userId) {

        List<Cart> cartItems = repository.findByUserId(userId);

        repository.deleteAll(cartItems);
    }
}