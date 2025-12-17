package com.employeemanagement.service;

import com.employeemanagement.model.BenefitPlan;
import com.employeemanagement.model.BenefitType;
import com.employeemanagement.model.ContributionMode;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class BenefitsService {
    private final StorageService storageService;

    public BenefitsService(StorageService storageService) {
        this.storageService = storageService;
    }

    public List<BenefitPlan> getBenefitPlans(String orgId) {
        return storageService.findBenefitPlansByOrgId(orgId);
    }

    public Optional<BenefitPlan> getBenefitPlan(String id, String orgId) {
        return storageService.findBenefitPlanById(id)
                .filter(p -> p.getOrgId().equals(orgId));
    }

    public BenefitPlan createBenefitPlan(Map<String, Object> data, String orgId) {
        BenefitPlan plan = new BenefitPlan();
        plan.setOrgId(orgId);
        plan.setType(BenefitType.valueOf((String) data.get("type")));
        plan.setName((String) data.get("name"));
        plan.setEmployeeContribution(new BigDecimal(data.get("employeeContribution").toString()));
        plan.setEmployerContribution(new BigDecimal(data.get("employerContribution").toString()));
        plan.setContributionMode(ContributionMode.valueOf((String) data.get("contributionMode")));

        return storageService.saveBenefitPlan(plan);
    }

    public BenefitPlan updateBenefitPlan(String id, Map<String, Object> data, String orgId) {
        BenefitPlan plan = storageService.findBenefitPlanById(id)
                .filter(p -> p.getOrgId().equals(orgId))
                .orElseThrow(() -> new RuntimeException("Benefit plan not found"));

        if (data.containsKey("name")) plan.setName((String) data.get("name"));
        if (data.containsKey("employeeContribution")) {
            plan.setEmployeeContribution(new BigDecimal(data.get("employeeContribution").toString()));
        }
        if (data.containsKey("employerContribution")) {
            plan.setEmployerContribution(new BigDecimal(data.get("employerContribution").toString()));
        }

        return storageService.saveBenefitPlan(plan);
    }

    public void deleteBenefitPlan(String id, String orgId) {
        BenefitPlan plan = storageService.findBenefitPlanById(id)
                .filter(p -> p.getOrgId().equals(orgId))
                .orElseThrow(() -> new RuntimeException("Benefit plan not found"));
        storageService.deleteBenefitPlan(id);
    }
}

