package com.example.animalhealth.dashboard;

import com.example.animalhealth.animal.AnimalRepository;
import org.springframework.web.bind.annotation.*;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import java.util.Map;

@RestController
@SecurityRequirement(name = "bearerAuth")
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:5173")
public class DashboardController {
    private final AnimalRepository animals;
    public DashboardController(AnimalRepository animals) { this.animals = animals; }
    @GetMapping("/summary")
    public Map<String,Long> summary() {
        long total = animals.count();
        return Map.of("totalAnimals", total, "registeredOwners", animals.findAll().stream().map(a -> a.getOwnerName().toLowerCase()).distinct().count());
    }
}