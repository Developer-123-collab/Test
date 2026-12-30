package com.example.demo.users.exceptions;

import com.example.demo.common.exceptions.BaseException;

public class InvalidCredentials extends BaseException {

    public InvalidCredentials() {
        super(404, "Invalid credentials!");
    }

}
