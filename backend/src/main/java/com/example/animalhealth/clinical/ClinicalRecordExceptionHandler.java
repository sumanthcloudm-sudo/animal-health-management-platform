package com.example.animalhealth.clinical;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestControllerAdvice
class ClinicalRecordExceptionHandler {
    @ExceptionHandler(ClinicalRecordNotFoundException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    ErrorResponse handleNotFound(ClinicalRecordNotFoundException ex) {
        return new ErrorResponse(ex.getMessage());
    }

    record ErrorResponse(String message) {}
}