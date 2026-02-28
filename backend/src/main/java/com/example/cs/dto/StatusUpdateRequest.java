package com.example.cs.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class StatusUpdateRequest {

	@NotNull(message = "status is required") //not null but can be empty
	private String status;
	
	private String remark; //warden's comment when resolving/rejecting
}
