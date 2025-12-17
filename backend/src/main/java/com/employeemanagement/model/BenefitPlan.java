package com.employeemanagement.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BenefitPlan {
    private String id;
    private String orgId;
    private BenefitType type;
    private String name;
    private BigDecimal employeeContribution;
    private BigDecimal employerContribution;
    private ContributionMode contributionMode;
    private LocalDateTime createdAt;
}

