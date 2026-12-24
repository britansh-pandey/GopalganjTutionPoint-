package com.gopalganjtutorpoint.api.repository;

import com.gopalganjtutorpoint.api.model.InquiryStatus;
import com.gopalganjtutorpoint.api.model.ParentInquiry;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ParentInquiryRepository extends JpaRepository<ParentInquiry, Long> {
    List<ParentInquiry> findAllByOrderByCreatedAtDesc();
    List<ParentInquiry> findByStatusOrderByCreatedAtDesc(InquiryStatus status);
}
