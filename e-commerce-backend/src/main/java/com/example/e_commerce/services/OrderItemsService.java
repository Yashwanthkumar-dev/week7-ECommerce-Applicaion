package com.example.e_commerce.services;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.example.e_commerce.exception.ResourcesNotFoundException;
import com.example.e_commerce.model.CartEntity;
import com.example.e_commerce.model.OrderEntity;
import com.example.e_commerce.model.OrderItemsEntity;
import com.example.e_commerce.model.ProductEntity;
import com.example.e_commerce.model.UserEntity;
import com.example.e_commerce.repository.CartRepository;
import com.example.e_commerce.repository.OrderItemsRepository;
import com.example.e_commerce.repository.OrderRepository;
import com.example.e_commerce.repository.ProductRepository;
import com.example.e_commerce.repository.UserRepository;

@Service
public class OrderItemsService {
    @Autowired
    private ProductRepository productRepo;
    @Autowired
    private OrderRepository orderRepo;
    @Autowired
    private OrderItemsRepository orderItemsRepo;
    @Autowired
    private UserRepository userRepo;
    @Autowired
    private CartRepository cartRepo;

    // ====== add new order items ======
    public ResponseEntity<?> addItemsToOrder(Long orderId, Long productId, Integer quantity) {
        OrderEntity order = orderRepo.findById(orderId).orElseThrow(
                () -> new ResourcesNotFoundException("order was not found"));

        ProductEntity product = productRepo.findById(productId).orElseThrow(
                () -> new ResourcesNotFoundException("product was not found"));
        if (product.getStock() < quantity) {
            return ResponseEntity.status(HttpStatus.INSUFFICIENT_STORAGE).body("Insufficient stock");
        }
        OrderItemsEntity orderItems = new OrderItemsEntity();
        orderItems.setOrder(order);
        orderItems.setProduct(product);
        orderItems.setQuantity(quantity);
        Double price = product.getPrice().doubleValue() * quantity;
        orderItems.setPrice(price);
        order.setTotal_amount(order.getTotal_amount() + price);
        if ("PENDING".equalsIgnoreCase(order.getStatus())) {
            order.setStatus("PLACED");
        }
        product.setStock(product.getStock() - quantity);
        orderItemsRepo.save(orderItems);
        orderRepo.save(order);
        productRepo.save(product);
        return ResponseEntity.ok(orderItems);
    }

    // ======= view all order items =======
    public ResponseEntity<?> getAllOrderItems() {
        List<OrderItemsEntity> allOrderItems = orderItemsRepo.findAll();
        if (allOrderItems.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("no order was found");
        }
        return ResponseEntity.status(HttpStatus.OK).body(allOrderItems);
    }

    // ======== remove order items =======
    public ResponseEntity<?> removeOrderItems(Long id) {
        OrderItemsEntity items = orderItemsRepo.findById(id).orElseThrow(
                () -> new ResourcesNotFoundException("items was not found"));
        OrderEntity order = items.getOrder();
        ProductEntity product = items.getProduct();
        product.setStock(
                product.getStock() + items.getQuantity());
        order.setTotal_amount(
                order.getTotal_amount() - items.getPrice());
        orderItemsRepo.delete(items);
        if (order.getOrderItems().size() <= 1) {
            order.setStatus("PENDING");
            order.setTotal_amount(0.0);
        }
        productRepo.save(product);
        orderRepo.save(order);
        return ResponseEntity.ok(items);
    }

    // ======== checkout ========
    public ResponseEntity<?> checkout(Long userId) {

        UserEntity user = userRepo.findById(userId)
                .orElseThrow(() -> new ResourcesNotFoundException("User not found"));
        List<CartEntity> carts = user.getCart();
        if (carts.isEmpty()) {
            return ResponseEntity.badRequest()
                    .body("Cart is empty");
        }
        OrderEntity order = new OrderEntity();
        order.setUser(user);
        order.setStatus("PLACED");
        order.setCreatedAt(LocalDateTime.now());
        order.setTotal_amount(0.0);
        orderRepo.save(order);
        double total = 0;
        for (CartEntity cart : carts) {

            ProductEntity product = cart.getProduct();

            if (product.getStock() < cart.getQuantity()) {
                return ResponseEntity.badRequest()
                        .body(product.getProductName()
                                + " does not have enough stock");
            }

            OrderItemsEntity item = new OrderItemsEntity();
            item.setOrder(order);
            item.setProduct(product);
            item.setQuantity(cart.getQuantity());
            item.setPrice(cart.getTotalPrice());

            orderItemsRepo.save(item);

            product.setStock(
                    product.getStock()
                            - cart.getQuantity());

            productRepo.save(product);

            total += cart.getTotalPrice();
        }
        order.setTotal_amount(total);
        orderRepo.save(order);
        cartRepo.deleteAll(carts);

        return ResponseEntity.ok(order);
    }

}
