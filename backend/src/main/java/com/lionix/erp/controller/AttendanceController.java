package com.lionix.erp.controller;

import com.lionix.erp.model.AttendanceLog;
import com.lionix.erp.repository.AttendanceLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/attendance")
public class AttendanceController {

    @Autowired
    private AttendanceLogRepository attendanceLogRepository;

    @GetMapping
    public ResponseEntity<List<AttendanceLog>> getAllLogs() {
        List<AttendanceLog> logs = attendanceLogRepository.findAllByOrderByCreatedAtDesc();
        return new ResponseEntity<>(logs, HttpStatus.OK);
    }

    @GetMapping("/employee/{empId}")
    public ResponseEntity<List<AttendanceLog>> getEmployeeLogs(@PathVariable String empId) {
        List<AttendanceLog> logs = attendanceLogRepository.findByEmpIdOrderByCreatedAtDesc(empId);
        return new ResponseEntity<>(logs, HttpStatus.OK);
    }

    @PostMapping("/clock-in")
    public ResponseEntity<?> clockIn(@RequestBody AttendanceLog log) {
        // Ensure user hasn't already clocked in today
        Optional<AttendanceLog> existing = attendanceLogRepository.findByEmpIdAndDate(log.getEmpId(), log.getDate());
        if (existing.isPresent()) {
            return new ResponseEntity<>("Already clocked in today", HttpStatus.BAD_REQUEST);
        }
        
        // Professional Server-Side Timestamping
        log.setCheckIn(LocalTime.now().format(DateTimeFormatter.ofPattern("hh:mm a")));
        
        AttendanceLog saved = attendanceLogRepository.save(log);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

    @PutMapping("/clock-out")
    public ResponseEntity<?> clockOut(@RequestBody AttendanceLog request) {
        Optional<AttendanceLog> existingOpt = attendanceLogRepository.findByEmpIdAndDate(request.getEmpId(), request.getDate());
        
        if (existingOpt.isEmpty()) {
            return new ResponseEntity<>("No clock-in record found for today", HttpStatus.NOT_FOUND);
        }
        
        AttendanceLog existing = existingOpt.get();
        // Professional Server-Side Timestamping
        existing.setCheckOut(LocalTime.now().format(DateTimeFormatter.ofPattern("hh:mm a")));
        
        AttendanceLog updated = attendanceLogRepository.save(existing);
        return new ResponseEntity<>(updated, HttpStatus.OK);
    }
}
