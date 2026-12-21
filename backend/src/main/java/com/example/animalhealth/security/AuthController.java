package com.example.animalhealth.security;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.*;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
 private final AuthenticationManager authenticationManager; private final AppUserRepository users;
 private final PasswordEncoder encoder; private final JwtService jwt;
 public AuthController(AuthenticationManager am,AppUserRepository users,PasswordEncoder encoder,JwtService jwt){
  this.authenticationManager=am;this.users=users;this.encoder=encoder;this.jwt=jwt;
 }
 @PostMapping("/register")
 @ResponseStatus(HttpStatus.CREATED)
 public AuthResponse register(@Valid @RequestBody RegisterRequest request){
  if(users.existsByUsername(request.username()))throw new IllegalArgumentException("Username is already registered");
  AppUser user=users.save(new AppUser(request.username(),encoder.encode(request.password()),"STAFF"));
  UserDetails details=org.springframework.security.core.userdetails.User.withUsername(user.getUsername())
   .password(user.getPasswordHash()).roles(user.getRole()).build();
  return new AuthResponse(jwt.generate(details),user.getUsername(),user.getRole());
 }
 @PostMapping("/login")
 public AuthResponse login(@Valid @RequestBody LoginRequest request){
  authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(request.username(),request.password()));
  UserDetails details=org.springframework.security.core.userdetails.User.withUsername(request.username())
   .password("unused").roles(users.findByUsername(request.username()).orElseThrow().getRole()).build();
  return new AuthResponse(jwt.generate(details),request.username(),users.findByUsername(request.username()).orElseThrow().getRole());
 }
 record RegisterRequest(@NotBlank @Size(min=3,max=80) String username,@NotBlank @Size(min=12,max=72) String password){}
 record LoginRequest(@NotBlank String username,@NotBlank String password){}
 record AuthResponse(String token,String username,String role){}
}