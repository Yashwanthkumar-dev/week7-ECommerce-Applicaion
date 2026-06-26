package com.example.e_commerce.services;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.e_commerce.dto.ProfileUpdateRequest;
import com.example.e_commerce.dto.UserResponse;
import com.example.e_commerce.exception.ResourcesNotFoundException;
import com.example.e_commerce.model.UserEntity;
import com.example.e_commerce.repository.UserRepository;

@Service
public class UserService {
    @Autowired
    private UserRepository userRepo;
    @Autowired
    private PasswordEncoder passwordEncoder;

    // ======== Reusable code =======
    public UserEntity getUserOrThrows(Long id) {
        return userRepo.findById(id).orElseThrow(
                () -> new ResourcesNotFoundException("user not found in this id:" + id));
    }

    // ========= view all user ========
    public ResponseEntity<?> viewAllUser() {
        List<UserEntity> allUser = userRepo.findAll();
        List<UserResponse> userDto = allUser.stream().map(
                users -> {
                    UserResponse dto = new UserResponse();
                    dto.setId(users.getId());
                    dto.setName(users.getName());
                    dto.setEmail(users.getEmail());
                    dto.setRole(users.getRole());
                    dto.setCreateAt(users.getCreatedAt());
                    dto.setUpdatedAt(users.getUpdatedAt());
                    return dto;
                }).toList();
        return ResponseEntity.ok(userDto);

    }

    // ========= delete user ========
    public ResponseEntity<?> deleteUser(Long id) {
        UserEntity user = getUserOrThrows(id);
        userRepo.delete(user);
        return ResponseEntity.ok("user deleted successfully");
    }

    // ======= update user details =======
    public ResponseEntity<?> udpateDetails(Long id, ProfileUpdateRequest request) {

        UserEntity user = userRepo.findById(id)
                .orElseThrow(() -> new ResourcesNotFoundException("User not found"));

        if (request.getName() != null && !request.getName().isBlank()) {
            user.setName(request.getName());
        }

        if (request.getEmail() != null && !request.getEmail().isBlank()) {
            user.setEmail(request.getEmail());
        }

        // password kudutha mattum update pannu, encode panni
        if (request.getPassword() != null && !request.getPassword().isBlank()) {
            user.setPassword(passwordEncoder.encode(request.getPassword()));
        }

        user.setUpdatedAt(LocalDateTime.now());
        userRepo.save(user);

        return ResponseEntity.ok("Profile updated successfully");
    }
}
