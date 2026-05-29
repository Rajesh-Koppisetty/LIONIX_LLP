package com.lionix.erp.dto;

import com.lionix.erp.model.Role;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AuthResponse {
    private String message;
    private Long userId;
    private String firstName;
    private String lastName;
    private String email;
    private Role role;
    private String employeeId;
}
