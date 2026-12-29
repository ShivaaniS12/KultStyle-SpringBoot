package com.kultstyle.controller;

import com.kultstyle.entity.*;
import com.kultstyle.repository.*;
import jakarta.servlet.http.HttpSession;
import java.util.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

/** Reads the logged-in user from the HTTP session, just like the old servlets did. */
final class Session {
    static User user(HttpSession session) {
        User user = (User) session.getAttribute("loggedUser");
        if (user == null) throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        return user;
    }
}
