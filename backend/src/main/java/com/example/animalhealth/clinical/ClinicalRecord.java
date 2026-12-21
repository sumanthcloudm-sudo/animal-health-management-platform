package com.example.animalhealth.clinical;

import com.example.animalhealth.animal.Animal;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "clinical_records")
public class ClinicalRecord {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "animal_id", nullable = false)
    private Animal animal;

    @Column(nullable = false)
    private LocalDate visitDate;

    @Column(nullable = false, length = 160)
    private String reason;

    @Column(length = 2000)
    private String clinicalNotes;

    @Column(length = 1000)
    private String assessment;

    @Column(length = 1000)
    private String carePlan;

    @Column(nullable = false, length = 120)
    private String veterinarian;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    protected ClinicalRecord() {}

    public ClinicalRecord(Animal animal, LocalDate visitDate, String reason,
                          String clinicalNotes, String assessment, String carePlan,
                          String veterinarian) {
        this.animal = animal;
        this.visitDate = visitDate;
        this.reason = reason;
        this.clinicalNotes = clinicalNotes;
        this.assessment = assessment;
        this.carePlan = carePlan;
        this.veterinarian = veterinarian;
    }

    @PrePersist
    void onCreate() { createdAt = LocalDateTime.now(); }

    public Long getId() { return id; }
    public Long getAnimalId() { return animal.getId(); }
    public String getAnimalName() { return animal.getName(); }
    public LocalDate getVisitDate() { return visitDate; }
    public String getReason() { return reason; }
    public String getClinicalNotes() { return clinicalNotes; }
    public String getAssessment() { return assessment; }
    public String getCarePlan() { return carePlan; }
    public String getVeterinarian() { return veterinarian; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}