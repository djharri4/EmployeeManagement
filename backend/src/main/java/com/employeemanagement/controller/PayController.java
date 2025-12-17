package com.employeemanagement.controller;

import com.employeemanagement.model.PayRecord;
import com.employeemanagement.service.PayService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/pay")
@CrossOrigin(origins = "http://localhost:3000")
public class PayController {
    private final PayService payService;

    public PayController(PayService payService) {
        this.payService = payService;
    }

    @PostMapping("/preview")
    public ResponseEntity<List<Map<String, Object>>> previewPay(
            @RequestBody Map<String, Object> data,
            HttpServletRequest request) {
        String userOrgId = (String) request.getAttribute("orgId");
        String orgId = (String) data.get("orgId");
        if (!orgId.equals(userOrgId)) {
            return ResponseEntity.status(403).build();
        }
        return ResponseEntity.ok(payService.previewPay(data));
    }

    @PostMapping("/mark-paid")
    public ResponseEntity<List<PayRecord>> markPaid(
            @RequestBody Map<String, Object> data,
            HttpServletRequest request) {
        String userOrgId = (String) request.getAttribute("orgId");
        String orgId = (String) data.get("orgId");
        if (!orgId.equals(userOrgId)) {
            return ResponseEntity.status(403).build();
        }
        return ResponseEntity.ok(payService.markPaid(data));
    }

    @GetMapping("/history")
    public ResponseEntity<List<PayRecord>> getPayHistory(
            @RequestParam String orgId,
            @RequestParam(required = false) String employeeId,
            HttpServletRequest request) {
        String userOrgId = (String) request.getAttribute("orgId");
        if (!orgId.equals(userOrgId)) {
            return ResponseEntity.status(403).build();
        }
        return ResponseEntity.ok(payService.getPayHistory(orgId, employeeId));
    }
}

