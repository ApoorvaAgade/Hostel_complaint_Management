package com.example.cs.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.cs.model.Complaint;
import com.example.cs.model.ComplaintHistory;

public interface ComplaintHistoryRepository extends JpaRepository<ComplaintHistory, Long>{

	List<ComplaintHistory> findByComplaintIdOrderByChangedAtAsc(Long complaintId);
}
