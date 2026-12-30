package com.example.demo.users;

import java.util.Optional;

import org.springframework.boot.env.ConfigTreePropertySource.Option;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<UserEntity, Integer> {

    boolean existsByEmail(String email);

    Optional<UserEntity> getByEmail(String email);

}