package com.pvviet.example5.security;

import java.util.Date;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTCreationException;
import com.auth0.jwt.exceptions.JWTVerificationException;
import com.auth0.jwt.interfaces.DecodedJWT;
import com.auth0.jwt.interfaces.JWTVerifier;

@Component
public class JWTUtil {

    @Value("${jwt_secret}")
    private String secret;

    // ✅ Tạo JWT Token
    public String generateToken(String email, String... roles) throws IllegalArgumentException, JWTCreationException {
        return JWT.create()
                .withSubject(email) // Lưu email làm subject
                .withIssuedAt(new Date())
                .withExpiresAt(new Date(System.currentTimeMillis() + 5 * 60 * 60 * 1000)) // 5 giờ
                .withIssuer("E-Commerce Application")
                .withClaim("roles", java.util.Arrays.asList(roles))
                .sign(Algorithm.HMAC256(secret));
    }

    // ✅ Kiểm tra token và lấy email
    public String validateTokenAndRetrieveSubject(String token) throws JWTVerificationException {
        try {
            System.out.println("🔹 [JWTUtil] Validating token...");
            JWTVerifier verifier = JWT.require(Algorithm.HMAC256(secret))
                    .withIssuer("E-Commerce Application")
                    .build();

            DecodedJWT jwt = verifier.verify(token);
            System.out.println("✅ [JWTUtil] Token valid for user: " + jwt.getSubject());
            return jwt.getSubject();
        } catch (JWTVerificationException e) {
            System.out.println("❌ [JWTUtil] Invalid token: " + e.getMessage());
            throw e;
        }
    }
}
