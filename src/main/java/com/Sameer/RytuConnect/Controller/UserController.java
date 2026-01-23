package com.Sameer.RytuConnect.Controller;

import com.Sameer.RytuConnect.dto.LoginRequest;
import com.Sameer.RytuConnect.dto.SignupRequest;
import com.Sameer.RytuConnect.model.Users;
import com.Sameer.RytuConnect.service.UserService;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserService userService;
    @PostMapping("/signup")
    public ResponseEntity<String> signup(@RequestBody SignupRequest request) {
        boolean created = userService.signup(request.getUserName(), request.getUserEmail(), request.getPassword());

        if (created)
            return ResponseEntity.ok("Signup successful");
        else
            return ResponseEntity.badRequest().body("Email already exists");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {

        boolean success = userService.signin(
                request.getEmail(),
                request.getPassword()
        );

        if (success) {
            return ResponseEntity.ok(
                    Map.of(
                            "success", true,
                            "message", "Login successful",
                            "redirect", "/homepage"
                    )
            );
        } else {
            return ResponseEntity.status(401).body(
                    Map.of(
                            "success", false,
                            "message", "Invalid email or password"
                    )
            );
        }
    }


}