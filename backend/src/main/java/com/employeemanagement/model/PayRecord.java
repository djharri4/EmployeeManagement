package com.employeemanagement.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PayRecord {
    private String id;
    private String orgId;
    private String employeeId;
    private LocalDate periodStart;
    private LocalDate periodEnd;
    private BigDecimal gross;
    private BigDecimal deductions;
    private BigDecimal employerContributions;
    private BigDecimal net;
    private LocalDateTime createdAt;
}

