package com.employeemanagement.controller;

import com.employeemanagement.model.Employee;
import com.employeemanagement.service.EmployeeService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "http://localhost:3000")
public class EmployeeController {
    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    @GetMapping
    public ResponseEntity<List<Employee>> getEmployees(
            @RequestParam String orgId,
            HttpServletRequest request) {
        String userOrgId = (String) request.getAttribute("orgId");
        if (!orgId.equals(userOrgId)) {
            return ResponseEntity.status(403).build();
        }
        return ResponseEntity.ok(employeeService.getEmployees(orgId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Employee> getEmployee(@PathVariable String id, HttpServletRequest request) {
        String userOrgId = (String) request.getAttribute("orgId");
        return employeeService.getEmployee(id, userOrgId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Employee> createEmployee(
            @RequestBody Map<String, Object> data,
            HttpServletRequest request) {
        String userOrgId = (String) request.getAttribute("orgId");
        Employee employee = employeeService.createEmployee(data, userOrgId);
        return ResponseEntity.ok(employee);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Employee> updateEmployee(
            @PathVariable String id,
            @RequestBody Map<String, Object> data,
            HttpServletRequest request) {
        String userOrgId = (String) request.getAttribute("orgId");
        Employee employee = employeeService.updateEmployee(id, data, userOrgId);
        return ResponseEntity.ok(employee);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEmployee(@PathVariable String id, HttpServletRequest request) {
        String userOrgId = (String) request.getAttribute("orgId");
        employeeService.deleteEmployee(id, userOrgId);
        return ResponseEntity.noContent().build();
    }
}

