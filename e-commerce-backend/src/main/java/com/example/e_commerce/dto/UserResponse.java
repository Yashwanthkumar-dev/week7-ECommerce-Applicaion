package com.example.e_commerce.dto;

import java.time.LocalDateTime;

import com.example.e_commerce.ennum.Role;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserResponse {
    private Long id;
    private String name;
    private String email;
    private Role role;
    private LocalDateTime createAt;
    private LocalDateTime updatedAt;
}
