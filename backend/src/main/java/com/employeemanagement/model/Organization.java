package com.employeemanagement.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Organization {
    private String id;
    private String name;
    private String industry;
    private String address;
    private PayCycle payCycle;
    private String currency;
    private String timezone;
    private LocalDateTime createdAt;
}

