package com.example.taskmanager.service;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.taskmanager.config.JwtUtil;
 import com.example.taskmanager.model.UserModel;
import com.example.taskmanager.repository.UserRepository;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private JwtUtil jwt;

    // 1. Naya user register karne ke liye
    public UserModel register(UserModel user) {
        return userRepo.save(user);
    }

    // 2. Saare users ki list dekhne ke liye
    public List<UserModel> getAllUsers() {
        return userRepo.findAll();
    }

    // 3. Login: Email aur password check karke JWT token return karne ke liye
   

    public Map<String, Object> login(String useremail, String password) {
            UserModel user = userRepo.findByEmail(useremail)
            .orElseThrow(() -> new RuntimeException("User not found"));

    if (!password.equals(user.getPassword())) {
        throw new RuntimeException("Wrong password");
    }

    String token = jwt.generateToken(user.getEmail());

    return Map.of(
        "token", token,
        "role", user.getRole()
    );
}
}