package com.example.animalhealth.vaccination;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

public record VaccinationRequest(
    @NotNull Long animalId,
    @NotBlank @Size(max = 160) String vaccineName,
    @NotNull LocalDate administeredOn,
    LocalDate nextDueDate,
    @Size(max = 80) String batchNumber,
    @NotBlank @Size(max = 120) String administeredBy
) {}