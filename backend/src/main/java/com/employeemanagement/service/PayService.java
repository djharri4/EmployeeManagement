package com.employeemanagement.service;

import com.employeemanagement.model.*;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class PayService {
    private final StorageService storageService;

    public PayService(StorageService storageService) {
        this.storageService = storageService;
    }

    public List<Map<String, Object>> previewPay(Map<String, Object> data) {
        String orgId = (String) data.get("orgId");
        LocalDate periodStart = LocalDate.parse((String) data.get("periodStart"));
        LocalDate periodEnd = LocalDate.parse((String) data.get("periodEnd"));
        @SuppressWarnings("unchecked")
        List<String> employeeIds = (List<String>) data.get("employeeIds");

        List<Employee> employees = storageService.findEmployeesByOrgId(orgId);
        if (employeeIds != null && !employeeIds.isEmpty()) {
            employees = employees.stream()
                    .filter(e -> employeeIds.contains(e.getId()))
                    .collect(Collectors.toList());
        }

        List<BenefitPlan> plans = storageService.findBenefitPlansByOrgId(orgId);
        Organization org = storageService.findOrganizationById(orgId)
                .orElseThrow(() -> new RuntimeException("Organization not found"));

        List<Map<String, Object>> preview = new ArrayList<>();

        for (Employee employee : employees) {
            if (employee.getStatus() != EmployeeStatus.ACTIVE) {
                continue;
            }

            BigDecimal gross = calculateGrossPay(employee, periodStart, periodEnd, org.getPayCycle());
            BigDecimal deductions = calculateDeductions(employee, gross, plans);
            BigDecimal employerContributions = calculateEmployerContributions(employee, gross, plans);
            BigDecimal net = gross.subtract(deductions);

            Map<String, Object> previewItem = new HashMap<>();
            previewItem.put("employeeId", employee.getId());
            previewItem.put("employeeName", employee.getFirstName() + " " + employee.getLastName());
            previewItem.put("periodStart", periodStart.toString());
            previewItem.put("periodEnd", periodEnd.toString());
            previewItem.put("gross", gross);
            previewItem.put("deductions", deductions);
            previewItem.put("employerContributions", employerContributions);
            previewItem.put("net", net);

            preview.add(previewItem);
        }

        return preview;
    }

    public List<PayRecord> markPaid(Map<String, Object> data) {
        List<Map<String, Object>> preview = previewPay(data);
        List<PayRecord> records = new ArrayList<>();

        for (Map<String, Object> item : preview) {
            PayRecord record = new PayRecord();
            record.setOrgId((String) data.get("orgId"));
            record.setEmployeeId((String) item.get("employeeId"));
            record.setPeriodStart(LocalDate.parse((String) item.get("periodStart")));
            record.setPeriodEnd(LocalDate.parse((String) item.get("periodEnd")));
            record.setGross((BigDecimal) item.get("gross"));
            record.setDeductions((BigDecimal) item.get("deductions"));
            record.setEmployerContributions((BigDecimal) item.get("employerContributions"));
            record.setNet((BigDecimal) item.get("net"));

            records.add(storageService.savePayRecord(record));
        }

        return records;
    }

    public List<PayRecord> getPayHistory(String orgId, String employeeId) {
        return storageService.findPayRecordsByOrgId(orgId, employeeId);
    }

    private BigDecimal calculateGrossPay(Employee employee, LocalDate start, LocalDate end, PayCycle defaultCycle) {
        PayCycle cycle = employee.getPayCycleOverride() != null ? employee.getPayCycleOverride() : defaultCycle;

        if (employee.getPayType() == PayType.SALARY && employee.getAnnualSalary() != null) {
            return calculateSalaryPay(employee.getAnnualSalary(), cycle);
        } else if (employee.getPayType() == PayType.HOURLY && employee.getHourlyRate() != null) {
            // For hourly, assume 40 hours per week for the period
            long days = java.time.temporal.ChronoUnit.DAYS.between(start, end) + 1;
            long weeks = days / 7;
            BigDecimal hours = BigDecimal.valueOf(weeks * 40);
            return employee.getHourlyRate().multiply(hours);
        }

        return BigDecimal.ZERO;
    }

    private BigDecimal calculateSalaryPay(BigDecimal annualSalary, PayCycle cycle) {
        switch (cycle) {
            case WEEKLY:
                return annualSalary.divide(BigDecimal.valueOf(52), 2, RoundingMode.HALF_UP);
            case BIWEEKLY:
                return annualSalary.divide(BigDecimal.valueOf(26), 2, RoundingMode.HALF_UP);
            case SEMI_MONTHLY:
                return annualSalary.divide(BigDecimal.valueOf(24), 2, RoundingMode.HALF_UP);
            case MONTHLY:
                return annualSalary.divide(BigDecimal.valueOf(12), 2, RoundingMode.HALF_UP);
            default:
                return BigDecimal.ZERO;
        }
    }

    private BigDecimal calculateDeductions(Employee employee, BigDecimal gross, List<BenefitPlan> plans) {
        BigDecimal total = BigDecimal.ZERO;
        for (BenefitAssignment assignment : employee.getBenefitsAssignments()) {
            BenefitPlan plan = plans.stream()
                    .filter(p -> p.getId().equals(assignment.getBenefitPlanId()))
                    .findFirst()
                    .orElse(null);

            if (plan != null) {
                BigDecimal contribution = assignment.getEmployeeContribution();
                if (plan.getContributionMode() == ContributionMode.PERCENTAGE) {
                    contribution = gross.multiply(contribution).divide(BigDecimal.valueOf(100), 2, RoundingMode.HALF_UP);
                }
                total = total.add(contribution);
            }
        }
        return total;
    }

    private BigDecimal calculateEmployerContributions(Employee employee, BigDecimal gross, List<BenefitPlan> plans) {
        BigDecimal total = BigDecimal.ZERO;
        for (BenefitAssignment assignment : employee.getBenefitsAssignments()) {
            BenefitPlan plan = plans.stream()
                    .filter(p -> p.getId().equals(assignment.getBenefitPlanId()))
                    .findFirst()
                    .orElse(null);

            if (plan != null) {
                BigDecimal contribution = assignment.getEmployerContribution();
                if (plan.getContributionMode() == ContributionMode.PERCENTAGE) {
                    contribution = gross.multiply(contribution).divide(BigDecimal.valueOf(100), 2, RoundingMode.HALF_UP);
                }
                total = total.add(contribution);
            }
        }
        return total;
    }
}

