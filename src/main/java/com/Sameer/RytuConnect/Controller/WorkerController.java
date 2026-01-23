package com.Sameer.RytuConnect.Controller;

import com.Sameer.RytuConnect.dto.WorkerRegisterRequest;
import com.Sameer.RytuConnect.model.Workers;
import com.Sameer.RytuConnect.service.WorkerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@RestController
@RequestMapping("/api/workers")
public class WorkerController {
    @Autowired
    private WorkerService  workerService;
    @PostMapping("/register")
     public ResponseEntity<?> register(@ModelAttribute WorkerRegisterRequest request) throws IOException {


        boolean success = workerService.register(
                request.getName(),
                request.getWorkType(),
                request.getLocation(),
                request.getContact(),
                request.getAvailability(),
                request.getRating(),
                request.getPhoto()

        );
        if (success)
            return ResponseEntity.ok("Registered Succesfully");
        else
            return ResponseEntity.badRequest().body("Registration Failed");


    }
     @GetMapping()
    public ResponseEntity<?>display(@RequestParam(required = false) String work_type
     ){
        return  ResponseEntity.ok(workerService.display(work_type));

    }
    @GetMapping("/image/{id}")
    public ResponseEntity<byte[]> getImage(@PathVariable int id) {

        Workers worker = workerService.getImage(id);

        if (worker.getImageData() == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok()
                .header("Content-Type", worker.getImageType())
                .body(worker.getImageData());
    }
}
