package com.example.demo.controller;

import org.springframework.stereotype.Service;

import com.example.demo.common.exceptions.UserAlreadyExists;
import com.example.demo.common.exceptions.UserNotFound;

@Service
public class TestService {
    private final TestRepository testRepository;

    TestService(TestRepository testRepository) {
        this.testRepository = testRepository;
    }

    public void test(String name) {
        if (testRepository.existsByName(name)) {
            throw new UserAlreadyExists();
        }
        TestEntity testEntity = new TestEntity(name);
        testRepository.save(testEntity);
    }
}
