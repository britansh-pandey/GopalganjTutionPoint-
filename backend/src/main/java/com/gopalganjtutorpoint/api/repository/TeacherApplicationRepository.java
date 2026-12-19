package com.gopalganjtutorpoint.api.repository;

import com.gopalganjtutorpoint.api.model.TeacherApplication;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TeacherApplicationRepository extends JpaRepository<TeacherApplication, Long> {
    List<TeacherApplication> findAllByOrderByCreatedAtDesc();
}
