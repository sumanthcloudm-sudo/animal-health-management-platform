package com.example.animalhealth.clinical;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import java.util.List;

@RestController
@SecurityRequirement(name = "bearerAuth")
@RequestMapping("/api/clinical-records")
@CrossOrigin(origins = "http://localhost:5173")
public class ClinicalRecordController {
    private final ClinicalRecordService service;

    public ClinicalRecordController(ClinicalRecordService service) { this.service = service; }

    @GetMapping
    public List<ClinicalRecord> list(@RequestParam(required = false) Long animalId) {
        return service.findAll(animalId);
    }

    @GetMapping("/{id}")
    public ClinicalRecord get(@PathVariable Long id) { return service.findById(id); }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','VETERINARIAN')")
    @ResponseStatus(HttpStatus.CREATED)
    public ClinicalRecord create(@Valid @RequestBody ClinicalRecordRequest request) {
        return service.create(request);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { service.delete(id); }
}