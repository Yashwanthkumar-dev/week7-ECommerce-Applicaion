package com.example.e_commerce.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.example.e_commerce.exception.ResourcesNotFoundException;
import com.example.e_commerce.model.CartEntity;
import com.example.e_commerce.model.ProductEntity;
import com.example.e_commerce.model.UserEntity;
import com.example.e_commerce.repository.CartRepository;
import com.example.e_commerce.repository.ProductRepository;
import com.example.e_commerce.repository.UserRepository;

@Service
public class Cartservice {
        @Autowired
        private CartRepository cartRepo;
        @Autowired
        private UserRepository userRepo;
        @Autowired
        private ProductRepository productRepo;

        // ======== add to cart =======
        public ResponseEntity<?> addToCart(Long userId, Long productId, Integer quantity) {
                UserEntity user = userRepo.findById(userId).orElseThrow(
                                () -> new ResourcesNotFoundException("user was not found"));
                ProductEntity product = productRepo.findById(productId).orElseThrow(
                                () -> new ResourcesNotFoundException("product was not found"));
                if (product.getStock() < quantity) {
                        return ResponseEntity.status(HttpStatus.INSUFFICIENT_STORAGE)
                                        .body("Insufficient storage");
                }

                CartEntity cart = new CartEntity();
                cart.setProduct(product);
                cart.setQuantity(quantity);
                cart.setUser(user);
                cart.setTotalPrice(
                                product.getPrice().doubleValue() * quantity);
                cartRepo.save(cart);
                return ResponseEntity.ok(cart);
        }

        // ======= update cart =====
        public ResponseEntity<?> updateQuantity(Long cartId, Integer quantity) {
                CartEntity cart = cartRepo.findById(cartId).orElseThrow(
                                () -> new ResourcesNotFoundException("cart was not found"));
                cart.setQuantity(cart.getQuantity() + quantity);
                cart.setTotalPrice(cart.getProduct().getPrice().doubleValue() * cart.getQuantity() + quantity);
                cartRepo.save(cart);
                return ResponseEntity.ok(cart);
        }

        // ======= view cart by user ======
        public ResponseEntity<?> getCartByUser(Long userId) {
                UserEntity user = userRepo.findById(userId).orElseThrow(
                                () -> new ResourcesNotFoundException("user was not found"));
                List<CartEntity> carts = user.getCart();
                if (carts.isEmpty()) {
                        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                                        .body("cart was not in this user id");
                }
                return ResponseEntity.ok(carts);

        }

        // ======== remove cart items ======
        public ResponseEntity<?> removeCart(Long cartId) {
                CartEntity cart = cartRepo.findById(cartId).orElseThrow(
                                () -> new ResourcesNotFoundException("cart was not found"));
                cartRepo.delete(cart);
                return ResponseEntity.ok("cart was deleted successfully");
        }

}
