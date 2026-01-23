package com.Sameer.RytuConnect.dto;

import jakarta.persistence.Column;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.web.multipart.MultipartFile;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class WorkerRegisterRequest {
    private String name;
    private String workType;
    private String location;
    private String contact;
    private String availability;
    private int rating;
    private MultipartFile photo;
}
