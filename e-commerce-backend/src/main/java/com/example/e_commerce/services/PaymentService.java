package com.example.e_commerce.services;

import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.example.e_commerce.exception.ResourcesNotFoundException;
import com.example.e_commerce.model.OrderEntity;
import com.example.e_commerce.model.PaymentEntity;
import com.example.e_commerce.repository.OrderRepository;
import com.example.e_commerce.repository.PaymentRepository;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepo;

    @Autowired
    private OrderRepository orderRepo;

    // ===== CREATE PAYMENT =====
    public ResponseEntity<?> createPayment(Long orderId, String paymentMethod) {

        OrderEntity order = orderRepo.findById(orderId)
                .orElseThrow(() -> new ResourcesNotFoundException("Order not found"));

        if ("COMPLETED".equalsIgnoreCase(order.getStatus())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Order already completed");
        }

        PaymentEntity existing = paymentRepo.findByOrderId(orderId).orElse(null);

        if (existing != null && "SUCCESS".equalsIgnoreCase(existing.getPaymentStatus())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Payment already completed");
        }

        PaymentEntity payment = new PaymentEntity();
        payment.setOrder(order);
        payment.setAmount(order.getTotal_amount());
        payment.setPaymentMethod(paymentMethod);
        payment.setPaymentStatus("SUCCESS");
        payment.setTransactionId(UUID.randomUUID().toString());

        paymentRepo.save(payment);

        order.setStatus("COMPLETED");
        orderRepo.save(order);

        return ResponseEntity.ok(payment);
    }

    public ResponseEntity<?> getPayment(Long id) {
        PaymentEntity payment = paymentRepo.findById(id)
                .orElseThrow(() -> new ResourcesNotFoundException("Payment not found"));

        return ResponseEntity.ok(payment);
    }
}