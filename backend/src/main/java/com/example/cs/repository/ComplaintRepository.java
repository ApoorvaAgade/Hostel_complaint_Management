package com.example.cs.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.cs.model.Complaint;
import com.example.cs.model.User;

public interface ComplaintRepository extends JpaRepository<Complaint, Long> {

	List<Complaint> findByStudentOrderByCreatedAtDesc(User Student);
	
	List<Complaint> findAllByOrderByCreatedAtDesc();
	
	long countByStatus(Complaint.Status status);
	
	long countByCategory(Complaint.Category category);
}
