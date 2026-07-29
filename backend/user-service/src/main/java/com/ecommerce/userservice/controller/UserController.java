package com.ecommerce.userservice.controller;

import com.ecommerce.userservice.dto.LoginRequest;
import com.ecommerce.userservice.dto.LoginResponse;
import com.ecommerce.userservice.entity.User;
import com.ecommerce.userservice.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
@CrossOrigin("*")
public class UserController {

    private final UserService service;

    public UserController(UserService service) {
        this.service = service;
    }

    @GetMapping("/test")
    public String test(){
        return "test working success";
    }

    // Register User
    @PostMapping("/register")
    public User register(@RequestBody User user) {

        return service.createUser(user);
    }

    // Login
    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest request) {

        String token = service.login(
                request.getEmail(),
                request.getPassword()
        );

        return new LoginResponse(token);
    }

    // Get All Users
    @GetMapping
    public List<User> getUsers() {

        return service.getAllUsers();
    }

    // Get User By Id
    @GetMapping("/{id}")
    public User getUser(@PathVariable Long id) {

        return service.getUserById(id);
    }

    // Update User
    @PutMapping("/{id}")
    public User updateUser(@PathVariable Long id,
                           @RequestBody User user) {

        return service.updateUser(id, user);
    }

    // Delete User
    @DeleteMapping("/{id}")
    public String deleteUser(@PathVariable Long id) {

        service.deleteUser(id);

        return "User deleted successfully";
    }
}