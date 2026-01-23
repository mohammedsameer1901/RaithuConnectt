package com.Sameer.RytuConnect.service;

import com.Sameer.RytuConnect.Repo.UserRepo;
import com.Sameer.RytuConnect.model.Users;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepo userRepo;

    public boolean signin(String email, String password) {
        return userRepo.findByEmail(email)
                .map(user -> user.getPassword().equals(password))
                .orElse(false);
    }

    public boolean signup(String userName, String userEmail, String password) {

        if (userRepo.findByEmail(userEmail).isPresent()) {
            return false;
        }

        Users user = new Users();
        user.setName(userName);
        user.setEmail(userEmail);
        user.setPassword(password);

        userRepo.save(user);
        return true;
    }
}