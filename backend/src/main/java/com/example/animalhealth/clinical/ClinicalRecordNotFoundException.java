package com.example.animalhealth.clinical;

public class ClinicalRecordNotFoundException extends RuntimeException {
    public ClinicalRecordNotFoundException(Long id) {
        super("Clinical record not found with id: " + id);
    }
}