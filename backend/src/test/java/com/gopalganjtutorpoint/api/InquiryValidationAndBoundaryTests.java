package com.gopalganjtutorpoint.api;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class InquiryValidationAndBoundaryTests {

    @Autowired
    private MockMvc mockMvc;

    // ==================== BVA: PHONE LENGTH (10..15) ====================

    @ParameterizedTest(name = "BVA Invalid Phone ({0}) -> 400 Bad Request")
    @ValueSource(strings = {
            "987654321",          // 9 digits (below lower boundary)
            "9198765432101234",   // 16 digits (above upper boundary)
            "98765abc10",         // EP: non-numeric characters
            "   "                 // EP: blank/whitespace
    })
    void demoBooking_invalidPhonePartitions_return400(String phone) throws Exception {
        String body = """
                {
                  "gradeBoard": "Class 10 — CBSE Board",
                  "parentPhone": "%s",
                  "locality": "Gopalganj"
                }
                """.formatted(phone);

        mockMvc.perform(post("/api/demo-bookings")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").exists());
    }

    @ParameterizedTest(name = "BVA Valid Phone ({0}) -> 201 Created")
    @ValueSource(strings = {
            "9876543210",         // 10 digits (exact lower boundary)
            "919876543210123"     // 15 digits (exact upper boundary)
    })
    void demoBooking_validPhoneBoundaries_return201(String phone) throws Exception {
        String body = """
                {
                  "gradeBoard": "Class 10 — CBSE Board",
                  "parentPhone": "%s",
                  "locality": "Gopalganj"
                }
                """.formatted(phone);

        mockMvc.perform(post("/api/demo-bookings")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.data.parentPhone").value(phone));
    }

    // ==================== EP: REQUIRED TEXT FIELDS ====================

    @Test
    @DisplayName("EP: Blank gradeBoard or locality in Demo Booking -> 400 Bad Request")
    void demoBooking_blankFields_return400() throws Exception {
        String body = """
                {
                  "gradeBoard": "",
                  "parentPhone": "9876543210",
                  "locality": "   "
                }
                """;

        mockMvc.perform(post("/api/demo-bookings")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").exists());
    }

    @Test
    @DisplayName("EP: Valid Callback Request -> 201 Created and listed in GET")
    void callback_validAndInvalidPartitions() throws Exception {
        String invalidBody = """
                {
                  "parentName": "",
                  "phone": "9876543210",
                  "preferredTimeOrNotes": "Evening 5 PM"
                }
                """;

        mockMvc.perform(post("/api/callbacks")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidBody))
                .andExpect(status().isBadRequest());

        String validBody = """
                {
                  "parentName": "Rajesh Verma",
                  "phone": "9876543210",
                  "preferredTimeOrNotes": "Evening 5 PM"
                }
                """;

        mockMvc.perform(post("/api/callbacks")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(validBody))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber());

        mockMvc.perform(get("/api/callbacks"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].parentName").exists());
    }

    @Test
    @DisplayName("EP: Valid & Invalid Teacher Application partitions")
    void teacherApplication_validAndInvalidPartitions() throws Exception {
        String invalidBody = """
                {
                  "fullName": "Ankit Sharma",
                  "phone": "12345",
                  "subjectsAndQualification": ""
                }
                """;

        mockMvc.perform(post("/api/teachers/apply")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidBody))
                .andExpect(status().isBadRequest());

        String validBody = """
                {
                  "fullName": "Ankit Sharma",
                  "phone": "9876543210",
                  "subjectsAndQualification": "M.Sc. Maths, Classes 9-12"
                }
                """;

        mockMvc.perform(post("/api/teachers/apply")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(validBody))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber());

        mockMvc.perform(get("/api/teachers"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].fullName").exists());
    }

    // ==================== BVA: RESOURCE IDs ====================

    @Test
    @DisplayName("BVA: Non-existent Demo Booking ID -> 404 Not Found")
    void updateStatus_nonExistentId_returns404() throws Exception {
        mockMvc.perform(patch("/api/demo-bookings/999999/status")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"status\":\"MATCHED\"}"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message").exists());
    }
}
