package com.example.demo.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/test")
public class TestController {
    private final TestService testService;

    TestController(TestService testService) {
        this.testService = testService;
    }

    @GetMapping("/sample")
    public String getMethodName() {

        return testService.test();
    }

}
