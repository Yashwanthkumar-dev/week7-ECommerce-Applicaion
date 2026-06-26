package com.example.e_commerce.services;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.e_commerce.dto.LoginRequest;
import com.example.e_commerce.dto.RegisterRequest;
import com.example.e_commerce.ennum.Role;
import com.example.e_commerce.exception.ResourcesNotFoundException;
import com.example.e_commerce.model.UserEntity;
import com.example.e_commerce.repository.UserRepository;
import com.example.e_commerce.util.JwtUtil;

@Service
public class AuthService {
    @Autowired
    private UserRepository userRepo;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private JwtUtil util;

    // ===== user registeration =====
    public ResponseEntity<?> register(RegisterRequest request) {
        if (userRepo.findByEmail(request.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body("email was already existed");
        }
        UserEntity newUser = new UserEntity();
        newUser.setEmail(request.getEmail());
        newUser.setName(request.getName());
        newUser.setPassword(passwordEncoder.encode(request.getPassword()));
        newUser.setRole(Role.USER);
        userRepo.save(newUser);
        return ResponseEntity.status(HttpStatus.OK).body("user created successfully");
    }

    // ======== user login =========
    public ResponseEntity<?> login(LoginRequest request) {
        UserEntity user = userRepo.findByEmail(request.getEmail()).orElseThrow(
                () -> new ResourcesNotFoundException("user was not found in this email"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            return ResponseEntity.badRequest().body("Invalid email or password");
        }

        String token = util.generateToken(user.getEmail());
        ResponseCookie cookie = ResponseCookie.from("jwt", token)
                .httpOnly(true)
                .secure(false)
                .path("/")
                .maxAge(24 * 60 * 60)
                .build();
        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(Map.of(
                        "message", "Login success",
                        "user", Map.of(
                                "id", user.getId(),
                                "email", user.getEmail(),
                                "role", user.getRole())));
    }

}
