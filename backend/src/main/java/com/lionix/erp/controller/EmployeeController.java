package com.lionix.erp.controller;

import com.lionix.erp.model.Employee;
import com.lionix.erp.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    @Autowired
    private EmployeeRepository employeeRepository;

    @GetMapping
    public ResponseEntity<List<Employee>> getAllEmployees() {
        // Fetch all registered employees
        List<Employee> employees = employeeRepository.findAll();
        
        // In a real production app, we would map this to a DTO to hide passwords
        // But for this prototype, we'll just return the entities. 
        // It's highly recommended to nullify the password before returning for basic security.
        employees.forEach(emp -> emp.setPassword(null));
        
        return new ResponseEntity<>(employees, HttpStatus.OK);
    }
}
