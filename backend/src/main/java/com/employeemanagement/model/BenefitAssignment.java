package com.employeemanagement.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BenefitAssignment {
    private String benefitPlanId;
    private BigDecimal employeeContribution;
    private BigDecimal employerContribution;
}

