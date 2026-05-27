package com.lionix.erp.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String fromEmail;

    public void sendApplicationConfirmation(String toEmail, String firstName, String jobTitle) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(fromEmail);
        message.setTo(toEmail);
        message.setSubject("Application Received: " + jobTitle);
        message.setText("Dear " + firstName + ",\n\n" +
                "Thank you for applying for the " + jobTitle + " position at LIONIX LLP.\n\n" +
                "We have successfully received your application and resume. Our hiring team will review your profile and get back to you if your qualifications match our current needs.\n\n" +
                "Best regards,\n" +
                "LIONIX LLP Talent Acquisition Team");

        try {
            mailSender.send(message);
        } catch (Exception e) {
            System.err.println("Failed to send confirmation email. (This is normal in local dev if SMTP is not configured): " + e.getMessage());
            // We intentionally do not throw an exception here so that the application is still saved to the database.
        }
    }
}
