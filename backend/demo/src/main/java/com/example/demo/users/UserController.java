package com.example.demo.users;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.users.dto.SigninUser;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
@RequestMapping("/users")
@Tag(name = "User API", description = "User management APIs")
public class UserController {

    private final UserService userService;

    UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/signin")
    @Operation(summary = "Create user", description = "Create new user using email and password")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "success"),
            @ApiResponse(responseCode = "404", description = "User email already exists"),
            @ApiResponse(responseCode = "500", description = "Internal server error")
    })
    public String signin(@RequestBody(required = true) SigninUser entity) throws RuntimeException {
        userService.signin(entity.email(), entity.password(), entity.role());
        return "success";
    }

    @PostMapping("/login")
    public String login(@RequestBody String entity) {

        return entity;
    }

    @PostMapping("/update_password")
    public String updatePassword(@RequestBody String entity) {

        return entity;
    }

    @DeleteMapping("/delete_user")
    public String deleteUser() {

        return "success";
    }

}
