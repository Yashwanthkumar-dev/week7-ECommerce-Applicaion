package com.example.e_commerce.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.e_commerce.services.PaymentService;

@RestController
@RequestMapping("api/payment")
public class PaymentController {
    @Autowired
    private PaymentService service;

    // ======== create payment ======
    @PostMapping("/{orderId}")

    public ResponseEntity<?> createPayment(@PathVariable Long orderId, @RequestParam String paymentMethod) {
        return service.createPayment(orderId, paymentMethod);
    }
}
