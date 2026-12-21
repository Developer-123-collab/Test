package com.example.demo.controller;

import org.springframework.data.jpa.repository.JpaRepository;

public interface TestRepository extends JpaRepository<TestEntity, Integer> {

    boolean existsByName(String name);

}
