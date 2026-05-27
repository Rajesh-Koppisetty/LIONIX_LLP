package com.lionix.erp.controller;

import com.lionix.erp.model.ContactMessage;
import com.lionix.erp.repository.ContactMessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/contact")
public class ContactController {

    @Autowired
    private ContactMessageRepository contactMessageRepository;

    @PostMapping
    public ResponseEntity<Map<String, String>> submitContactForm(@RequestBody ContactMessage contactMessage) {
        Map<String, String> response = new HashMap<>();
        try {
            contactMessageRepository.save(contactMessage);
            response.put("message", "Your message has been successfully submitted!");
            return new ResponseEntity<>(response, HttpStatus.CREATED);
        } catch (Exception e) {
            response.put("error", "An error occurred while submitting your message.");
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
