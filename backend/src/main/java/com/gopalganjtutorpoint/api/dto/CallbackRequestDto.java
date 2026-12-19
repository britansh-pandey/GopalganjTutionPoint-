package com.gopalganjtutorpoint.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record CallbackRequestDto(
        @NotBlank(message = "Parent name is required")
        String parentName,

        @NotBlank(message = "Mobile number is required")
        @Pattern(regexp = "^[0-9]{10,15}$", message = "Please enter a valid 10-digit mobile number")
        String phone,

        @NotBlank(message = "Preferred time or notes is required")
        String preferredTimeOrNotes
) {
}
