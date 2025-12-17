package com.employeemanagement.controller;

import com.employeemanagement.model.Organization;
import com.employeemanagement.service.OrganizationService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/org")
@CrossOrigin(origins = "http://localhost:3000")
public class OrganizationController {
    private final OrganizationService organizationService;

    public OrganizationController(OrganizationService organizationService) {
        this.organizationService = organizationService;
    }

    @GetMapping
    public ResponseEntity<Organization> getOrganization(HttpServletRequest request) {
        String userId = (String) request.getAttribute("userId");
        return organizationService.getOrganization(userId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Organization> createOrganization(
            @RequestBody Map<String, Object> data,
            HttpServletRequest request) {
        String userId = (String) request.getAttribute("userId");
        Organization org = organizationService.createOrganization(data, userId);
        return ResponseEntity.ok(org);
    }

    @PutMapping
    public ResponseEntity<Organization> updateOrganization(
            @RequestBody Map<String, Object> data,
            HttpServletRequest request) {
        String userId = (String) request.getAttribute("userId");
        Organization org = organizationService.updateOrganization(data, userId);
        return ResponseEntity.ok(org);
    }
}

