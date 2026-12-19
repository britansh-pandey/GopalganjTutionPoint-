package com.gopalganjtutorpoint.api.controller;

import com.gopalganjtutorpoint.api.dto.ApiResponse;
import com.gopalganjtutorpoint.api.dto.StatusUpdateRequest;
import com.gopalganjtutorpoint.api.dto.TeacherApplicationRequest;
import com.gopalganjtutorpoint.api.model.TeacherApplication;
import com.gopalganjtutorpoint.api.service.InquiryService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/teachers")
public class TeacherApplicationController {

    private final InquiryService inquiryService;

    public TeacherApplicationController(InquiryService inquiryService) {
        this.inquiryService = inquiryService;
    }

    @PostMapping("/apply")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<TeacherApplication> apply(@Valid @RequestBody TeacherApplicationRequest request) {
        TeacherApplication saved = inquiryService.submitTeacherApplication(request);
        return new ApiResponse<>(
                saved.getId(),
                "Application #" + saved.getId() + " submitted! Our academic panel will contact you.",
                saved);
    }

    @GetMapping
    public List<TeacherApplication> list() {
        return inquiryService.getAllTeacherApplications();
    }

    @PatchMapping("/{id}/status")
    public TeacherApplication updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody StatusUpdateRequest request) {
        return inquiryService.updateTeacherStatus(id, request.status());
    }
}
