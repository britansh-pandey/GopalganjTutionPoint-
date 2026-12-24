package com.gopalganjtutorpoint.api.controller;

import com.gopalganjtutorpoint.api.dto.ApiResponse;
import com.gopalganjtutorpoint.api.dto.AuthDtos.AuthResponse;
import com.gopalganjtutorpoint.api.dto.AuthDtos.LoginRequest;
import com.gopalganjtutorpoint.api.dto.AuthDtos.SetPasswordRequest;
import com.gopalganjtutorpoint.api.dto.AuthDtos.UserProfileResponse;
import com.gopalganjtutorpoint.api.model.User;
import com.gopalganjtutorpoint.api.repository.UserRepository;
import com.gopalganjtutorpoint.api.security.JwtService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthController(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest request) {
        String email = request.email().trim().toLowerCase();
        User user = userRepository.findByEmail(email).orElse(null);

        if (user == null || !passwordEncoder.matches(request.password(), user.getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", "Invalid email or password."));
        }

        String token = jwtService.generateToken(user.getEmail(), user.getRole());
        AuthResponse payload = new AuthResponse(
                token,
                user.getName(),
                user.getEmail(),
                user.getRole().name()
        );
        return ResponseEntity.ok(new ApiResponse<>(user.getId(), "Login successful.", payload));
    }

    @GetMapping("/me")
    public ResponseEntity<?> me(Authentication authentication) {
        if (authentication == null || authentication.getName() == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", "Unauthorized."));
        }

        User user = userRepository.findByEmail(authentication.getName()).orElse(null);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("message", "User not found."));
        }

        UserProfileResponse profile = new UserProfileResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole().name()
        );
        return ResponseEntity.ok(new ApiResponse<>(user.getId(), "Authenticated user.", profile));
    }

    @PostMapping("/set-password")
    public ResponseEntity<?> setPassword(@Valid @RequestBody SetPasswordRequest request) {
        String email = request.email().trim().toLowerCase();
        User user = userRepository.findByEmail(email).orElse(null);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("message", "Account not found for this email."));
        }

        user.setPassword(passwordEncoder.encode(request.newPassword()));
        userRepository.save(user);
        return ResponseEntity.ok(new ApiResponse<>(user.getId(), "Password updated successfully.", null));
    }
}
