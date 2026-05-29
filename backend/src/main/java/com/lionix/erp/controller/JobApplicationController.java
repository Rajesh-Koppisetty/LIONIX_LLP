package com.lionix.erp.controller;

import com.lionix.erp.model.JobApplication;
import com.lionix.erp.repository.JobApplicationRepository;
import com.lionix.erp.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;

@RestController
@RequestMapping("/api/applications")
public class JobApplicationController {

    @Autowired
    private JobApplicationRepository jobApplicationRepository;

    @Autowired
    private EmailService emailService;

    @PostMapping
    public ResponseEntity<Map<String, String>> submitApplication(
            @RequestParam("firstName") String firstName,
            @RequestParam("lastName") String lastName,
            @RequestParam("email") String email,
            @RequestParam(value = "phone", required = false) String phone,
            @RequestParam(value = "linkedIn", required = false) String linkedIn,
            @RequestParam("jobTitle") String jobTitle,
            @RequestParam(value = "resume", required = false) MultipartFile resume) {

        Map<String, String> response = new HashMap<>();

        try {
            JobApplication application = new JobApplication();
            application.setFirstName(firstName);
            application.setLastName(lastName);
            application.setEmail(email);
            application.setPhone(phone);
            application.setLinkedIn(linkedIn);
            application.setJobTitle(jobTitle);

            if (resume != null && !resume.isEmpty()) {
                application.setResumeData(resume.getBytes());
            }

            jobApplicationRepository.save(application);

            // Send confirmation email asynchronously (or synchronously based on EmailService config)
            emailService.sendApplicationConfirmation(email, firstName, jobTitle);

            response.put("message", "Application submitted successfully");
            return new ResponseEntity<>(response, HttpStatus.CREATED);

        } catch (IOException e) {
            response.put("error", "Failed to process resume file");
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        } catch (Exception e) {
            response.put("error", e.getMessage() != null ? e.getMessage() : "An error occurred while submitting the application");
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping
    public ResponseEntity<List<JobApplication>> getAllApplications() {
        try {
            List<JobApplication> applications = jobApplicationRepository.findAll(Sort.by(Sort.Direction.DESC, "appliedAt"));
            return ResponseEntity.ok(applications);
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/{id}/resume")
    public ResponseEntity<byte[]> getResume(@PathVariable Long id) {
        return jobApplicationRepository.findById(id)
                .map(application -> {
                    if (application.getResumeData() == null) {
                        return new ResponseEntity<byte[]>(HttpStatus.NOT_FOUND);
                    }
                    return ResponseEntity.ok()
                            .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"resume_" + application.getLastName() + ".pdf\"")
                            .contentType(MediaType.APPLICATION_PDF)
                            .body(application.getResumeData());
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
