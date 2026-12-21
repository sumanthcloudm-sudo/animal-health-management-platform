package com.example.animalhealth.audit;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name="audit_events", indexes={
 @Index(name="idx_audit_created_at",columnList="createdAt"),
 @Index(name="idx_audit_entity",columnList="entityType,entityId")
})
public class AuditEvent {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false,length=80) private String actor;
 @Column(nullable=false,length=40) private String action;
 @Column(nullable=false,length=60) private String entityType;
 @Column(nullable=false,length=80) private String entityId;
 @Column(length=500) private String details;
 @Column(nullable=false,updatable=false) private Instant createdAt;
 protected AuditEvent(){}
 public AuditEvent(String actor,String action,String entityType,String entityId,String details){
  this.actor=actor;this.action=action;this.entityType=entityType;this.entityId=entityId;this.details=details;
 }
 @PrePersist void onCreate(){createdAt=Instant.now();}
 public Long getId(){return id;} public String getActor(){return actor;}
 public String getAction(){return action;} public String getEntityType(){return entityType;}
 public String getEntityId(){return entityId;} public String getDetails(){return details;}
 public Instant getCreatedAt(){return createdAt;}
}