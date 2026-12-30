package com.example.demo.users;

import com.example.demo.users.exceptions.*;

import java.util.Optional;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.demo.common.enums.Role;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public void signin(String email, String password, Role role) {
        if (userRepository.existsByEmail(email)) {
            throw new UserAlreadyExists();
        }

        UserEntity userEntity = new UserEntity(email, passwordEncoder.encode(password), role);
        userRepository.save(userEntity);
    }

    public void login(String email, String password) {
        Optional<UserEntity> userEntity = userRepository.getByEmail(email);
        if (userEntity.isEmpty()) {
            throw new UserNotFound();
        }

        if (!passwordEncoder.matches(password, userEntity.get().getPassword())) {
            throw new InvalidCredentials();
        }

    }

}
