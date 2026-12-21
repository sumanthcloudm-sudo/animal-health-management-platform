package com.example.animalhealth.animal;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "animals")
public class Animal {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 100) private String name;
    @Enumerated(EnumType.STRING) @Column(nullable = false) private Species species;
    @Column(length = 100) private String breed;
    private LocalDate dateOfBirth;
    @Column(nullable = false, length = 120) private String ownerName;
    @Column(length = 30) private String ownerPhone;
    @Column(nullable = false, updatable = false) private LocalDateTime createdAt;

    protected Animal() {}
    public Animal(String name, Species species, String breed, LocalDate dateOfBirth, String ownerName, String ownerPhone) {
        this.name = name; this.species = species; this.breed = breed;
        this.dateOfBirth = dateOfBirth; this.ownerName = ownerName; this.ownerPhone = ownerPhone;
    }
    @PrePersist void onCreate() { createdAt = LocalDateTime.now(); }
    public void update(String name, Species species, String breed, LocalDate dateOfBirth, String ownerName, String ownerPhone) {
        this.name = name; this.species = species; this.breed = breed;
        this.dateOfBirth = dateOfBirth; this.ownerName = ownerName; this.ownerPhone = ownerPhone;
    }
    public Long getId() { return id; }
    public String getName() { return name; }
    public Species getSpecies() { return species; }
    public String getBreed() { return breed; }
    public LocalDate getDateOfBirth() { return dateOfBirth; }
    public String getOwnerName() { return ownerName; }
    public String getOwnerPhone() { return ownerPhone; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}