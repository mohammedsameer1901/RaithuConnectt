package com.Sameer.RytuConnect.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.web.multipart.MultipartFile;

@Entity
@NoArgsConstructor
@AllArgsConstructor
@Data
@Table(name = "workers")
public class Workers {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int workerId;
    @Column(nullable = false)
    private String name;
    private String workType;
    private String location;
    private String contact;
    private String availability;
    private int rating;
    private String imageName;
    private String imageType;

    @Column(name = "image_data", columnDefinition = "BYTEA")
    private byte[] imageData;



}
