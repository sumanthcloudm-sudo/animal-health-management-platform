package com.example.animalhealth.audit;

import org.springframework.data.domain.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;

@RestController
@SecurityRequirement(name = "bearerAuth")
@RequestMapping("/api/audit")
public class AuditController {
 private final AuditService audit;
 public AuditController(AuditService audit){this.audit=audit;}
 @GetMapping
 @PreAuthorize("hasRole('ADMIN')")
 public Page<AuditEvent> recent(@RequestParam(defaultValue="0") int page,
                                @RequestParam(defaultValue="20") int size){
  int safeSize=Math.min(Math.max(size,1),100);
  return audit.findRecent(PageRequest.of(Math.max(page,0),safeSize,Sort.by(Sort.Direction.DESC,"createdAt")));
 }
}