package mss301.se181735.dto;

import lombok.Data;

@Data
public class LoginRequest {
    private String username;
    private String passwordHash;
}
