package com.gopalganjtutorpoint.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record TeacherApplicationRequest(
        @NotBlank(message = "Full name is required")
        String fullName,

        @NotBlank(message = "Mobile number is required")
        @Pattern(regexp = "^[0-9]{10,15}$", message = "Please enter a valid 10-digit mobile number")
        String phone,

        @NotBlank(message = "Subjects and qualification are required")
        String subjectsAndQualification
) {
}
