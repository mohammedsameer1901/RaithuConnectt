package com.Sameer.RytuConnect.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

    @NoArgsConstructor
    @AllArgsConstructor
    @Data
    public class SignupRequest {
        private String userName;
        private String userEmail;
        private String password;

    }