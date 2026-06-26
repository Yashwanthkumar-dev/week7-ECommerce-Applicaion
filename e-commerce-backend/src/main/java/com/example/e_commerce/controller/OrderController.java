package com.example.e_commerce.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.e_commerce.dto.CartItems;
import com.example.e_commerce.services.OrderService;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
    @Autowired
    private OrderService service;

    // ====== create new order =======
    @PreAuthorize("hasRole('USER')")
    @PostMapping("user/{userId}")
    public ResponseEntity<?> createOrder(@PathVariable Long userId,
            @RequestBody List<CartItems> items) {
        return service.createOrder(userId, items);
    }

    // ====== get all orders (admin) =======
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/all")
    public ResponseEntity<?> getAllOrders() {
        return service.getAllOrders();
    }

    // ======= get order details by id ======
    @PreAuthorize("hasRole('USER')")
    @GetMapping("/{id}")
    public ResponseEntity<?> getOrderById(@PathVariable Long id) {
        return service.getOrderById(id);
    }

    // ===== get user's order =======
    @PreAuthorize("hasRole('USER')")
    @GetMapping("user/{id}")
    public ResponseEntity<?> getUsersOrder(@PathVariable Long id) {
        return service.getUsersOrder(id);
    }

    // ==== cancel order ======
    @PreAuthorize("hasRole('USER')")
    @DeleteMapping("/{id}/cancel")
    public ResponseEntity<?> cancelOrder(@PathVariable Long id) {
        return service.cancelOrder(id);
    }

    // ====== update order status (admin) =======
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateOrderStatus(@PathVariable Long id, @RequestParam String status) {
        return service.updateOrderStatus(id, status);
    }
}