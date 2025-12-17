package com.employeemanagement.service;

import com.employeemanagement.dto.AuthResponse;
import com.employeemanagement.dto.LoginRequest;
import com.employeemanagement.dto.RegisterRequest;
import com.employeemanagement.model.Role;
import com.employeemanagement.model.User;
import com.employeemanagement.util.JwtUtil;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {
    private final StorageService storageService;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthService(StorageService storageService, PasswordEncoder passwordEncoder, JwtUtil jwtUtil) {
        this.storageService = storageService;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    public AuthResponse register(RegisterRequest request) {
        // Check if user already exists
        Optional<User> existingUser = storageService.findUserByEmail(request.getEmail());
        if (existingUser.isPresent()) {
            throw new RuntimeException("User with this email already exists");
        }

        // Create new user
        User user = new User();
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setName(request.getName());
        user.setRole(Role.ORG_ADMIN); // Default role for new users
        user = storageService.saveUser(user);

        // Generate JWT token
        String token = jwtUtil.generateToken(user);

        return new AuthResponse(token, new AuthResponse.UserDto(
                user.getId(),
                user.getEmail(),
                user.getRole(),
                user.getOrgId()
        ));
    }

    public AuthResponse login(LoginRequest request) {
        User user = storageService.findUserByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        String token = jwtUtil.generateToken(user);

        return new AuthResponse(token, new AuthResponse.UserDto(
                user.getId(),
                user.getEmail(),
                user.getRole(),
                user.getOrgId()
        ));
    }
}

