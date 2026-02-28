package com.example.cs.controller;

import com.example.cs.service.AnalyticsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    // Summary cards — total, pending, inProgress, resolved, rejected
    @GetMapping("/summary")
    @PreAuthorize("hasRole('WARDEN')")
    public ResponseEntity<Map<String, Long>> getOverallSummary() {
        return ResponseEntity.ok(analyticsService.getOverallSummary());
    }

    // For pie/bar chart — complaints by status
    @GetMapping("/by-status")
    @PreAuthorize("hasRole('WARDEN')")
    public ResponseEntity<Map<String, Long>> getByStatus() {
        return ResponseEntity.ok(analyticsService.getStatusSummary());
    }

    // For pie/bar chart — complaints by category
    @GetMapping("/by-category")
    @PreAuthorize("hasRole('WARDEN')")
    public ResponseEntity<Map<String, Long>> getByCategory() {
        return ResponseEntity.ok(analyticsService.getCategorySummary());
    }
}