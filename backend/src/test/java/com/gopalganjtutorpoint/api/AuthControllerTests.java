package com.gopalganjtutorpoint.api;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class AuthControllerTests {

    @Autowired
    private MockMvc mockMvc;

    private final ObjectMapper objectMapper = new ObjectMapper();

    private String loginAndExtractToken(String email, String password) throws Exception {
        String body = """
                {
                  "email": "%s",
                  "password": "%s"
                }
                """.formatted(email, password);

        MvcResult result = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.token").isString())
                .andReturn();

        JsonNode root = objectMapper.readTree(result.getResponse().getContentAsString());
        return root.path("data").path("token").asText();
    }

    @ParameterizedTest(name = "Valid login for {0} returns 200 OK with role {2}")
    @CsvSource({
            "admin@gurukuldirect.in, Admin@123, ROLE_ADMIN",
            "parent@gurukuldirect.in, Parent@123, ROLE_PARENT",
            "teacher@gurukuldirect.in, Teacher@123, ROLE_TEACHER"
    })
    void validLogin_returns200AndJwt(String email, String password, String expectedRole) throws Exception {
        String body = """
                {
                  "email": "%s",
                  "password": "%s"
                }
                """.formatted(email, password);

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.token").isNotEmpty())
                .andExpect(jsonPath("$.data.role").value(expectedRole));
    }

    @Test
    @DisplayName("Invalid password returns 401 Unauthorized")
    void invalidPassword_returns401() throws Exception {
        String body = """
                {
                  "email": "admin@gurukuldirect.in",
                  "password": "WrongPassword"
                }
                """;

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.message").value("Invalid email or password."));
    }

    @Test
    @DisplayName("Calling /api/admin/** with PARENT or TEACHER token returns 403 Forbidden")
    void adminEndpoint_withNonAdminToken_returns403() throws Exception {
        String parentToken = loginAndExtractToken("parent@gurukuldirect.in", "Parent@123");
        String teacherToken = loginAndExtractToken("teacher@gurukuldirect.in", "Teacher@123");
        String adminToken = loginAndExtractToken("admin@gurukuldirect.in", "Admin@123");

        mockMvc.perform(get("/api/admin/ping")
                        .header("Authorization", "Bearer " + parentToken))
                .andExpect(status().isForbidden());

        mockMvc.perform(get("/api/admin/ping")
                        .header("Authorization", "Bearer " + teacherToken))
                .andExpect(status().isForbidden());

        mockMvc.perform(get("/api/admin/ping")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.role").value("ROLE_ADMIN"));
    }
}
