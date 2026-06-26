package com.example.e_commerce.services;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.example.e_commerce.dto.CartItems;
import com.example.e_commerce.exception.ResourcesNotFoundException;
import com.example.e_commerce.model.OrderEntity;
import com.example.e_commerce.model.OrderItemsEntity;
import com.example.e_commerce.model.ProductEntity;
import com.example.e_commerce.model.UserEntity;
import com.example.e_commerce.repository.OrderRepository;
import com.example.e_commerce.repository.ProductRepository;
import com.example.e_commerce.repository.UserRepository;

@Service
public class OrderService {
    @Autowired
    private OrderRepository orderRepo;
    @Autowired
    private UserRepository userRepo;
    @Autowired
    private ProductRepository productRepo;

    // ====== Reusable code for order not found =======
    public OrderEntity getOrderOrThrows(Long id) {
        return orderRepo.findById(id).orElseThrow(
                () -> new ResourcesNotFoundException("order was not found"));
    }

    // ====== Reusable code for user not found =======
    public UserEntity getUserOrThrows(Long id) {
        return userRepo.findById(id).orElseThrow(
                () -> new ResourcesNotFoundException("user was not found"));
    }

    // ====== create new order =======
    public ResponseEntity<?> createOrder(Long userId, List<CartItems> items) {

        UserEntity user = userRepo.findById(userId)
                .orElseThrow(() -> new ResourcesNotFoundException("User not found"));

        OrderEntity order = new OrderEntity();
        order.setUser(user);
        order.setStatus("PENDING");
        order.setCreatedAt(LocalDateTime.now());

        double total = 0;
        List<OrderItemsEntity> orderItems = new ArrayList<>();

        for (CartItems item : items) {

            ProductEntity product = productRepo.findById(item.getProductId())
                    .orElseThrow(() -> new ResourcesNotFoundException("Product not found"));

            // 🔥 null-safe stock check
            int currentStock = (product.getStock() != null) ? product.getStock() : 0;

            if (currentStock < item.getQuantity()) {
                return ResponseEntity.badRequest()
                        .body("Insufficient stock for: " + product.getProductName());
            }

            OrderItemsEntity oi = new OrderItemsEntity();
            oi.setOrder(order);
            oi.setProduct(product);
            oi.setQuantity(item.getQuantity());
            oi.setPrice(product.getPrice().doubleValue());

            total += product.getPrice() * item.getQuantity();
            orderItems.add(oi);

            product.setStock(currentStock - item.getQuantity()); // 🔥 null pointer fix
            productRepo.save(product);
        }

        order.setOrderItems(orderItems);
        order.setTotal_amount(total);
        orderRepo.save(order);

        return ResponseEntity.ok(order);
    }

    // ======= get order details by id ======
    public ResponseEntity<?> getOrderById(Long id) {
        OrderEntity order = getOrderOrThrows(id);
        return ResponseEntity.ok(order);
    }

    // ===== get user's order =======
    public ResponseEntity<?> getUsersOrder(Long id) {
        UserEntity user = getUserOrThrows(id);
        List<OrderEntity> orders = user.getOrder();
        return ResponseEntity.ok(orders);
    }

    // ==== cancel order ======
    public ResponseEntity<?> cancelOrder(Long id) {

        OrderEntity order = getOrderOrThrows(id);

        if ("CANCELLED".equalsIgnoreCase(order.getStatus())) {
            return ResponseEntity.badRequest()
                    .body("Order already cancelled");
        }

        // restore stock
        for (OrderItemsEntity item : order.getOrderItems()) {
            ProductEntity product = item.getProduct();
            product.setStock(product.getStock() + item.getQuantity());
            productRepo.save(product);
        }

        order.setStatus("CANCELLED");
        orderRepo.save(order);

        return ResponseEntity.ok("Order cancelled successfully");
    }

    // ======= get all order =====
    public ResponseEntity<?> getAllOrders() {
        List<OrderEntity> orders = orderRepo.findAll();
        return ResponseEntity.ok(orders);
    }

    // ========= update order status =====
    public ResponseEntity<?> updateOrderStatus(Long id, String status) {
        OrderEntity order = getOrderOrThrows(id);
        order.setStatus(status.toUpperCase());
        orderRepo.save(order);
        return ResponseEntity.ok("Status updated to " + status.toUpperCase());
    }

}
