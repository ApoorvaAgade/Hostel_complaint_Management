package com.example.cs.controller;

import com.example.cs.dto.ComplaintRequest;
import com.example.cs.dto.StatusUpdateRequest;
import com.example.cs.model.Complaint;
import com.example.cs.model.ComplaintHistory;
import com.example.cs.service.ComplaintService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/complaints")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ComplaintController {

    private final ComplaintService complaintService;

    // Student - raise complaint
    @PostMapping
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<Complaint> raiseComplaint(@Valid @RequestBody ComplaintRequest request) {
        return ResponseEntity.status(201).body(complaintService.raiseComplaint(request));
    }

    // Student - view own complaints
    @GetMapping("/my")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<List<Complaint>> getMyComplaints() {
        return ResponseEntity.ok(complaintService.getMyComplaints());
    }

    // Student + Warden - view single complaint
    @GetMapping("/{id}")
    public ResponseEntity<Complaint> getComplaintById(@PathVariable Long id) {
        return ResponseEntity.ok(complaintService.getComplaintById(id));
    }

    // Student + Warden - view complaint history
    @GetMapping("/{id}/history")
    public ResponseEntity<List<ComplaintHistory>> getHistory(@PathVariable Long id) {
        return ResponseEntity.ok(complaintService.getComplaintHistory(id));
    }

    // Warden - view all complaints
    @GetMapping
    @PreAuthorize("hasRole('WARDEN')")
    public ResponseEntity<List<Complaint>> getAllComplaints() {
        return ResponseEntity.ok(complaintService.getAllComplaints());
    }

    // Warden - update status
    @PatchMapping("/{id}/status")
    @PreAuthorize("hasRole('WARDEN')")
    public ResponseEntity<Complaint> updateStatus(@PathVariable Long id,
                                                   @Valid @RequestBody StatusUpdateRequest request) {
        return ResponseEntity.ok(complaintService.updateStatus(id, request));
    }
}
