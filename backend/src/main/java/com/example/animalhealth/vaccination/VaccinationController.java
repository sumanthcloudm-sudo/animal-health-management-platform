package com.example.animalhealth.vaccination;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import java.util.List;

@RestController
@SecurityRequirement(name = "bearerAuth")
@RequestMapping("/api/vaccinations")
@CrossOrigin(origins = "http://localhost:5173")
public class VaccinationController {
    private final VaccinationService service;

    public VaccinationController(VaccinationService service) { this.service = service; }

    @GetMapping
    public List<Vaccination> list(@RequestParam(required = false) Long animalId,
                                  @RequestParam(defaultValue = "false") boolean upcoming) {
        return service.findAll(animalId, upcoming);
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','VETERINARIAN')")
    @ResponseStatus(HttpStatus.CREATED)
    public Vaccination create(@Valid @RequestBody VaccinationRequest request) {
        return service.create(request);
    }
}