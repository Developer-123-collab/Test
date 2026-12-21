package com.example.demo.common.exceptions;

public class UserAlreadyExists extends BaseException {

    public UserAlreadyExists() {
        super(409, "User already exists!!!!!!!!!");
    }

}
