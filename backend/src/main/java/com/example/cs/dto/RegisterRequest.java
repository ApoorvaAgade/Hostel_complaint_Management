package com.example.cs.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class RegisterRequest {

	@NotBlank(message = "name is required")
	private String name;
	
	@NotBlank(message = "email is required")
	@Email(message = "Enter a valid email")
	private String email;
	
	@NotBlank(message = "password is required")
	private String password;
	
	private String role;
	
	private String roomNumber; //only for student
	
	private String phone;
}
