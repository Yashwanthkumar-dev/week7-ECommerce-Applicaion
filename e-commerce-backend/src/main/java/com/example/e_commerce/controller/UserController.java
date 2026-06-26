package com.example.e_commerce.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.e_commerce.dto.ProfileUpdateRequest;
import com.example.e_commerce.services.UserService;

@RestController
@RequestMapping("/api/users/profile")
public class UserController {
    @Autowired
    private UserService service;

    // ========= view all user ========
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping
    public ResponseEntity<?> viewAllUser() {
        return service.viewAllUser();
    }

    // ========= delete user ========
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        return service.deleteUser(id);
    }

    // ======= update user details =======
    @PutMapping("/{id}")
    public ResponseEntity<?> updateDetails(@PathVariable Long id, @RequestBody ProfileUpdateRequest request) {
        return service.udpateDetails(id, request);
    }
}
