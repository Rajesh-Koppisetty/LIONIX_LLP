package com.lionix.erp.service;

import com.lionix.erp.dto.AuthResponse;
import com.lionix.erp.dto.LoginRequest;
import com.lionix.erp.dto.RegisterRequest;
import com.lionix.erp.model.Role;
import com.lionix.erp.model.Employee;
import com.lionix.erp.model.Employer;
import com.lionix.erp.repository.EmployeeRepository;
import com.lionix.erp.repository.EmployerRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {

    private final EmployeeRepository employeeRepository;
    private final EmployerRepository employerRepository;

    public AuthService(EmployeeRepository employeeRepository, EmployerRepository employerRepository) {
        this.employeeRepository = employeeRepository;
        this.employerRepository = employerRepository;
    }

    public AuthResponse registerEmployee(RegisterRequest request) {
        if (employeeRepository.existsByEmail(request.getEmail()) || employerRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already in use");
        }

        Employee employee = Employee.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .password(request.getPassword())
                .role(Role.EMPLOYEE)
                .employeeId(request.getEmployeeId())
                .build();

        Employee savedEmployee = employeeRepository.save(employee);

        return AuthResponse.builder()
                .message("Registration successful")
                .userId(savedEmployee.getId())
                .firstName(savedEmployee.getFirstName())
                .lastName(savedEmployee.getLastName())
                .email(savedEmployee.getEmail())
                .role(savedEmployee.getRole())
                .employeeId(savedEmployee.getEmployeeId())
                .build();
    }

    public AuthResponse registerEmployer(RegisterRequest request) {
        if (employeeRepository.existsByEmail(request.getEmail()) || employerRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already in use");
        }

        Employer employer = Employer.builder()
                .companyName(request.getCompanyName())
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .password(request.getPassword())
                .role(Role.EMPLOYER)
                .build();

        Employer savedEmployer = employerRepository.save(employer);

        return AuthResponse.builder()
                .message("Registration successful")
                .userId(savedEmployer.getId())
                .firstName(savedEmployer.getFirstName())
                .lastName(savedEmployer.getLastName())
                .email(savedEmployer.getEmail())
                .role(savedEmployer.getRole())
                .build();
    }

    public AuthResponse login(LoginRequest request) {
        Optional<Employer> employerOpt = employerRepository.findByEmail(request.getEmail());
        if (employerOpt.isPresent()) {
            Employer employer = employerOpt.get();
            if (!request.getPassword().equals(employer.getPassword())) {
                throw new RuntimeException("Invalid credentials");
            }
            return AuthResponse.builder()
                    .message("Login successful")
                    .userId(employer.getId())
                    .firstName(employer.getFirstName())
                    .lastName(employer.getLastName())
                    .email(employer.getEmail())
                    .role(employer.getRole())
                    .build();
        }

        Optional<Employee> employeeOpt = employeeRepository.findByEmail(request.getEmail());
        if (employeeOpt.isPresent()) {
            Employee employee = employeeOpt.get();
            if (!request.getPassword().equals(employee.getPassword())) {
                throw new RuntimeException("Invalid credentials");
            }
            return AuthResponse.builder()
                    .message("Login successful")
                    .userId(employee.getId())
                    .firstName(employee.getFirstName())
                    .lastName(employee.getLastName())
                    .email(employee.getEmail())
                    .role(employee.getRole())
                    .employeeId(employee.getEmployeeId())
                    .build();
        }

        throw new RuntimeException("Invalid credentials");
    }
}
