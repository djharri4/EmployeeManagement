package com.employeemanagement.service;

import com.employeemanagement.model.*;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

@Service
public class StorageService {
    // In-memory storage
    private final Map<String, User> users = new ConcurrentHashMap<>();
    private final Map<String, Organization> organizations = new ConcurrentHashMap<>();
    private final Map<String, Employee> employees = new ConcurrentHashMap<>();
    private final Map<String, BenefitPlan> benefitPlans = new ConcurrentHashMap<>();
    private final Map<String, PayRecord> payRecords = new ConcurrentHashMap<>();

    // Initialize with a default admin user for testing
    public StorageService() {
        // Default admin user: admin@test.com / password123
        User admin = new User();
        admin.setId(UUID.randomUUID().toString());
        admin.setEmail("admin@test.com");
        admin.setPassword("$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iwy8pL5O"); // password123
        admin.setName("Admin User");
        admin.setRole(Role.ORG_ADMIN);
        admin.setCreatedAt(LocalDateTime.now());
        users.put(admin.getId(), admin);
    }

    // User operations
    public User saveUser(User user) {
        if (user.getId() == null) {
            user.setId(UUID.randomUUID().toString());
            user.setCreatedAt(LocalDateTime.now());
        }
        users.put(user.getId(), user);
        return user;
    }

    public Optional<User> findUserByEmail(String email) {
        return users.values().stream()
                .filter(u -> u.getEmail().equalsIgnoreCase(email))
                .findFirst();
    }

    public Optional<User> findUserById(String id) {
        return Optional.ofNullable(users.get(id));
    }

    // Organization operations
    public Organization saveOrganization(Organization org) {
        if (org.getId() == null) {
            org.setId(UUID.randomUUID().toString());
            org.setCreatedAt(LocalDateTime.now());
        }
        organizations.put(org.getId(), org);
        return org;
    }

    public Optional<Organization> findOrganizationById(String id) {
        return Optional.ofNullable(organizations.get(id));
    }

    public Optional<Organization> findOrganizationByUserId(String userId) {
        User user = users.get(userId);
        if (user != null && user.getOrgId() != null) {
            return findOrganizationById(user.getOrgId());
        }
        return Optional.empty();
    }

    // Employee operations
    public Employee saveEmployee(Employee employee) {
        if (employee.getId() == null) {
            employee.setId(UUID.randomUUID().toString());
        }
        employees.put(employee.getId(), employee);
        return employee;
    }

    public Optional<Employee> findEmployeeById(String id) {
        return Optional.ofNullable(employees.get(id));
    }

    public List<Employee> findEmployeesByOrgId(String orgId) {
        return employees.values().stream()
                .filter(e -> e.getOrgId().equals(orgId))
                .collect(Collectors.toList());
    }

    public void deleteEmployee(String id) {
        employees.remove(id);
    }

    // Benefit Plan operations
    public BenefitPlan saveBenefitPlan(BenefitPlan plan) {
        if (plan.getId() == null) {
            plan.setId(UUID.randomUUID().toString());
            plan.setCreatedAt(LocalDateTime.now());
        }
        benefitPlans.put(plan.getId(), plan);
        return plan;
    }

    public Optional<BenefitPlan> findBenefitPlanById(String id) {
        return Optional.ofNullable(benefitPlans.get(id));
    }

    public List<BenefitPlan> findBenefitPlansByOrgId(String orgId) {
        return benefitPlans.values().stream()
                .filter(p -> p.getOrgId().equals(orgId))
                .collect(Collectors.toList());
    }

    public void deleteBenefitPlan(String id) {
        benefitPlans.remove(id);
    }

    // Pay Record operations
    public PayRecord savePayRecord(PayRecord record) {
        if (record.getId() == null) {
            record.setId(UUID.randomUUID().toString());
            record.setCreatedAt(LocalDateTime.now());
        }
        payRecords.put(record.getId(), record);
        return record;
    }

    public List<PayRecord> findPayRecordsByOrgId(String orgId, String employeeId) {
        return payRecords.values().stream()
                .filter(r -> r.getOrgId().equals(orgId) &&
                        (employeeId == null || r.getEmployeeId().equals(employeeId)))
                .sorted(Comparator.comparing(PayRecord::getCreatedAt).reversed())
                .collect(Collectors.toList());
    }
}

