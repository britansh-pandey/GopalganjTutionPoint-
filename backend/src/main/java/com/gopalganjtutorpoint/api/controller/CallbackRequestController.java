package com.gopalganjtutorpoint.api.controller;

import com.gopalganjtutorpoint.api.dto.ApiResponse;
import com.gopalganjtutorpoint.api.dto.CallbackRequestDto;
import com.gopalganjtutorpoint.api.dto.StatusUpdateRequest;
import com.gopalganjtutorpoint.api.model.CallbackRequest;
import com.gopalganjtutorpoint.api.service.InquiryService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/callbacks")
public class CallbackRequestController {

    private final InquiryService inquiryService;

    public CallbackRequestController(InquiryService inquiryService) {
        this.inquiryService = inquiryService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<CallbackRequest> create(@Valid @RequestBody CallbackRequestDto request) {
        CallbackRequest saved = inquiryService.createCallbackRequest(request);
        return new ApiResponse<>(
                saved.getId(),
                "Callback scheduled! Our concierge desk will call you within 15 minutes.",
                saved);
    }

    @GetMapping
    public List<CallbackRequest> list() {
        return inquiryService.getAllCallbacks();
    }

    @PatchMapping("/{id}/status")
    public CallbackRequest updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody StatusUpdateRequest request) {
        return inquiryService.updateCallbackStatus(id, request.status());
    }
}
