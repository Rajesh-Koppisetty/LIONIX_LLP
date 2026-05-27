package com.lionix.erp.service;

import com.lionix.erp.model.LeaveRequest;
import com.lionix.erp.repository.LeaveRequestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LeaveRequestService {

    @Autowired
    private LeaveRequestRepository leaveRequestRepository;

    public LeaveRequest applyLeave(LeaveRequest request) {
        return leaveRequestRepository.save(request);
    }

    public List<LeaveRequest> getAllLeaves() {
        return leaveRequestRepository.findAllByOrderByCreatedAtDesc();
    }

    public List<LeaveRequest> getLeavesByEmpId(String empId) {
        return leaveRequestRepository.findByEmpId(empId);
    }

    public LeaveRequest updateStatus(Long id, String status) {
        LeaveRequest leave = leaveRequestRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("LeaveRequest not found with id: " + id));
        leave.setStatus(status);
        return leaveRequestRepository.save(leave);
    }
}
