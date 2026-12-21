package com.example.animalhealth.security;
import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Date;

@Service
public class JwtService {
 private final SecretKey key; private final long expirationMinutes;
 public JwtService(@Value("${app.jwt.secret}") String secret,@Value("${app.jwt.expiration-minutes:60}") long expirationMinutes){
  if(secret.getBytes(StandardCharsets.UTF_8).length<32)throw new IllegalArgumentException("JWT secret must contain at least 32 UTF-8 bytes");
  this.key=Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));this.expirationMinutes=expirationMinutes;
 }
 public String generate(UserDetails user){
  Instant now=Instant.now();
  return Jwts.builder().subject(user.getUsername()).issuedAt(Date.from(now))
   .expiration(Date.from(now.plusSeconds(expirationMinutes*60))).signWith(key).compact();
 }
 public String extractUsername(String token){return Jwts.parser().verifyWith(key).build().parseSignedClaims(token).getPayload().getSubject();}
 public boolean isValid(String token,UserDetails user){
  try{return extractUsername(token).equals(user.getUsername()) && Jwts.parser().verifyWith(key).build().parseSignedClaims(token).getPayload().getExpiration().after(new Date());}
  catch(JwtException|IllegalArgumentException ex){return false;}
 }
}