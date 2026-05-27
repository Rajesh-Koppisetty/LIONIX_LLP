package com.lionix.erp.repository;

import com.lionix.erp.model.PayrollRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PayrollRepository extends JpaRepository<PayrollRecord, Long> {
    List<PayrollRecord> findAllByOrderByCreatedAtDesc();
    List<PayrollRecord> findByEmpIdOrderByCreatedAtDesc(String empId);
    List<PayrollRecord> findByStatus(String status);
}
