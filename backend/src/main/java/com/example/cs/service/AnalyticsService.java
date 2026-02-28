package com.example.cs.service;

import com.example.cs.model.Complaint;
import com.example.cs.repository.ComplaintRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AnalyticsService {

    private final ComplaintRepository complaintRepository;

    // Total counts by status
    public Map<String, Long> getStatusSummary() {
        List<Complaint> all = complaintRepository.findAll();
        return all.stream()
                .collect(Collectors.groupingBy(
                        c -> c.getStatus().name(),
                        Collectors.counting()
                ));
    }

    // Total counts by category
    public Map<String, Long> getCategorySummary() {
        List<Complaint> all = complaintRepository.findAll();
        return all.stream()
                .collect(Collectors.groupingBy(
                        c -> c.getCategory().name(),
                        Collectors.counting()
                ));
    }

    // Overall summary card data for warden dashboard
    public Map<String, Long> getOverallSummary() {
        List<Complaint> all = complaintRepository.findAll();
        Map<String, Long> summary = new LinkedHashMap<>();
        summary.put("total", (long) all.size());
        summary.put("pending", all.stream()
                .filter(c -> c.getStatus() == Complaint.Status.PENDING).count());
        summary.put("inProgress", all.stream()
                .filter(c -> c.getStatus() == Complaint.Status.IN_PROGRESS).count());
        summary.put("resolved", all.stream()
                .filter(c -> c.getStatus() == Complaint.Status.RESOLVED).count());
        summary.put("rejected", all.stream()
                .filter(c -> c.getStatus() == Complaint.Status.REJECTED).count());
        return summary;
    }
}