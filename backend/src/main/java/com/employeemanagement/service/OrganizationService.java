package com.employeemanagement.service;

import com.employeemanagement.model.Organization;
import com.employeemanagement.model.PayCycle;
import com.employeemanagement.model.User;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.Optional;

@Service
public class OrganizationService {
    private final StorageService storageService;

    public OrganizationService(StorageService storageService) {
        this.storageService = storageService;
    }

    public Optional<Organization> getOrganization(String userId) {
        return storageService.findOrganizationByUserId(userId);
    }

    public Organization createOrganization(Map<String, Object> data, String userId) {
        User user = storageService.findUserById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Organization org = new Organization();
        org.setName((String) data.get("name"));
        org.setIndustry((String) data.get("industry"));
        org.setAddress((String) data.get("address"));
        org.setPayCycle(PayCycle.valueOf((String) data.get("payCycle")));
        org.setCurrency((String) data.getOrDefault("currency", "USD"));
        org.setTimezone((String) data.getOrDefault("timezone", "America/New_York"));

        org = storageService.saveOrganization(org);

        // Link user to organization
        user.setOrgId(org.getId());
        storageService.saveUser(user);

        return org;
    }

    public Organization updateOrganization(Map<String, Object> data, String userId) {
        User user = storageService.findUserById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (user.getOrgId() == null) {
            throw new RuntimeException("User has no organization");
        }

        Organization org = storageService.findOrganizationById(user.getOrgId())
                .orElseThrow(() -> new RuntimeException("Organization not found"));

        if (data.containsKey("name")) org.setName((String) data.get("name"));
        if (data.containsKey("industry")) org.setIndustry((String) data.get("industry"));
        if (data.containsKey("address")) org.setAddress((String) data.get("address"));
        if (data.containsKey("payCycle")) org.setPayCycle(PayCycle.valueOf((String) data.get("payCycle")));
        if (data.containsKey("currency")) org.setCurrency((String) data.get("currency"));
        if (data.containsKey("timezone")) org.setTimezone((String) data.get("timezone"));

        return storageService.saveOrganization(org);
    }
}

