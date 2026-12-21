package com.example.animalhealth.security;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;
@Service
public class CustomUserDetailsService implements UserDetailsService {
 private final AppUserRepository users;
 public CustomUserDetailsService(AppUserRepository users){this.users=users;}
 @Override public UserDetails loadUserByUsername(String username){
  AppUser user=users.findByUsername(username).orElseThrow(()->new UsernameNotFoundException("User not found"));
  return User.withUsername(user.getUsername()).password(user.getPasswordHash())
   .roles(user.getRole()).disabled(!user.isEnabled()).build();
 }
}