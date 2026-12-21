package com.example.animalhealth.clinical;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ClinicalRecordRepository extends JpaRepository<ClinicalRecord, Long> {
    List<ClinicalRecord> findByAnimal_IdOrderByVisitDateDesc(Long animalId);
}