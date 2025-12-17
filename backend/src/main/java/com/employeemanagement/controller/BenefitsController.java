package com.employeemanagement.controller;

import com.employeemanagement.model.BenefitPlan;
import com.employeemanagement.service.BenefitsService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/benefits")
@CrossOrigin(origins = "http://localhost:3000")
public class BenefitsController {
    private final BenefitsService benefitsService;

    public BenefitsController(BenefitsService benefitsService) {
        this.benefitsService = benefitsService;
    }

    @GetMapping
    public ResponseEntity<List<BenefitPlan>> getBenefitPlans(
            @RequestParam String orgId,
            HttpServletRequest request) {
        String userOrgId = (String) request.getAttribute("orgId");
        if (!orgId.equals(userOrgId)) {
            return ResponseEntity.status(403).build();
        }
        return ResponseEntity.ok(benefitsService.getBenefitPlans(orgId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<BenefitPlan> getBenefitPlan(@PathVariable String id, HttpServletRequest request) {
        String userOrgId = (String) request.getAttribute("orgId");
        return benefitsService.getBenefitPlan(id, userOrgId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<BenefitPlan> createBenefitPlan(
            @RequestBody Map<String, Object> data,
            HttpServletRequest request) {
        String userOrgId = (String) request.getAttribute("orgId");
        BenefitPlan plan = benefitsService.createBenefitPlan(data, userOrgId);
        return ResponseEntity.ok(plan);
    }

    @PutMapping("/{id}")
    public ResponseEntity<BenefitPlan> updateBenefitPlan(
            @PathVariable String id,
            @RequestBody Map<String, Object> data,
            HttpServletRequest request) {
        String userOrgId = (String) request.getAttribute("orgId");
        BenefitPlan plan = benefitsService.updateBenefitPlan(id, data, userOrgId);
        return ResponseEntity.ok(plan);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBenefitPlan(@PathVariable String id, HttpServletRequest request) {
        String userOrgId = (String) request.getAttribute("orgId");
        benefitsService.deleteBenefitPlan(id, userOrgId);
        return ResponseEntity.noContent().build();
    }
}

