package com.pvviet.example5.service.Impl;

import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.pvviet.example5.config.AppConstants;
import com.pvviet.example5.entity.*;
import com.pvviet.example5.exceptions.APIException;
import com.pvviet.example5.exceptions.ResourceNotFoundException;
import com.pvviet.example5.payloads.*;
import com.pvviet.example5.repository.*;
import com.pvviet.example5.service.*;

import jakarta.transaction.Transactional;

@Transactional
@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepo userRepo;
    @Autowired
    private RoleRepo roleRepo;
    @Autowired
    private AddressRepo addressRepo;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private ModelMapper modelMapper;

    @Override
    public UserDTO registerUser(UserDTO userDTO) {
        try {
            User user = modelMapper.map(userDTO, User.class);

            // Mã hóa mật khẩu
            user.setPassword(passwordEncoder.encode(user.getPassword()));

            // Gắn giỏ hàng
            Cart cart = new Cart();
            cart.setUser(user);
            user.setCart(cart);

            // Gán quyền mặc định là USER
            Role role = roleRepo.findById(AppConstants.USER_ID)
                    .orElseThrow(() -> new ResourceNotFoundException("Role", "id", AppConstants.USER_ID));
            user.getRoles().add(role);
            roleRepo.save(role); // Ensure role is managed

            // Lấy thông tin địa chỉ nếu có
            if (userDTO.getAddress() != null) {
                String country = userDTO.getAddress().getCountry();
                String state = userDTO.getAddress().getState();
                String city = userDTO.getAddress().getCity();
                String pincode = userDTO.getAddress().getPincode();
                String street = userDTO.getAddress().getStreet();
                String buildingName = userDTO.getAddress().getBuildingName();

                // Tìm hoặc tạo địa chỉ mới
                Address address = addressRepo.findByCountryAndStateAndCityAndPincodeAndStreetAndBuildingName(
                        country, state, city, pincode, street, buildingName);

                if (address == null) {
                    address = new Address(country, state, city, pincode, street, buildingName);
                    address = addressRepo.save(address);
                }

                user.setAddresses(List.of(address));
            }

            // Lưu user vào DB
            User registeredUser = userRepo.save(user);

            // Map sang DTO để trả về
            UserDTO responseDTO = modelMapper.map(registeredUser, UserDTO.class);
            
            // Set address nếu có
            if (registeredUser.getAddresses() != null && !registeredUser.getAddresses().isEmpty()) {
                responseDTO.setAddress(modelMapper.map(
                        registeredUser.getAddresses().get(0),
                        AddressDTO.class));
            }

            return responseDTO;

        } catch (DataIntegrityViolationException e) {
            throw new APIException("User already exists with emailId: " + userDTO.getEmail());
        }
    }

    @Override
    public UserDTO getUserByEmail(String email) {
        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));

        UserDTO userDTO = modelMapper.map(user, UserDTO.class);

        if (user.getAddresses() != null && !user.getAddresses().isEmpty()) {
            userDTO.setAddress(modelMapper.map(
                    user.getAddresses().stream().findFirst().get(),
                    AddressDTO.class));
        }

        if (user.getCart() != null) {
            CartDTO cart = modelMapper.map(user.getCart(), CartDTO.class);
            List<CartItemDTO> items = user.getCart().getCartItems().stream()
                    .map(item -> modelMapper.map(item, CartItemDTO.class))
                    .collect(Collectors.toList());
            cart.setCartItems(items);
            userDTO.setCart(cart);
        }

        return userDTO;
    }

    @Override
    public UserDTO registerAdmin(UserDTO userDTO) {
        try {
            User user = modelMapper.map(userDTO, User.class);

            // Mã hóa mật khẩu
            user.setPassword(passwordEncoder.encode(user.getPassword()));

            // Gắn giỏ hàng
            Cart cart = new Cart();
            cart.setUser(user);
            user.setCart(cart);

            // Gán quyền ADMIN
            Role role = roleRepo.findById(AppConstants.ADMIN_ID)
                    .orElseThrow(() -> new ResourceNotFoundException("Role", "id", AppConstants.ADMIN_ID));
            user.getRoles().add(role);
            roleRepo.save(role); // Ensure role is managed

            // Lưu user vào DB
            User registeredUser = userRepo.save(user);

            // Map sang DTO để trả về
            UserDTO responseDTO = modelMapper.map(registeredUser, UserDTO.class);
            
            // Set address nếu có
            if (registeredUser.getAddresses() != null && !registeredUser.getAddresses().isEmpty()) {
                responseDTO.setAddress(modelMapper.map(
                        registeredUser.getAddresses().get(0),
                        AddressDTO.class));
            }

            return responseDTO;

        } catch (DataIntegrityViolationException e) {
            throw new APIException("Admin already exists with emailId: " + userDTO.getEmail());
        }
    }

    @Override
    public UserResponse getAllUsers(Integer pageNumber, Integer pageSize, String sortBy, String sortOrder) {
        Sort sortByAndOrder = sortOrder.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageDetails = PageRequest.of(pageNumber, pageSize, sortByAndOrder);
        Page<User> pageUsers = userRepo.findAll(pageDetails);

        List<User> users = pageUsers.getContent();

        List<UserDTO> userDTOs = users.stream()
                .map(user -> modelMapper.map(user, UserDTO.class))
                .collect(Collectors.toList());

        UserResponse userResponse = new UserResponse();
        userResponse.setContent(userDTOs);
        userResponse.setPageNumber(pageUsers.getNumber());
        userResponse.setPageSize(pageUsers.getSize());
        userResponse.setTotalElements(pageUsers.getTotalElements());
        userResponse.setTotalPages(pageUsers.getTotalPages());
        userResponse.setLastPage(pageUsers.isLast());

        return userResponse;
    }

    @Override
    public UserDTO getUserById(long userId) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "userId", userId));

        UserDTO userDTO = modelMapper.map(user, UserDTO.class);

        if (user.getAddresses() != null && !user.getAddresses().isEmpty()) {
            userDTO.setAddress(modelMapper.map(
                    user.getAddresses().stream().findFirst().get(),
                    AddressDTO.class));
        }

        if (user.getCart() != null) {
            CartDTO cart = modelMapper.map(user.getCart(), CartDTO.class);
            List<CartItemDTO> items = user.getCart().getCartItems().stream()
                    .map(item -> modelMapper.map(item, CartItemDTO.class))
                    .collect(Collectors.toList());
            cart.setCartItems(items);
            userDTO.setCart(cart);
        }

        return userDTO;
    }

    @Override
    public UserDTO updateUser(long userId, UserDTO userDTO) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "userId", userId));

        // Cập nhật thông tin user
        user.setFirstName(userDTO.getFirstName());
        user.setLastName(userDTO.getLastName());
        user.setEmail(userDTO.getEmail());
        user.setMobileNumber(userDTO.getMobileNumber());

        // Cập nhật mật khẩu nếu có
        if (userDTO.getPassword() != null && !userDTO.getPassword().isEmpty()) {
            user.setPassword(passwordEncoder.encode(userDTO.getPassword()));
        }

        User updatedUser = userRepo.save(user);
        return modelMapper.map(updatedUser, UserDTO.class);
    }

    @Override
    public String deleteUser(long userId) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "userId", userId));

        userRepo.delete(user);
        return "User with userId: " + userId + " deleted successfully!";
    }
}
