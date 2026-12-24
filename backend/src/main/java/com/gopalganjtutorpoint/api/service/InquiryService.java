package com.gopalganjtutorpoint.api.service;

import com.gopalganjtutorpoint.api.dto.CallbackRequestDto;
import com.gopalganjtutorpoint.api.dto.DemoBookingRequest;
import com.gopalganjtutorpoint.api.dto.TeacherApplicationRequest;
import com.gopalganjtutorpoint.api.model.CallbackRequest;
import com.gopalganjtutorpoint.api.model.DemoBooking;
import com.gopalganjtutorpoint.api.model.InquiryStatus;
import com.gopalganjtutorpoint.api.model.LeadStatus;
import com.gopalganjtutorpoint.api.model.ParentInquiry;
import com.gopalganjtutorpoint.api.model.TeacherApplication;
import com.gopalganjtutorpoint.api.repository.CallbackRequestRepository;
import com.gopalganjtutorpoint.api.repository.DemoBookingRepository;
import com.gopalganjtutorpoint.api.repository.ParentInquiryRepository;
import com.gopalganjtutorpoint.api.repository.TeacherApplicationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class InquiryService {

    private final DemoBookingRepository demoBookingRepository;
    private final CallbackRequestRepository callbackRequestRepository;
    private final TeacherApplicationRepository teacherApplicationRepository;
    private final ParentInquiryRepository parentInquiryRepository;
    private final NotificationService notificationService;

    public InquiryService(
            DemoBookingRepository demoBookingRepository,
            CallbackRequestRepository callbackRequestRepository,
            TeacherApplicationRepository teacherApplicationRepository,
            ParentInquiryRepository parentInquiryRepository,
            NotificationService notificationService) {
        this.demoBookingRepository = demoBookingRepository;
        this.callbackRequestRepository = callbackRequestRepository;
        this.teacherApplicationRepository = teacherApplicationRepository;
        this.parentInquiryRepository = parentInquiryRepository;
        this.notificationService = notificationService;
    }

    @Transactional
    public DemoBooking createDemoBooking(DemoBookingRequest request) {
        DemoBooking booking = new DemoBooking();
        booking.setGradeBoard(request.gradeBoard().trim());
        booking.setParentPhone(request.parentPhone().trim());
        booking.setLocality(request.locality().trim());

        DemoBooking saved = demoBookingRepository.save(booking);

        ParentInquiry inquiry = new ParentInquiry();
        inquiry.setParentName("Parent Inquiry");
        inquiry.setPhone(saved.getParentPhone());
        inquiry.setStudentGrade(saved.getGradeBoard());
        inquiry.setSubjects("All Subjects");
        inquiry.setPinCode(saved.getLocality());
        inquiry.setPreferredTiming("Flexible");
        inquiry.setStatus(InquiryStatus.NEW);
        inquiry.setNotes("Submitted via public /book-demo form (Demo #" + saved.getId() + ").");
        parentInquiryRepository.save(inquiry);
        notificationService.notifyOwner(
                "New 3-Day Free Demo Booking #" + saved.getId(),
                String.format(
                        "🎓 NEW 3-DAY FREE DEMO BOOKING #%d%n" +
                        "• Board / Class: %s%n" +
                        "• Parent Phone: +91 %s%n" +
                        "• Locality: %s%n" +
                        "• WhatsApp: https://wa.me/91%s",
                        saved.getId(), saved.getGradeBoard(), saved.getParentPhone(),
                        saved.getLocality(), saved.getParentPhone()));
        return saved;
    }

    public List<DemoBooking> getAllDemoBookings() {
        return demoBookingRepository.findAllByOrderByCreatedAtDesc();
    }

    @Transactional
    public DemoBooking updateDemoStatus(Long id, LeadStatus status) {
        DemoBooking booking = demoBookingRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Demo booking not found: " + id));
        booking.setStatus(status);
        return demoBookingRepository.save(booking);
    }

    @Transactional
    public CallbackRequest createCallbackRequest(CallbackRequestDto request) {
        CallbackRequest callback = new CallbackRequest();
        callback.setParentName(request.parentName().trim());
        callback.setPhone(request.phone().trim());
        callback.setPreferredTimeOrNotes(request.preferredTimeOrNotes().trim());

        CallbackRequest saved = callbackRequestRepository.save(callback);
        notificationService.notifyOwner(
                "New Callback Request #" + saved.getId(),
                String.format(
                        "📞 NEW CALLBACK REQUEST #%d%n" +
                        "• Parent Name: %s%n" +
                        "• Phone: +91 %s%n" +
                        "• Notes / Time: %s%n" +
                        "• WhatsApp: https://wa.me/91%s",
                        saved.getId(), saved.getParentName(), saved.getPhone(),
                        saved.getPreferredTimeOrNotes(), saved.getPhone()));
        return saved;
    }

    public List<CallbackRequest> getAllCallbacks() {
        return callbackRequestRepository.findAllByOrderByCreatedAtDesc();
    }

    @Transactional
    public CallbackRequest updateCallbackStatus(Long id, LeadStatus status) {
        CallbackRequest callback = callbackRequestRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Callback request not found: " + id));
        callback.setStatus(status);
        return callbackRequestRepository.save(callback);
    }

    @Transactional
    public TeacherApplication submitTeacherApplication(TeacherApplicationRequest request) {
        TeacherApplication application = new TeacherApplication();
        application.setFullName(request.fullName().trim());
        application.setPhone(request.phone().trim());
        application.setSubjectsAndQualification(request.subjectsAndQualification().trim());

        TeacherApplication saved = teacherApplicationRepository.save(application);
        notificationService.notifyOwner(
                "New Teacher Application #" + saved.getId(),
                String.format(
                        "👩‍🏫 NEW TEACHER APPLICATION #%d%n" +
                        "• Name: %s%n" +
                        "• Phone: +91 %s%n" +
                        "• Subjects & Qualification: %s%n" +
                        "• WhatsApp: https://wa.me/91%s",
                        saved.getId(), saved.getFullName(), saved.getPhone(),
                        saved.getSubjectsAndQualification(), saved.getPhone()));
        return saved;
    }

    public List<TeacherApplication> getAllTeacherApplications() {
        return teacherApplicationRepository.findAllByOrderByCreatedAtDesc();
    }

    @Transactional
    public TeacherApplication updateTeacherStatus(Long id, LeadStatus status) {
        TeacherApplication application = teacherApplicationRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Teacher application not found: " + id));
        application.setStatus(status);
        return teacherApplicationRepository.save(application);
    }
}
