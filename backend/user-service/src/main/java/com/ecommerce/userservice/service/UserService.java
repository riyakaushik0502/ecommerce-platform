package com.ecommerce.userservice.service;

import com.ecommerce.userservice.entity.User;
import com.ecommerce.userservice.repository.UserRepository;
import com.ecommerce.userservice.security.JwtUtil;
import org.springframework.stereotype.Service;
import com.ecommerce.userservice.dto.LoginResponse;

import java.util.List;

@Service
public class UserService {

    private final UserRepository repository;
    private final JwtUtil jwtUtil;

    public UserService(UserRepository repository,
                       JwtUtil jwtUtil) {
        this.repository = repository;
        this.jwtUtil = jwtUtil;
    }

    // Register User
    public User createUser(User user) {

        if (repository.findByEmail(user.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        return repository.save(user);
    }

    // Login
// Login
    public LoginResponse login(String email, String password) {

        User user = repository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!user.getPassword().equals(password)) {
            throw new RuntimeException("Invalid Password");
        }

        String token = jwtUtil.generateToken(user.getEmail());

        return new LoginResponse(
                token,
                user.getId(),
                user.getFirstName(),
                user.getEmail(),
                user.getRole()
        );
    }
    // Get All Users
    public List<User> getAllUsers() {
        return repository.findAll();
    }

    // Get User By Id
    public User getUserById(Long id) {

        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));
    }

    // Update User
    public User updateUser(Long id, User updatedUser) {

        User existingUser = getUserById(id);

        existingUser.setFirstName(updatedUser.getFirstName());
        existingUser.setLastName(updatedUser.getLastName());
        existingUser.setEmail(updatedUser.getEmail());
        existingUser.setPassword(updatedUser.getPassword());
        existingUser.setPhone(updatedUser.getPhone());
        existingUser.setGender(updatedUser.getGender());
        existingUser.setRole(updatedUser.getRole());
        existingUser.setActive(updatedUser.isActive());

        return repository.save(existingUser);
    }

    // Delete User
    public void deleteUser(Long id) {

        User user = getUserById(id);

        repository.delete(user);
    }
}