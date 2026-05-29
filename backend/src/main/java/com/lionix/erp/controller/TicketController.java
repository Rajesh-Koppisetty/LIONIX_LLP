package com.lionix.erp.controller;

import com.lionix.erp.model.SupportTicket;
import com.lionix.erp.repository.SupportTicketRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tickets")
public class TicketController {

    @Autowired
    private SupportTicketRepository supportTicketRepository;

    @GetMapping
    public ResponseEntity<List<SupportTicket>> getAllTickets() {
        List<SupportTicket> tickets = supportTicketRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt"));
        return new ResponseEntity<>(tickets, HttpStatus.OK);
    }

    @PostMapping
    public ResponseEntity<SupportTicket> createTicket(@RequestBody SupportTicket ticket) {
        SupportTicket savedTicket = supportTicketRepository.save(ticket);
        return new ResponseEntity<>(savedTicket, HttpStatus.CREATED);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<SupportTicket> updateTicketStatus(@PathVariable Long id, @RequestBody java.util.Map<String, String> statusUpdate) {
        return supportTicketRepository.findById(id)
                .map(ticket -> {
                    ticket.setStatus(statusUpdate.get("status"));
                    SupportTicket updatedTicket = supportTicketRepository.save(ticket);
                    return new ResponseEntity<>(updatedTicket, HttpStatus.OK);
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
