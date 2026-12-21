package com.example.animalhealth.vaccination;

import com.example.animalhealth.animal.Animal;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "vaccinations")
public class Vaccination {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "animal_id", nullable = false)
    private Animal animal;

    @Column(nullable = false, length = 160)
    private String vaccineName;

    @Column(nullable = false)
    private LocalDate administeredOn;

    private LocalDate nextDueDate;

    @Column(length = 80)
    private String batchNumber;

    @Column(nullable = false, length = 120)
    private String administeredBy;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    protected Vaccination() {}

    public Vaccination(Animal animal, String vaccineName, LocalDate administeredOn,
                       LocalDate nextDueDate, String batchNumber, String administeredBy) {
        this.animal = animal;
        this.vaccineName = vaccineName;
        this.administeredOn = administeredOn;
        this.nextDueDate = nextDueDate;
        this.batchNumber = batchNumber;
        this.administeredBy = administeredBy;
    }

    @PrePersist
    void onCreate() { createdAt = LocalDateTime.now(); }

    public Long getId() { return id; }
    public Long getAnimalId() { return animal.getId(); }
    public String getAnimalName() { return animal.getName(); }
    public String getVaccineName() { return vaccineName; }
    public LocalDate getAdministeredOn() { return administeredOn; }
    public LocalDate getNextDueDate() { return nextDueDate; }
    public String getBatchNumber() { return batchNumber; }
    public String getAdministeredBy() { return administeredBy; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}