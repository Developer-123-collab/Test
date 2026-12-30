package com.example.demo.users.exceptions;

import com.example.demo.common.exceptions.BaseException;

public class UserNotFound extends BaseException {

    public UserNotFound() {
        super(404, "User not found!");
    }

}
