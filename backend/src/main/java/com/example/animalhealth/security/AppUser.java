package com.example.animalhealth.security;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name="app_users", uniqueConstraints=@UniqueConstraint(columnNames="username"))
public class AppUser {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false,unique=true,length=80) private String username;
 @Column(nullable=false,length=100) private String passwordHash;
 @Column(nullable=false,length=30) private String role;
 @Column(nullable=false) private boolean enabled=true;
 @Column(nullable=false,updatable=false) private Instant createdAt;
 protected AppUser(){}
 public AppUser(String username,String passwordHash,String role){this.username=username;this.passwordHash=passwordHash;this.role=role;}
 @PrePersist void onCreate(){createdAt=Instant.now();}
 public Long getId(){return id;} public String getUsername(){return username;}
 public String getPasswordHash(){return passwordHash;} public String getRole(){return role;}
 public boolean isEnabled(){return enabled;}
}