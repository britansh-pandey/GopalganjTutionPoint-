package com.gopalganjtutorpoint.api.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class RolePortalController {

    @GetMapping("/api/admin/ping")
    public Map<String, String> adminPing() {
        return Map.of("role", "ROLE_ADMIN", "status", "OK");
    }

    @GetMapping("/api/parent/ping")
    public Map<String, String> parentPing() {
        return Map.of("role", "ROLE_PARENT", "status", "OK");
    }

    @GetMapping("/api/teacher/ping")
    public Map<String, String> teacherPing() {
        return Map.of("role", "ROLE_TEACHER", "status", "OK");
    }
}
