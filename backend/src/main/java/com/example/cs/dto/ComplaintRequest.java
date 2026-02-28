package com.example.cs.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class ComplaintRequest {

	@NotBlank(message = "Title is required") // field must not be null AND not empty AND not just spaces	
	private String title;
	
	@NotBlank(message = "Description is required")
	private String description;
	
	@NotNull(message = "category is required")  // field must not be null but can be empty ""
	private String category;
	
	@NotNull(message = "priority is required")
	private String priority;
}
