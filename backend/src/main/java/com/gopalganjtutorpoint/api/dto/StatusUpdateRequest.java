package com.gopalganjtutorpoint.api.dto;

import com.gopalganjtutorpoint.api.model.LeadStatus;
import jakarta.validation.constraints.NotNull;

public record StatusUpdateRequest(
        @NotNull(message = "Status is required")
        LeadStatus status
) {
}
