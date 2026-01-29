package com.pvviet.example5.service;

import com.pvviet.example5.payloads.UserDTO;
import com.pvviet.example5.payloads.UserResponse;

public interface UserService {
    UserDTO registerUser(UserDTO userDTO);

    UserDTO registerAdmin(UserDTO userDTO);

    UserResponse getAllUsers(Integer pageNumber, Integer pageSize, String sortBy, String sortOrder);

    UserDTO getUserById(long userId);

    UserDTO getUserByEmail(String email);

    UserDTO updateUser(long userId, UserDTO userDTO);

    String deleteUser(long userId);

}