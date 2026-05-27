package com.lionix.erp.repository;

import com.lionix.erp.model.AttendanceLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AttendanceLogRepository extends JpaRepository<AttendanceLog, Long> {
    List<AttendanceLog> findAllByOrderByCreatedAtDesc();
    List<AttendanceLog> findByEmpIdOrderByCreatedAtDesc(String empId);
    Optional<AttendanceLog> findByEmpIdAndDate(String empId, String date);
}
