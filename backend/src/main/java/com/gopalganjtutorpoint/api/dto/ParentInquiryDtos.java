package com.gopalganjtutorpoint.api.dto;

import com.gopalganjtutorpoint.api.model.InquiryStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

public class ParentInquiryDtos {

    public record CreateInquiryRequest(
            @NotBlank(message = "Parent name is required")
            String parentName,

            @NotBlank(message = "Phone number is required")
            @Pattern(regexp = "^[0-9]{10,15}$", message = "Please enter a valid 10-digit mobile number")
            String phone,

            String studentGrade,
            String subjects,
            String pinCode,
            String preferredTiming,
            InquiryStatus status,
            String notes
    ) {
    }

    public record UpdateInquiryStatusRequest(
            @NotNull(message = "Status is required")
            InquiryStatus status
    ) {
    }

    public record UpdateInquiryRequest(
            String notes,
            String subjects,
            String preferredTiming,
            String pinCode,
            String studentGrade
    ) {
    }
}
