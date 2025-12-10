package com.yassine.elearning_backend.controllers;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/courses")
public class CourseController {

    private final List<String> courses = List.of(
            "Spring Boot Basics",
            "React for Beginners",
            "Machine Learning Intro"
    );

    @GetMapping
    @PreAuthorize("hasAnyRole('STUDENT', 'ADMIN')")
    public List<String> getCourses() {
        return courses;
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public Map<String, String> createCourse(@RequestBody Map<String, String> body) {
        return Map.of("message", "Course created: " + body.get("name"));
    }
}
