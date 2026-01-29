package com.pvviet.example5.payloads;

import java.util.HashSet;
import java.util.Set;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import com.pvviet.example5.entity.Role;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserDTO {
    private Long userId;
    @NotBlank(message = "First name is required")
    @Size(max = 100, message = "First name too long")
    private String firstName;
    @NotBlank(message = "Last name is required")
    @Size(max = 100, message = "Last name too long")
    private String lastName;
    @NotBlank(message = "Mobile number is required")
    @Size(max = 20, message = "Mobile number too long")
    private String mobileNumber;
    private String phoneNumber;
    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;
    @NotBlank(message = "Password is required")
    @Size(min = 6, message = "Password must be at least 6 characters")
    private String password;
    private Set<Role> roles = new HashSet<>();
    // Make address optional during registration. Service will create one if
    // provided.
    private AddressDTO address;
    private CartDTO cart;
}