package com.example.demo.users.dto;

import org.jspecify.annotations.NonNull;

import com.example.demo.common.enums.Role;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;

public record SigninUser(
                @NotEmpty String email,
                @NotEmpty String password,
                @NotEmpty Role role) {
}