package com.example.demo.common.exceptions;

public class UserNotFound extends BaseException {

    public UserNotFound() {
        super(404, "User not found!!!!!!!!!!!");
    }

}
