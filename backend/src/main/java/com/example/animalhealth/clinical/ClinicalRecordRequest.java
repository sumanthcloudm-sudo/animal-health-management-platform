package com.example.animalhealth.clinical;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

public record ClinicalRecordRequest(
    @NotNull Long animalId,
    @NotNull LocalDate visitDate,
    @NotBlank @Size(max = 160) String reason,
    @Size(max = 2000) String clinicalNotes,
    @Size(max = 1000) String assessment,
    @Size(max = 1000) String carePlan,
    @NotBlank @Size(max = 120) String veterinarian
) {}