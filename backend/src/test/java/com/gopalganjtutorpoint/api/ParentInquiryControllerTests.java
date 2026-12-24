package com.gopalganjtutorpoint.api;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class ParentInquiryControllerTests {

    @Autowired
    private MockMvc mockMvc;

    private final ObjectMapper objectMapper = new ObjectMapper();

    private String loginAsAdmin() throws Exception {
        MvcResult result = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"email":"admin@gurukuldirect.in","password":"Admin@123"}
                                """))
                .andExpect(status().isOk())
                .andReturn();
        return objectMapper.readTree(result.getResponse().getContentAsString())
                .path("data").path("token").asText();
    }

    @Test
    @DisplayName("Public /book-demo creates NEW inquiry, Admin lists it, and moves to DEMO_SCHEDULED")
    void demoBookingCreatesInquiryAndAdminMovesStatus() throws Exception {
        String demoPayload = """
                {
                  "gradeBoard": "Class 10 — CBSE Board",
                  "parentPhone": "9811223344",
                  "locality": "841428"
                }
                """;

        mockMvc.perform(post("/api/demo-bookings")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(demoPayload))
                .andExpect(status().isCreated());

        String adminToken = loginAsAdmin();

        MvcResult listResult = mockMvc.perform(get("/api/admin/inquiries?status=NEW&search=9811223344")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].phone").value("9811223344"))
                .andExpect(jsonPath("$[0].status").value("NEW"))
                .andReturn();

        JsonNode listJson = objectMapper.readTree(listResult.getResponse().getContentAsString());
        long inquiryId = listJson.get(0).path("id").asLong();

        mockMvc.perform(patch("/api/admin/inquiries/" + inquiryId + "/status")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"status":"DEMO_SCHEDULED"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("DEMO_SCHEDULED"));
    }
}
