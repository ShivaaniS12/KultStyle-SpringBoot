package com.kultstyle.controller;

import com.kultstyle.entity.*;
import com.kultstyle.repository.*;
import jakarta.servlet.http.HttpSession;
import java.util.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api")
public class AuthController {
    private final UserRepository users;

    public AuthController(UserRepository users) { this.users = users; }

    public record Login(String email, String password) {}

    @PostMapping("/register")
    public void register(@RequestBody User user) {
        if (users.existsByEmail(user.getEmail()) || users.existsByPhone(user.getPhone()))
            throw new ResponseStatusException(HttpStatus.CONFLICT);
        user.setUserId(null); // always create a new account
        users.save(user);
    }

    @PostMapping("/login")
    public User login(@RequestBody Login login, HttpServletRequest request) {
        User user = users.findByEmailAndPassword(login.email(), login.password())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST));
        request.getSession();
        request.changeSessionId();
        request.getSession().setAttribute("loggedUser", user);
        return user;
    }

    @PostMapping("/logout")
    public void logout(HttpSession session) { session.invalidate(); }

    @GetMapping("/me")
    public User me(HttpSession session) { return Session.user(session); }
}
