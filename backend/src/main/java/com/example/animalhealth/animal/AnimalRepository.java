package com.example.animalhealth.animal;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AnimalRepository extends JpaRepository<Animal, Long> {
    List<Animal> findByNameContainingIgnoreCaseOrOwnerNameContainingIgnoreCase(String name, String ownerName);
    List<Animal> findBySpecies(Species species);
}