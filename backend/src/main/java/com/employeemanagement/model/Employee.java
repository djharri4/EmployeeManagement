package com.employeemanagement.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Employee {
    private String id;
    private String orgId;
    private String firstName;
    private String lastName;
    private String email;
    private String phone;
    private String title;
    private String department;
    private String manager;
    private LocalDate startDate;
    private EmployeeStatus status;
    private PayType payType;
    private BigDecimal annualSalary;
    private BigDecimal hourlyRate;
    private PayCycle payCycleOverride;
    private List<BenefitAssignment> benefitsAssignments = new ArrayList<>();
}

