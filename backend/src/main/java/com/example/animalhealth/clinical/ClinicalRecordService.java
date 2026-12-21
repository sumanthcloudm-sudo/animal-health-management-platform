package com.example.animalhealth.clinical;

import com.example.animalhealth.animal.Animal;
import com.example.animalhealth.animal.AnimalNotFoundException;
import com.example.animalhealth.animal.AnimalRepository;
import com.example.animalhealth.audit.AuditService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class ClinicalRecordService {
    private final ClinicalRecordRepository records;
    private final AnimalRepository animals;
    private final AuditService audit;

    public ClinicalRecordService(ClinicalRecordRepository records, AnimalRepository animals, AuditService audit) {
        this.records = records; this.animals = animals; this.audit = audit;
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
        ClinicalRecord saved=records.save(new ClinicalRecord(animal, request.visitDate(), request.reason(),
            request.clinicalNotes(), request.assessment(), request.carePlan(), request.veterinarian()));
        audit.record("CREATE","CLINICAL_RECORD",saved.getId(),"Clinical visit recorded");
        return saved;
    }

    public void delete(Long id) {
        ClinicalRecord record=findById(id);
        records.delete(record);
        audit.record("DELETE","CLINICAL_RECORD",id,"Clinical record deleted");
    }
}