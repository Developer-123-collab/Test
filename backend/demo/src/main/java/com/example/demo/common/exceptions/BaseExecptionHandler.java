package com.example.demo.common.exceptions;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class BaseExecptionHandler {

    @ExceptionHandler
    public ResponseEntity<String> customHandler(BaseException baseException) {
        ExceptionResponse exceptionResponse = new ExceptionResponse(baseException.getStatus(), baseException.getMsg());
        return ResponseEntity.status(exceptionResponse.status()).body(exceptionResponse.exc());
    }

    @ExceptionHandler
    public ResponseEntity<String> defaultHandler(RuntimeException runtimeException) {
        ExceptionResponse exceptionResponse = new ExceptionResponse(500, runtimeException.getMessage());
        return ResponseEntity.status(exceptionResponse.status()).body(exceptionResponse.exc());
    }

}
