package com.pvviet.example5.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.pvviet.example5.config.UserInfoConfig;
import com.pvviet.example5.payloads.APIResponse;
import com.pvviet.example5.payloads.LoginCredential;
import com.pvviet.example5.payloads.UserDTO;
import com.pvviet.example5.security.JWTUtil;
import com.pvviet.example5.service.UserService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JWTUtil jwtUtil;

    @Autowired
    private UserService userService;

    @PostMapping("/login")
    public ResponseEntity<APIResponse> loginHandler(@Valid @RequestBody LoginCredential credentials) {
        try {
            // ✅ Xác thực thông tin đăng nhập
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            credentials.getEmail(),
                            credentials.getPassword()));

            // ✅ Lấy user info từ Authentication
            UserInfoConfig userInfo = (UserInfoConfig) authentication.getPrincipal();
            String email = userInfo.getUsername();

            // ✅ Tạo token cho user với roles (remove ROLE_ prefix)
            String[] roles = userInfo.getAuthorities().stream()
                    .map(authority -> authority.getAuthority().replace("ROLE_", ""))
                    .toArray(String[]::new);
            String token = jwtUtil.generateToken(email, roles);

            APIResponse res = new APIResponse(token, true);
            return new ResponseEntity<>(res, HttpStatus.OK);

        } catch (BadCredentialsException e) {
            APIResponse res = new APIResponse("❌ Incorrect email or password", false);
            return new ResponseEntity<>(res, HttpStatus.UNAUTHORIZED);
        }
    }

    @PostMapping("/register")
    public ResponseEntity<APIResponse> registerHandler(@Valid @RequestBody UserDTO userDTO) {
        try {
            // Tạo user mới (mặc định là role USER)
            userService.registerUser(userDTO);
            APIResponse res = new APIResponse("✅ User registered successfully", true);
            return new ResponseEntity<>(res, HttpStatus.CREATED);
        } catch (Exception e) {
            APIResponse res = new APIResponse("❌ Registration failed: " + e.getMessage(), false);
            return new ResponseEntity<>(res, HttpStatus.BAD_REQUEST);
        }
    }

}
