package com.gopalganjtutorpoint.api.config;

import com.gopalganjtutorpoint.api.model.Role;
import com.gopalganjtutorpoint.api.model.User;
import com.gopalganjtutorpoint.api.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DevUserSeeder {

    private static final Logger log = LoggerFactory.getLogger(DevUserSeeder.class);

    @Bean
    CommandLineRunner seedDevUsers(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            seedIfMissing(userRepository, passwordEncoder,
                    "Sanjeev Kumar Ray", "admin@gurukuldirect.in", "Admin@123", Role.ROLE_ADMIN);
            seedIfMissing(userRepository, passwordEncoder,
                    "Demo Parent", "parent@gurukuldirect.in", "Parent@123", Role.ROLE_PARENT);
            seedIfMissing(userRepository, passwordEncoder,
                    "Demo Teacher", "teacher@gurukuldirect.in", "Teacher@123", Role.ROLE_TEACHER);
        };
    }

    private void seedIfMissing(
            UserRepository repo,
            PasswordEncoder encoder,
            String name,
            String email,
            String rawPassword,
            Role role) {
        if (repo.findByEmail(email).isEmpty()) {
            User user = new User();
            user.setName(name);
            user.setEmail(email);
            user.setPassword(encoder.encode(rawPassword));
            user.setRole(role);
            repo.save(user);
            log.info("Seeded dev user: {} ({})", email, role);
        }
    }
}
