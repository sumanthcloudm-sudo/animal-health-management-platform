package com.example.animalhealth.audit;

import org.springframework.data.domain.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuditService {
 private final AuditEventRepository repository;
 public AuditService(AuditEventRepository repository){this.repository=repository;}
 @Transactional
 public void record(String action,String entityType,Object entityId,String details){
  Authentication auth=SecurityContextHolder.getContext().getAuthentication();
  String actor=auth==null||!auth.isAuthenticated()||"anonymousUser".equals(auth.getPrincipal())
   ?"system":auth.getName();
  repository.save(new AuditEvent(actor,action,entityType,String.valueOf(entityId),details));
 }
 @Transactional(readOnly=true)
 public Page<AuditEvent> findRecent(Pageable pageable){return repository.findAll(pageable);}
}