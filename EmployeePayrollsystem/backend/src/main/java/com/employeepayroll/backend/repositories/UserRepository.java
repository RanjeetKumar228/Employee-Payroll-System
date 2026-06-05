package com.employeepayroll.backend.repositories;

import com.employeepayroll.backend.entities.User;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends MongoRepository<User, String> {
    Optional<User> findByEmail(String email);
    Boolean existsByEmail(String email);
    
    // Add pagination and sorting support
    org.springframework.data.domain.Page<User> findAll(org.springframework.data.domain.Pageable pageable);
    org.springframework.data.domain.Page<User> findByRole(com.employeepayroll.backend.entities.Role role, org.springframework.data.domain.Pageable pageable);
    org.springframework.data.domain.Page<User> findByStatus(String status, org.springframework.data.domain.Pageable pageable);
    org.springframework.data.domain.Page<User> findByFullNameContainingIgnoreCase(String fullName, org.springframework.data.domain.Pageable pageable);
}
