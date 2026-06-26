package com.example.e_commerce.exception;

import java.time.LocalDateTime;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExcepetion {

    @ExceptionHandler(ResourcesNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(ResourcesNotFoundException exception) {
        ErrorResponse response = new ErrorResponse(
                exception.getMessage(),
                404,
                LocalDateTime.now());
        return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);

    }
}
