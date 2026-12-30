package com.example.demo.users.exceptions;

import com.example.demo.common.exceptions.BaseException;

public class UserAlreadyExists extends BaseException {

    public UserAlreadyExists() {
        super(404, "User email already exists!");
    }

}
