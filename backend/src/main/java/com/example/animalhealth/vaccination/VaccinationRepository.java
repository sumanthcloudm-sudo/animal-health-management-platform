package com.example.animalhealth.vaccination;

import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface VaccinationRepository extends JpaRepository<Vaccination, Long> {
    List<Vaccination> findByAnimal_IdOrderByAdministeredOnDesc(Long animalId);
    List<Vaccination> findByNextDueDateBetweenOrderByNextDueDateAsc(LocalDate from, LocalDate to);
}