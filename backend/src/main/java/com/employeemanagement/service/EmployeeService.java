package com.employeemanagement.service;

import com.employeemanagement.model.*;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class EmployeeService {
    private final StorageService storageService;

    public EmployeeService(StorageService storageService) {
        this.storageService = storageService;
    }

    public List<Employee> getEmployees(String orgId) {
        return storageService.findEmployeesByOrgId(orgId);
    }

    public Optional<Employee> getEmployee(String id, String orgId) {
        return storageService.findEmployeeById(id)
                .filter(e -> e.getOrgId().equals(orgId));
    }

    public Employee createEmployee(Map<String, Object> data, String orgId) {
        Employee employee = new Employee();
        employee.setOrgId(orgId);
        employee.setFirstName((String) data.get("firstName"));
        employee.setLastName((String) data.get("lastName"));
        employee.setEmail((String) data.get("email"));
        employee.setPhone((String) data.get("phone"));
        employee.setTitle((String) data.get("title"));
        employee.setDepartment((String) data.get("department"));
        employee.setManager((String) data.get("manager"));
        employee.setStartDate(LocalDate.parse((String) data.get("startDate")));
        employee.setStatus(EmployeeStatus.ACTIVE);
        employee.setPayType(PayType.valueOf((String) data.get("payType")));

        if (data.get("annualSalary") != null) {
            employee.setAnnualSalary(new BigDecimal(data.get("annualSalary").toString()));
        }
        if (data.get("hourlyRate") != null) {
            employee.setHourlyRate(new BigDecimal(data.get("hourlyRate").toString()));
        }
        if (data.get("payCycleOverride") != null) {
            employee.setPayCycleOverride(PayCycle.valueOf((String) data.get("payCycleOverride")));
        }

        return storageService.saveEmployee(employee);
    }

    public Employee updateEmployee(String id, Map<String, Object> data, String orgId) {
        Employee employee = storageService.findEmployeeById(id)
                .filter(e -> e.getOrgId().equals(orgId))
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        if (data.containsKey("firstName")) employee.setFirstName((String) data.get("firstName"));
        if (data.containsKey("lastName")) employee.setLastName((String) data.get("lastName"));
        if (data.containsKey("email")) employee.setEmail((String) data.get("email"));
        if (data.containsKey("phone")) employee.setPhone((String) data.get("phone"));
        if (data.containsKey("title")) employee.setTitle((String) data.get("title"));
        if (data.containsKey("department")) employee.setDepartment((String) data.get("department"));
        if (data.containsKey("manager")) employee.setManager((String) data.get("manager"));
        if (data.containsKey("status")) employee.setStatus(EmployeeStatus.valueOf((String) data.get("status")));
        if (data.containsKey("annualSalary")) {
            employee.setAnnualSalary(new BigDecimal(data.get("annualSalary").toString()));
        }
        if (data.containsKey("hourlyRate")) {
            employee.setHourlyRate(new BigDecimal(data.get("hourlyRate").toString()));
        }

        return storageService.saveEmployee(employee);
    }

    public void deleteEmployee(String id, String orgId) {
        Employee employee = storageService.findEmployeeById(id)
                .filter(e -> e.getOrgId().equals(orgId))
                .orElseThrow(() -> new RuntimeException("Employee not found"));
        storageService.deleteEmployee(id);
    }
}

