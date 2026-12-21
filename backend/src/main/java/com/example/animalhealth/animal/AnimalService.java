package com.example.animalhealth.animal;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class AnimalService {
    private final AnimalRepository repository;
    public AnimalService(AnimalRepository repository) { this.repository = repository; }

    @Transactional(readOnly=true)
    public List<Animal> findAll(String q, Species species) {
        if (species != null) return repository.findBySpecies(species);
        if (q != null && !q.isBlank()) return repository.findByNameContainingIgnoreCaseOrOwnerNameContainingIgnoreCase(q.trim(), q.trim());
        return repository.findAll();
    }
    @Transactional(readOnly=true)
    public Animal findById(Long id) {
        return repository.findById(id).orElseThrow(() -> new AnimalNotFoundException(id));
    }
    public Animal create(AnimalRequest request) {
        return repository.save(new Animal(request.name(), request.species(), request.breed(), request.dateOfBirth(), request.ownerName(), request.ownerPhone()));
    }
    public Animal update(Long id, AnimalRequest request) {
        Animal animal = findById(id);
        animal.update(request.name(), request.species(), request.breed(), request.dateOfBirth(), request.ownerName(), request.ownerPhone());
        return animal;
    }
    public void delete(Long id) { repository.delete(findById(id)); }
}