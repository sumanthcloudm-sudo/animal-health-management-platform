package com.example.animalhealth.animal;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public record AnimalRequest(
    @NotBlank @Size(max=100) String name,
    @NotNull Species species,
    @Size(max=100) String breed,
    @PastOrPresent LocalDate dateOfBirth,
    @NotBlank @Size(max=120) String ownerName,
    @Size(max=30) String ownerPhone
) {}