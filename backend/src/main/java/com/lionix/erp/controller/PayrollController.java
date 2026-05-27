package com.lionix.erp.controller;

import com.lionix.erp.model.PayrollRecord;
import com.lionix.erp.repository.PayrollRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.annotation.PostConstruct;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/payroll")
public class PayrollController {

    @Autowired
    private PayrollRepository payrollRepository;

    // Optional: Seed the database with sample data if it's empty so the user can test immediately
    @PostConstruct
    public void seedDatabase() {
        if (payrollRepository.count() == 0) {
            PayrollRecord r1 = new PayrollRecord();
            r1.setTransactionId("PAY-1042");
            r1.setEmpId("EMP-2"); // Aligning with Satya or another generic user
            r1.setEmployeeName("Satya Nadella");
            r1.setRole("Software Engineer");
            r1.setBasicPay(5000.0);
            r1.setAllowances(800.0);
            r1.setDeductions(350.0);
            r1.setNetAmount(5450.0);
            r1.setPayDate("May 01, 2026");
            r1.setStatus("Processed");
            payrollRepository.save(r1);

            PayrollRecord r2 = new PayrollRecord();
            r2.setTransactionId("PAY-1043");
            r2.setEmpId("EMP-3");
            r2.setEmployeeName("Alex Johnson");
            r2.setRole("Frontend Developer");
            r2.setBasicPay(4500.0);
            r2.setAllowances(500.0);
            r2.setDeductions(200.0);
            r2.setNetAmount(4800.0);
            r2.setPayDate("May 31, 2026");
            r2.setStatus("Pending");
            payrollRepository.save(r2);
        }
    }

    @GetMapping
    public ResponseEntity<List<PayrollRecord>> getAllPayroll() {
        List<PayrollRecord> records = payrollRepository.findAllByOrderByCreatedAtDesc();
        return new ResponseEntity<>(records, HttpStatus.OK);
    }

    @GetMapping("/employee/{empId}")
    public ResponseEntity<List<PayrollRecord>> getEmployeePayroll(@PathVariable String empId) {
        List<PayrollRecord> records = payrollRepository.findByEmpIdOrderByCreatedAtDesc(empId);
        return new ResponseEntity<>(records, HttpStatus.OK);
    }

    @PostMapping
    public ResponseEntity<PayrollRecord> createPayroll(@RequestBody PayrollRecord record) {
        PayrollRecord saved = payrollRepository.save(record);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

    @PutMapping("/{id}/process")
    public ResponseEntity<?> processPayroll(@PathVariable Long id) {
        Optional<PayrollRecord> recordOpt = payrollRepository.findById(id);
        if (recordOpt.isEmpty()) {
            return new ResponseEntity<>("Record not found", HttpStatus.NOT_FOUND);
        }
        
        PayrollRecord record = recordOpt.get();
        record.setStatus("Processed");
        payrollRepository.save(record);
        
        return new ResponseEntity<>(record, HttpStatus.OK);
    }

    @PutMapping("/process-all")
    public ResponseEntity<?> processAllPending() {
        List<PayrollRecord> pendingRecords = payrollRepository.findByStatus("Pending");
        for (PayrollRecord record : pendingRecords) {
            record.setStatus("Processed");
        }
        payrollRepository.saveAll(pendingRecords);
        return new ResponseEntity<>("Processed " + pendingRecords.size() + " records", HttpStatus.OK);
    }
}
