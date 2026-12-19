package com.example.demo.controller;

import org.springframework.stereotype.Service;

import com.example.demo.common.exceptions.UserNotFound;

@Service
public class TestService {
    public String test() {
        throw new UserNotFound();
    }
}
