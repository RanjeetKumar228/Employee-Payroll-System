package com.employeepayroll.backend.config;

import com.employeepayroll.backend.entities.Role;
import com.employeepayroll.backend.entities.User;
import com.employeepayroll.backend.repositories.UserRepository;
import com.employeepayroll.backend.repositories.ActivityRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DatabaseSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final ActivityRepository activityRepository;

    @Override
    public void run(String... args) throws Exception {
        // 1. SUPER_ADMIN
        if (!userRepository.existsByEmail("admin@saas.com")) {
            User admin = User.builder()
                    .fullName("Super Admin")
                    .email("admin@saas.com")
                    .password(passwordEncoder.encode("Admin@123"))
                    .role(Role.SUPER_ADMIN)
                    .status("ACTIVE")
                    .build();
            userRepository.save(admin);
            System.out.println("Default Super Admin created: admin@saas.com / Admin@123");
        }
        
        // 2. ADMIN
        if (!userRepository.existsByEmail("manager@saas.com")) {
            User manager = User.builder()
                    .fullName("System Manager")
                    .email("manager@saas.com")
                    .password(passwordEncoder.encode("Manager@123"))
                    .role(Role.ADMIN)
                    .status("ACTIVE")
                    .build();
            userRepository.save(manager);
            System.out.println("Default Admin created: manager@saas.com / Manager@123");
        }

        // 3. MODERATOR
        if (!userRepository.existsByEmail("mod@saas.com")) {
            User mod = User.builder()
                    .fullName("Content Moderator")
                    .email("mod@saas.com")
                    .password(passwordEncoder.encode("Mod@123"))
                    .role(Role.MODERATOR)
                    .status("ACTIVE")
                    .build();
            userRepository.save(mod);
            System.out.println("Default Moderator created: mod@saas.com / Mod@123");
        }

        // 4. USER
        if (!userRepository.existsByEmail("user@saas.com")) {
            User standardUser = User.builder()
                    .fullName("Standard User")
                    .email("user@saas.com")
                    .password(passwordEncoder.encode("User@123"))
                    .role(Role.USER)
                    .status("ACTIVE")
                    .build();
            userRepository.save(standardUser);
            System.out.println("Default Standard User created: user@saas.com / User@123");
        }

        // Seed some activities for users
        if (activityRepository.count() == 0) {
            User admin = userRepository.findByEmail("admin@saas.com").orElse(null);
            User manager = userRepository.findByEmail("manager@saas.com").orElse(null);
            User standardUser = userRepository.findByEmail("user@saas.com").orElse(null);

            if (admin != null) {
                activityRepository.save(com.employeepayroll.backend.entities.Activity.builder()
                        .userId(admin.getId())
                        .action("Super Admin logged in from IP 192.168.1.100")
                        .timestamp(java.time.LocalDateTime.now().minusHours(2))
                        .build());
                activityRepository.save(com.employeepayroll.backend.entities.Activity.builder()
                        .userId(admin.getId())
                        .action("Updated system security settings")
                        .timestamp(java.time.LocalDateTime.now().minusHours(1))
                        .build());
                activityRepository.save(com.employeepayroll.backend.entities.Activity.builder()
                        .userId(admin.getId())
                        .action("Configured role permission: ROLE_ADMIN")
                        .timestamp(java.time.LocalDateTime.now().minusMinutes(30))
                        .build());
            }

            if (manager != null) {
                activityRepository.save(com.employeepayroll.backend.entities.Activity.builder()
                        .userId(manager.getId())
                        .action("Admin modified user 'user@saas.com' salary details")
                        .timestamp(java.time.LocalDateTime.now().minusHours(4))
                        .build());
                activityRepository.save(com.employeepayroll.backend.entities.Activity.builder()
                        .userId(manager.getId())
                        .action("Generated monthly payroll report for October")
                        .timestamp(java.time.LocalDateTime.now().minusHours(3))
                        .build());
            }

            if (standardUser != null) {
                activityRepository.save(com.employeepayroll.backend.entities.Activity.builder()
                        .userId(standardUser.getId())
                        .action("User requested sick leave for 3 days")
                        .timestamp(java.time.LocalDateTime.now().minusDays(1))
                        .build());
                activityRepository.save(com.employeepayroll.backend.entities.Activity.builder()
                        .userId(standardUser.getId())
                        .action("Updated personal profile information")
                        .timestamp(java.time.LocalDateTime.now().minusHours(5))
                        .build());
            }
            System.out.println("Default Activity logs seeded successfully.");
        }
    }
}
