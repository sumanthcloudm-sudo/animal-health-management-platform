package com.example.animalhealth;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.example.animalhealth.security.AppUser;
import com.example.animalhealth.security.AppUserRepository;
import com.example.animalhealth.security.JwtService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.core.userdetails.User;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class AuthenticationSecurityIntegrationTest {
    @Autowired MockMvc mvc;
    @Autowired ObjectMapper mapper;
    @Autowired AppUserRepository users;
    @Autowired PasswordEncoder passwordEncoder;
    @Autowired JwtService jwtService;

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


    @Test
    void staffCannotCreateClinicalRecordsOrVaccinations() throws Exception {
        String token = tokenFor("STAFF");
        String clinical = mapper.writeValueAsString(java.util.Map.of(
            "animalId", 99999, "visitDate", java.time.LocalDate.now(),
            "reason", "Routine check", "clinicalNotes", "Test notes",
            "assessment", "Healthy", "carePlan", "Follow-up",
            "veterinarian", "Test Veterinarian"));
        String vaccination = mapper.writeValueAsString(java.util.Map.of(
            "animalId", 99999, "vaccineName", "Test vaccine",
            "administeredOn", java.time.LocalDate.now(),
            "administeredBy", "Test Veterinarian"));

        mvc.perform(post("/api/clinical-records").header("Authorization", "Bearer " + token)
                .contentType(MediaType.APPLICATION_JSON).content(clinical))
            .andExpect(status().isForbidden());
        mvc.perform(post("/api/vaccinations").header("Authorization", "Bearer " + token)
                .contentType(MediaType.APPLICATION_JSON).content(vaccination))
            .andExpect(status().isForbidden());
    }

    @Test
    void veterinarianCanCreateClinicalRecordsAndVaccinations() throws Exception {
        String token = tokenFor("VETERINARIAN");
        MvcResult animalResult = mvc.perform(post("/api/animals")
                .header("Authorization", "Bearer " + token)
                .contentType(MediaType.APPLICATION_JSON)
                .content(mapper.writeValueAsString(java.util.Map.of(
                    "name", "Test Patient", "species", "DOG", "breed", "Mixed",
                    "ownerName", "Test Owner", "ownerPhone", "0000000000"))))
            .andExpect(status().isCreated()).andReturn();
        long animalId = mapper.readTree(animalResult.getResponse().getContentAsString()).get("id").asLong();

        String clinical = mapper.writeValueAsString(java.util.Map.of(
            "animalId", animalId, "visitDate", java.time.LocalDate.now(),
            "reason", "Routine check", "clinicalNotes", "Test notes",
            "assessment", "Healthy", "carePlan", "Follow-up",
            "veterinarian", "Test Veterinarian"));
        String vaccination = mapper.writeValueAsString(java.util.Map.of(
            "animalId", animalId, "vaccineName", "Test vaccine",
            "administeredOn", java.time.LocalDate.now(),
            "administeredBy", "Test Veterinarian"));

        mvc.perform(post("/api/clinical-records").header("Authorization", "Bearer " + token)
                .contentType(MediaType.APPLICATION_JSON).content(clinical))
            .andExpect(status().isCreated());
        mvc.perform(post("/api/vaccinations").header("Authorization", "Bearer " + token)
                .contentType(MediaType.APPLICATION_JSON).content(vaccination))
            .andExpect(status().isCreated());
    }

    @Test
    void administratorCanReadAuditEndpoint() throws Exception {
        mvc.perform(get("/api/audit").header("Authorization", "Bearer " + tokenFor("ADMIN")))
            .andExpect(status().isOk());
    }


    @Test
    void malformedBearerTokenIsRejectedAsUnauthorized() throws Exception {
        mvc.perform(get("/api/animals").header("Authorization", "Bearer definitely-not-a-jwt"))
            .andExpect(status().isUnauthorized());
    }

    @Test
    void staffCannotDeleteAnimals() throws Exception {
        mvc.perform(delete("/api/animals/99999").header("Authorization", "Bearer " + tokenFor("STAFF")))
            .andExpect(status().isForbidden());
    }

    private String tokenFor(String role) {
        String username = role.toLowerCase() + "-" + System.nanoTime();
        String passwordHash = passwordEncoder.encode("StrongPassword123");
        users.save(new AppUser(username, passwordHash, role));
        return jwtService.generate(User.withUsername(username).password(passwordHash).roles(role).build());
    }

    private record Credentials(String username, String password) {}
}
