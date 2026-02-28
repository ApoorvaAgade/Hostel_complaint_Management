package com.example.cs.service;

import com.example.cs.dto.ComplaintRequest;
import com.example.cs.dto.StatusUpdateRequest;
import com.example.cs.exception.ResourceNotFoundException;
import com.example.cs.model.Complaint;
import com.example.cs.model.ComplaintHistory;
import com.example.cs.model.User;
import com.example.cs.repository.ComplaintHistoryRepository;
import com.example.cs.repository.ComplaintRepository;
import com.example.cs.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final ComplaintHistoryRepository complaintHistoryRepository;
    private final UserRepository userRepository;

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }

    public Complaint raiseComplaint(ComplaintRequest request) {
        User student = getCurrentUser();
        Complaint complaint = Complaint.builder()
                .student(student)
                .title(request.getTitle())
                .description(request.getDescription())
                .category(Complaint.Category.valueOf(request.getCategory().toUpperCase()))
                .priority(Complaint.Priority.valueOf(request.getPriority().toUpperCase()))
                .build();
        return complaintRepository.save(complaint);
    }

    public List<Complaint> getMyComplaints() {
        User student = getCurrentUser();
        return complaintRepository.findByStudentOrderByCreatedAtDesc(student);
    }

    public Complaint getComplaintById(Long id) {
        return complaintRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint not found"));
    }

    public List<Complaint> getAllComplaints() {
        return complaintRepository.findAllByOrderByCreatedAtDesc();
    }

    public Complaint updateStatus(Long id, StatusUpdateRequest request) {
        User warden = getCurrentUser();
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint not found"));

        String oldStatus = complaint.getStatus().name();
        complaint.setStatus(Complaint.Status.valueOf(request.getStatus().toUpperCase()));
        complaint.setWardenRemark(request.getRemark());
        complaintRepository.save(complaint);

        ComplaintHistory history = ComplaintHistory.builder()
                .complaint(complaint)
                .changedBy(warden)
                .oldStatus(oldStatus)
                .newStatus(complaint.getStatus().name())
                .remark(request.getRemark())
                .build();
        complaintHistoryRepository.save(history);

        return complaint;
    }

    public List<ComplaintHistory> getComplaintHistory(Long id) {
        complaintRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint not found"));
        return complaintHistoryRepository.findByComplaintIdOrderByChangedAtAsc(id);
    }
}