package com.example.e_commerce.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.e_commerce.services.OrderItemsService;

// import com.example.e_commerce.services.OrderItemsService;

@RestController
@RequestMapping("/api/orderItems")
public class OrderItemsController {
    @Autowired
    private OrderItemsService service;

    // ====== add new order items ======
    @PreAuthorize("hasRole('USER')")
    @PostMapping("/{orderId}/items/{productId}/{quantity}")
    public ResponseEntity<?> addItemToOrder(@PathVariable Long orderId,
            @PathVariable Long productId,
            @PathVariable Integer quantity) {
        return service.addItemsToOrder(orderId, productId, quantity);
    }

    // ======= view all order items =======
    @PreAuthorize("hasRole('USER')")
    @GetMapping
    public ResponseEntity<?> getAllOrderItems() {
        return service.getAllOrderItems();
    }

    // ======== remove order items =======
    @PreAuthorize("hasRole('USER')")
    @DeleteMapping("/{id}")
    public ResponseEntity<?> removeOrderItems(@PathVariable Long id) {
        return service.removeOrderItems(id);
    }

    // ========= check out ===========
    @PreAuthorize("hasRole('USER')")
    @PostMapping("/checkout/{userId}")
    public ResponseEntity<?> checkout(
            @PathVariable Long userId) {
        return service.checkout(userId);
    }
}
