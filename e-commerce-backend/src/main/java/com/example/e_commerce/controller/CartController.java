package com.example.e_commerce.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.e_commerce.services.Cartservice;

@RestController
@RequestMapping("/api/cart")
public class CartController {
    @Autowired
    private Cartservice service;

    // ======== add to cart =======
    @PreAuthorize("hasRole('USER')")
    @PostMapping("/user/{userId}/add/{productId}/{quantity}")
    public ResponseEntity<?> addToCart(@PathVariable Long userId, @PathVariable Long productId,
            @PathVariable Integer quantity) {
        return service.addToCart(userId, productId, quantity);
    }

    // ======= update cart =====
    @PreAuthorize("hasRole('USER')")
    @PutMapping("{cartId}/items/{quantity}")
    public ResponseEntity<?> updateQuantity(@PathVariable Long cartId, @PathVariable Integer quantity) {
        return service.updateQuantity(cartId, quantity);
    }

    // ======= view cart by user ======
    @PreAuthorize("hasRole('USER')")
    @GetMapping("/{userId}")
    public ResponseEntity<?> getCartByUser(@PathVariable Long userId) {
        return service.getCartByUser(userId);
    }

    // ======== remove cart items ======
    @PreAuthorize("hasRole('USER')")
    @DeleteMapping("/{cartId}")
    public ResponseEntity<?> removeCart(@PathVariable Long cartId) {
        return service.removeCart(cartId);
    }
}
