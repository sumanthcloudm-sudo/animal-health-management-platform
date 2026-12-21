package com.example.animalhealth.vaccination;

import com.example.animalhealth.animal.Animal;
import com.example.animalhealth.animal.AnimalNotFoundException;
import com.example.animalhealth.animal.AnimalRepository;
import com.example.animalhealth.audit.AuditService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.List;

@Service
@Transactional
public class VaccinationService {
    private final VaccinationRepository vaccinations;
    private final AnimalRepository animals;
    private final AuditService audit;

    public VaccinationService(VaccinationRepository vaccinations, AnimalRepository animals, AuditService audit) {
        this.vaccinations = vaccinations; this.animals = animals; this.audit = audit;
    }

    @Transactional(readOnly = true)
    public List<Vaccination> findAll(Long animalId, boolean upcoming) {
        if (upcoming) {
            LocalDate today = LocalDate.now();
            return vaccinations.findByNextDueDateBetweenOrderByNextDueDateAsc(today, today.plusDays(90));
        }
        return animalId == null ? vaccinations.findAll()
            : vaccinations.findByAnimal_IdOrderByAdministeredOnDesc(animalId);
    }

    public Vaccination create(VaccinationRequest request) {
        if (request.nextDueDate() != null && request.nextDueDate().isBefore(request.administeredOn())) {
            throw new IllegalArgumentException("Next due date cannot be before the administration date");
        }
        Animal animal = animals.findById(request.animalId())
            .orElseThrow(() -> new AnimalNotFoundException(request.animalId()));
        Vaccination saved=vaccinations.save(new Vaccination(animal, request.vaccineName(), request.administeredOn(),
            request.nextDueDate(), request.batchNumber(), request.administeredBy()));
        audit.record("CREATE","VACCINATION",saved.getId(),"Vaccination recorded");
        return saved;
    }
}