package com.yassine.elearning_backend.controllers;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
public class MeController {

    @GetMapping("/me")
    public Map<String, Object> me(@AuthenticationPrincipal Jwt jwt) {
        // jwt.getClaim("realm_access") renvoie un Map<String, Object>
        Map<String, Object> realmAccess = jwt.getClaim("realm_access");

        List<String> roles = (List<String>) realmAccess.get("roles");

        return Map.of(
                "username", jwt.getClaim("preferred_username"),
                "given_name", jwt.getClaim("given_name"),
                "family_name", jwt.getClaim("family_name"),
                "email", jwt.getClaim("email"),
                "roles", roles
        );
    }
}
