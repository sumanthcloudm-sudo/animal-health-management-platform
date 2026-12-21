package com.example.animalhealth.clinical;

import com.example.animalhealth.animal.Animal;
import com.example.animalhealth.animal.AnimalNotFoundException;
import com.example.animalhealth.animal.AnimalRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class ClinicalRecordService {
    private final ClinicalRecordRepository records;
    private final AnimalRepository animals;

    public ClinicalRecordService(ClinicalRecordRepository records, AnimalRepository animals) {
        this.records = records;
        this.animals = animals;
    }

    @Transactional(readOnly = true)
    public List<ClinicalRecord> findAll(Long animalId) {
        return animalId == null ? records.findAll() : records.findByAnimal_IdOrderByVisitDateDesc(animalId);
    }

    @Transactional(readOnly = true)
    public ClinicalRecord findById(Long id) {
        return records.findById(id).orElseThrow(() -> new ClinicalRecordNotFoundException(id));
    }

    public ClinicalRecord create(ClinicalRecordRequest request) {
        Animal animal = animals.findById(request.animalId())
            .orElseThrow(() -> new AnimalNotFoundException(request.animalId()));
        return records.save(new ClinicalRecord(animal, request.visitDate(), request.reason(),
            request.clinicalNotes(), request.assessment(), request.carePlan(), request.veterinarian()));
    }

    public void delete(Long id) { records.delete(findById(id)); }
}