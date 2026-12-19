package com.gopalganjtutorpoint.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record DemoBookingRequest(
        @NotBlank(message = "Grade & Board is required")
        String gradeBoard,

        @NotBlank(message = "Parent phone number is required")
        @Pattern(regexp = "^[0-9]{10,15}$", message = "Please enter a valid 10-digit mobile number")
        String parentPhone,

        @NotBlank(message = "Locality or pincode is required")
        String locality
) {
}
