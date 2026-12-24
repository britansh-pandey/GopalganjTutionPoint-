package com.gopalganjtutorpoint.api.controller;

import com.gopalganjtutorpoint.api.dto.ApiResponse;
import com.gopalganjtutorpoint.api.dto.ParentInquiryDtos.CreateInquiryRequest;
import com.gopalganjtutorpoint.api.dto.ParentInquiryDtos.UpdateInquiryRequest;
import com.gopalganjtutorpoint.api.dto.ParentInquiryDtos.UpdateInquiryStatusRequest;
import com.gopalganjtutorpoint.api.model.InquiryStatus;
import com.gopalganjtutorpoint.api.model.ParentInquiry;
import com.gopalganjtutorpoint.api.repository.ParentInquiryRepository;
import com.gopalganjtutorpoint.api.service.NotificationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/inquiries")
public class ParentInquiryController {

    private final ParentInquiryRepository parentInquiryRepository;
    private final NotificationService notificationService;

    public ParentInquiryController(
            ParentInquiryRepository parentInquiryRepository,
            NotificationService notificationService) {
        this.parentInquiryRepository = parentInquiryRepository;
        this.notificationService = notificationService;
    }

    @GetMapping
    public List<ParentInquiry> list(
            @RequestParam(required = false) InquiryStatus status,
            @RequestParam(required = false) String search) {
        List<ParentInquiry> rows = (status != null)
                ? parentInquiryRepository.findByStatusOrderByCreatedAtDesc(status)
                : parentInquiryRepository.findAllByOrderByCreatedAtDesc();

        if (search == null || search.isBlank()) {
            return rows;
        }
        String needle = search.trim().toLowerCase();
        return rows.stream()
                .filter(i -> contains(i.getParentName(), needle)
                        || contains(i.getPhone(), needle)
                        || contains(i.getStudentGrade(), needle)
                        || contains(i.getSubjects(), needle)
                        || contains(i.getPinCode(), needle))
                .toList();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<ParentInquiry> create(@Valid @RequestBody CreateInquiryRequest request) {
        ParentInquiry inquiry = new ParentInquiry();
        inquiry.setParentName(request.parentName().trim());
        inquiry.setPhone(request.phone().trim());
        inquiry.setStudentGrade(defaultIfBlank(request.studentGrade(), "Class 10 — CBSE"));
        inquiry.setSubjects(defaultIfBlank(request.subjects(), "All Subjects"));
        inquiry.setPinCode(defaultIfBlank(request.pinCode(), "Gopalganj"));
        inquiry.setPreferredTiming(defaultIfBlank(request.preferredTiming(), "Flexible"));
        inquiry.setStatus(request.status() != null ? request.status() : InquiryStatus.NEW);
        inquiry.setNotes(request.notes() != null ? request.notes().trim() : "");

        ParentInquiry saved = parentInquiryRepository.save(inquiry);
        return new ApiResponse<>(saved.getId(), "Inquiry created.", saved);
    }

    @PatchMapping("/{id}/status")
    public ParentInquiry updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdateInquiryStatusRequest request) {
        ParentInquiry inquiry = parentInquiryRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Parent inquiry not found: " + id));
        inquiry.setStatus(request.status());
        ParentInquiry saved = parentInquiryRepository.save(inquiry);

        if (saved.getStatus() == InquiryStatus.DEMO_SCHEDULED) {
            String message = String.format(
                    "📅 DEMO SCHEDULED — Inquiry #%d%n" +
                    "• Parent: %s%n" +
                    "• Phone: +91 %s%n" +
                    "• Grade: %s (%s)%n" +
                    "• Timing: %s%n" +
                    "• WhatsApp: https://wa.me/91%s",
                    saved.getId(), saved.getParentName(), saved.getPhone(),
                    saved.getStudentGrade(), saved.getSubjects(),
                    saved.getPreferredTiming(), saved.getPhone());
            notificationService.notifyOwner("Demo Scheduled #" + saved.getId(), message);
        }

        return saved;
    }

    @PatchMapping("/{id}")
    public ParentInquiry updateDetails(
            @PathVariable Long id,
            @RequestBody UpdateInquiryRequest request) {
        ParentInquiry inquiry = parentInquiryRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Parent inquiry not found: " + id));

        if (request.notes() != null) inquiry.setNotes(request.notes().trim());
        if (request.subjects() != null && !request.subjects().isBlank()) inquiry.setSubjects(request.subjects().trim());
        if (request.preferredTiming() != null && !request.preferredTiming().isBlank()) {
            inquiry.setPreferredTiming(request.preferredTiming().trim());
        }
        if (request.pinCode() != null && !request.pinCode().isBlank()) inquiry.setPinCode(request.pinCode().trim());
        if (request.studentGrade() != null && !request.studentGrade().isBlank()) {
            inquiry.setStudentGrade(request.studentGrade().trim());
        }
        return parentInquiryRepository.save(inquiry);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!parentInquiryRepository.existsById(id)) {
            throw new IllegalArgumentException("Parent inquiry not found: " + id);
        }
        parentInquiryRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    private boolean contains(String field, String needle) {
        return field != null && field.toLowerCase().contains(needle);
    }

    private String defaultIfBlank(String value, String fallback) {
        return (value == null || value.isBlank()) ? fallback : value.trim();
    }
}
