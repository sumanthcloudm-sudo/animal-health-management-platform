package com.example.animalhealth.animal;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import java.util.List;

@RestController
@SecurityRequirement(name = "bearerAuth")
@RequestMapping("/api/animals")
@CrossOrigin(origins = "http://localhost:5173")
public class AnimalController {
    private final AnimalService service;
    public AnimalController(AnimalService service) { this.service = service; }

    @GetMapping public List<Animal> list(@RequestParam(required=false) String q,
                                         @RequestParam(required=false) Species species) {
        return service.findAll(q, species);
    }
    @GetMapping("/{id}") public Animal get(@PathVariable Long id) { return service.findById(id); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public Animal create(@Valid @RequestBody AnimalRequest request) { return service.create(request); }
    @PutMapping("/{id}") public Animal update(@PathVariable Long id, @Valid @RequestBody AnimalRequest request) {
        return service.update(id, request);
    }
    @DeleteMapping("/{id}") @PreAuthorize("hasRole('ADMIN')") @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { service.delete(id); }
}