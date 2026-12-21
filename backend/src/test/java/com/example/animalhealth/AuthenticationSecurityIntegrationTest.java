package com.example.animalhealth;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class AuthenticationSecurityIntegrationTest {
    @Autowired MockMvc mvc;
    @Autowired ObjectMapper mapper;

    @Test
    void anonymousRequestsCannotReadAnimals() throws Exception {
        mvc.perform(get("/api/animals")).andExpect(status().isUnauthorized());
    }

    @Test
    void registeredStaffReceivesJwtAndCanReadProtectedAnimals() throws Exception {
        String username = "staff-" + System.nanoTime();
        MvcResult result = mvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(mapper.writeValueAsString(new Credentials(username, "StrongPassword123"))))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.role").value("STAFF"))
            .andExpect(jsonPath("$.token").isNotEmpty())
            .andReturn();

        JsonNode body = mapper.readTree(result.getResponse().getContentAsString());
        mvc.perform(get("/api/animals")
                .header("Authorization", "Bearer " + body.get("token").asText()))
            .andExpect(status().isOk());
    }

    @Test
    void staffCannotReadAdminAuditEndpoint() throws Exception {
        String username = "audit-staff-" + System.nanoTime();
        MvcResult result = mvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(mapper.writeValueAsString(new Credentials(username, "StrongPassword123"))))
            .andExpect(status().isCreated()).andReturn();
        String token = mapper.readTree(result.getResponse().getContentAsString()).get("token").asText();

        mvc.perform(get("/api/audit").header("Authorization", "Bearer " + token))
            .andExpect(status().isForbidden());
    }

    @Test
    void validCredentialsCanLogin() throws Exception {
        String username = "login-" + System.nanoTime();
        mvc.perform(post("/api/auth/register").contentType(MediaType.APPLICATION_JSON)
                .content(mapper.writeValueAsString(new Credentials(username, "StrongPassword123"))))
            .andExpect(status().isCreated());

        mvc.perform(post("/api/auth/login").contentType(MediaType.APPLICATION_JSON)
                .content(mapper.writeValueAsString(new Credentials(username, "StrongPassword123"))))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.token").isNotEmpty())
            .andExpect(jsonPath("$.role").value("STAFF"));
    }

    private record Credentials(String username, String password) {}
}
