package com.pvviet.example5.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;

import com.pvviet.example5.payloads.APIResponse;
import com.pvviet.example5.payloads.UserDTO;
import com.pvviet.example5.payloads.UserResponse;
import com.pvviet.example5.payloads.LoginCredential;
import com.pvviet.example5.service.UserService;
import com.pvviet.example5.security.JWTUtil;
import com.pvviet.example5.config.UserInfoConfig;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JWTUtil jwtUtil;

    // --- POST: public login cho user frontend ---
    @PostMapping("/public/users/login")
    public ResponseEntity<APIResponse> publicLogin(@Valid @RequestBody LoginCredential credentials) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            credentials.getEmail(),
                            credentials.getPassword()));

            UserInfoConfig userInfo = (UserInfoConfig) authentication.getPrincipal();
            String email = userInfo.getUsername();
            String[] roles = userInfo.getAuthorities().stream()
                    .map(authority -> authority.getAuthority().replace("ROLE_", ""))
                    .toArray(String[]::new);

            String token = jwtUtil.generateToken(email, roles);
            return ResponseEntity.ok(new APIResponse(token, true));
        } catch (BadCredentialsException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new APIResponse("Incorrect email or password", false));
        }
    }

    // --- POST: public login không trả token (trả thông tin user) ---
    @PostMapping("/public/users/login/simple")
    public ResponseEntity<?> publicLoginNoToken(@Valid @RequestBody LoginCredential credentials) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            credentials.getEmail(),
                            credentials.getPassword()));

            UserInfoConfig userInfo = (UserInfoConfig) authentication.getPrincipal();
            UserDTO user = userService.getUserByEmail(userInfo.getUsername());
            return ResponseEntity.ok(user);
        } catch (BadCredentialsException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new APIResponse("Incorrect email or password", false));
        }
    }

    // --- POST: tạo user mới (React Admin gọi) ---
    @PostMapping("/admin/users")
    public ResponseEntity<UserDTO> createUser(@Valid @RequestBody UserDTO userDTO) {
        UserDTO createdUser = userService.registerUser(userDTO); // dùng luôn method register
        return ResponseEntity.status(201).body(createdUser);
    }

    // --- GET: lấy user theo email ---
    @GetMapping("/public/users/email/{email}")
    public ResponseEntity<UserDTO> getUserEmail(@PathVariable String email) {
        UserDTO user = userService.getUserByEmail(email);
        return new ResponseEntity<>(user, HttpStatus.OK);
    }

    // --- GET: lấy user theo ID ---
    @GetMapping("/public/users/{userId}")
    public ResponseEntity<UserDTO> getUserById(@PathVariable Long userId) {
        UserDTO user = userService.getUserById(userId);
        return new ResponseEntity<>(user, HttpStatus.OK);
    }

    // --- GET: danh sách user cho admin ---
    @GetMapping("/admin/users")
    public ResponseEntity<UserResponse> getAllUsers(
            @RequestParam(name = "pageNumber", defaultValue = "0", required = false) Integer pageNumber,
            @RequestParam(name = "pageSize", defaultValue = "10", required = false) Integer pageSize,
            @RequestParam(name = "sortBy", defaultValue = "userId", required = false) String sortBy,
            @RequestParam(name = "sortOrder", defaultValue = "asc", required = false) String sortOrder) {

        UserResponse userResponse = userService.getAllUsers(pageNumber, pageSize, sortBy, sortOrder);
        return new ResponseEntity<>(userResponse, HttpStatus.OK);
    }

    // --- PUT: cập nhật user (React Admin) ---
    @PutMapping("/admin/users/{userId}")
    public ResponseEntity<UserDTO> updateUser(@Valid @RequestBody UserDTO userDTO, @PathVariable Long userId) {
        UserDTO updatedUser = userService.updateUser(userId, userDTO);
        return ResponseEntity.ok(updatedUser);
    }

    // --- DELETE: xóa user ---
    @DeleteMapping("/admin/users/{userId}")
    public ResponseEntity<APIResponse> deleteUser(@PathVariable Long userId) {
        String message = userService.deleteUser(userId);
        APIResponse res = new APIResponse(message, true);
        return ResponseEntity.ok(res);
    }
}
