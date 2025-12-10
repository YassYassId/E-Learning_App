package com.yassine.elearning_backend.security;

import org.springframework.core.convert.converter.Converter;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.core.authority.SimpleGrantedAuthority;

import java.util.Collection;
import java.util.stream.Collectors;

public class JwtRoleConverter implements Converter<Jwt, Collection<GrantedAuthority>> {

    @Override
    public Collection<GrantedAuthority> convert(Jwt jwt) {
        var realmAccess = (Collection<String>) jwt.getClaimAsMap("realm_access").get("roles");

        return realmAccess.stream()
                .map(role -> "ROLE_" + role.replace("ROLE_", ""))
                .map(SimpleGrantedAuthority::new)
                .collect(Collectors.toSet());
    }
}
