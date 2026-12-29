package com.example.demo.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestParam;

@RestController
@RequestMapping("/api/test")
public class TestController {
    private final TestService testService;

    TestController(TestService testService) {
        this.testService = testService;
    }

    @PostMapping("/sample")
    public String getMethodName(@RequestBody CreateRequest request) {
        testService.test(request.name());
        return "success";
    }

    @GetMapping("/get")
    public String getMethodName() {
        return "This is from backend server";
    }

}
