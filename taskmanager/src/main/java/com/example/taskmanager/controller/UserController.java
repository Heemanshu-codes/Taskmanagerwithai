package com.example.taskmanager.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.taskmanager.model.UserModel;
import com.example.taskmanager.service.UserService;
@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserService userService;


    @PostMapping("/register")
    public UserModel register(@RequestBody UserModel user) {
        return userService.register(user);
    }

   
    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody UserModel loginRequest) {
    return userService.login(loginRequest.getEmail(), loginRequest.getPassword());
   }

    @GetMapping("alluser")
    public List<UserModel> getAllUsers() {
        return userService.getAllUsers();
    }
}