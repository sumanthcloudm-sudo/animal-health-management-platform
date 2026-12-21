package com.example.animalhealth.animal;

import com.example.animalhealth.audit.AuditService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class AnimalService {
    private final AnimalRepository repository;
    private final AuditService audit;
    public AnimalService(AnimalRepository repository, AuditService audit) {
        this.repository = repository; this.audit = audit;
    }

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
        Animal saved=repository.save(new Animal(request.name(), request.species(), request.breed(), request.dateOfBirth(), request.ownerName(), request.ownerPhone()));
        audit.record("CREATE","ANIMAL",saved.getId(),"Animal record created");
        return saved;
    }
    public Animal update(Long id, AnimalRequest request) {
        Animal animal = findById(id);
        animal.update(request.name(), request.species(), request.breed(), request.dateOfBirth(), request.ownerName(), request.ownerPhone());
        audit.record("UPDATE","ANIMAL",id,"Animal record updated");
        return animal;
    }
    public void delete(Long id) {
        Animal animal=findById(id);
        repository.delete(animal);
        audit.record("DELETE","ANIMAL",id,"Animal record deleted");
    }
}