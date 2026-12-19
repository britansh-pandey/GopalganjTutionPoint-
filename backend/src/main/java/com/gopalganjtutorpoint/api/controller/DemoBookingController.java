package com.gopalganjtutorpoint.api.controller;

import com.gopalganjtutorpoint.api.dto.ApiResponse;
import com.gopalganjtutorpoint.api.dto.DemoBookingRequest;
import com.gopalganjtutorpoint.api.dto.StatusUpdateRequest;
import com.gopalganjtutorpoint.api.model.DemoBooking;
import com.gopalganjtutorpoint.api.service.InquiryService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/demo-bookings")
public class DemoBookingController {

    private final InquiryService inquiryService;

    public DemoBookingController(InquiryService inquiryService) {
        this.inquiryService = inquiryService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<DemoBooking> create(@Valid @RequestBody DemoBookingRequest request) {
        DemoBooking saved = inquiryService.createDemoBooking(request);
        return new ApiResponse<>(
                saved.getId(),
                "Demo request #" + saved.getId() + " received! Our concierge will match your tutor within 2 hours.",
                saved);
    }

    @GetMapping
    public List<DemoBooking> list() {
        return inquiryService.getAllDemoBookings();
    }

    @PatchMapping("/{id}/status")
    public DemoBooking updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody StatusUpdateRequest request) {
        return inquiryService.updateDemoStatus(id, request.status());
    }
}
