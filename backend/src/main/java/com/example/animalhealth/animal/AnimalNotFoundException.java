package com.example.animalhealth.animal;

public class AnimalNotFoundException extends RuntimeException {
    public AnimalNotFoundException(Long id) { super("Animal not found: " + id); }
}