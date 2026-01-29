package com.pvviet.example5.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.beans.factory.annotation.Autowired;

import com.pvviet.example5.entity.Role;
import com.pvviet.example5.entity.User;
import com.pvviet.example5.entity.Address;
import com.pvviet.example5.repository.RoleRepo;
import com.pvviet.example5.repository.UserRepo;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.HashSet;
import java.util.Set;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private RoleRepo roleRepo;

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // ✅ 1. Khởi tạo vai trò (Role)
        if (roleRepo.count() == 0) {
            // Tạo ADMIN role với ID = 101
            Role admin = new Role();
            admin.setRoleId(AppConstants.ADMIN_ID); // 101L
            admin.setRoleName("ROLE_ADMIN");
            roleRepo.save(admin);

            // Tạo USER role với ID = 102
            Role user = new Role();
            user.setRoleId(AppConstants.USER_ID); // 102L
            user.setRoleName("ROLE_USER");
            roleRepo.save(user);

            System.out.println("✅ Inserted default roles: ADMIN (101), USER (102)");
        }


        // ✅ 2. Khởi tạo admin user nếu chưa có
        if (userRepo.count() == 0) {
            // 🔹 Tạo địa chỉ cho admin
            Address adminAddress = new Address(
                "Vietnam",
                "Ho Chi Minh",
                "Ho Chi Minh",
                "700000",
                "123 Admin Street",
                "Admin Building"
            );

            // 🔹 Tạo user admin
            User adminUser = new User();
            adminUser.setFirstName("Admin");
            adminUser.setLastName("User");
            adminUser.setEmail("admin@example.com");
            adminUser.setPassword(passwordEncoder.encode("admin123"));
            adminUser.setMobileNumber("0123456789");

            // Thêm địa chỉ vào danh sách user (do cascade = ALL sẽ tự lưu Address)
            adminUser.getAddresses().add(adminAddress);

            // 🔹 Gán vai trò ADMIN
            Set<Role> roles = new HashSet<>();
            roles.add(roleRepo.findById(101L).orElse(null));
            adminUser.setRoles(roles);

            // 🔹 Lưu user (tự động lưu luôn Address)
            userRepo.save(adminUser);

            System.out.println("✅ Created admin user: admin@example.com / admin123");
        } else {
            System.out.println("ℹ️ Users already exist — skip initialization");
        }
    }
}
